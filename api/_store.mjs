import fs from "node:fs";
import crypto from "node:crypto";

const TMP_PATH = "/tmp/algocampus-store.json";
const STORE_KEY = "algocampus_live_store_v2";

function getKvConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

export function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(String(password), salt, 32).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  if (!stored || !stored.includes(":")) return false;
  const [salt, origHash] = stored.split(":");
  const cand = crypto.scryptSync(String(password), salt, 32).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(origHash, "hex"), Buffer.from(cand, "hex"));
}

export function signAuthToken(userId, storedHash) {
  return crypto.createHmac("sha256", storedHash).update(userId).digest("hex");
}

function normalizeStore(parsed) {
  return {
    users: Array.isArray(parsed.users) ? parsed.users : [],
    challenges: Array.isArray(parsed.challenges) ? parsed.challenges : [],
    accounts: parsed.accounts && typeof parsed.accounts === "object" ? parsed.accounts : {}
  };
}

export async function loadStore() {
  const kv = getKvConfig();
  if (kv) {
    try {
      const res = await fetch(`${kv.url}/get/${STORE_KEY}`, {
        headers: { Authorization: `Bearer ${kv.token}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.result) {
          const parsed = typeof data.result === "string" ? JSON.parse(data.result) : data.result;
          return normalizeStore(parsed);
        }
      }
    } catch {
      // Fallback to /tmp
    }
  }

  try {
    if (fs.existsSync(TMP_PATH)) {
      return normalizeStore(JSON.parse(fs.readFileSync(TMP_PATH, "utf8")));
    }
  } catch {
    // Ignore
  }
  return { users: [], challenges: [], accounts: {} };
}

export async function saveStore(store) {
  const clean = normalizeStore(store);

  const kv = getKvConfig();
  if (kv) {
    try {
      await fetch(`${kv.url}/set/${STORE_KEY}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${kv.token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(JSON.stringify(clean))
      });
    } catch {
      // Ignore KV write errors and still persist to /tmp
    }
  }

  try {
    fs.writeFileSync(TMP_PATH, JSON.stringify(clean), "utf8");
  } catch {
    // Ignore
  }
}
