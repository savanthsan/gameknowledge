import fs from "node:fs";

const TMP_PATH = "/tmp/algocampus-store.json";
const STORE_KEY = "algocampus_live_store_v1";

function getKvConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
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
          return {
            users: Array.isArray(parsed.users) ? parsed.users : [],
            challenges: Array.isArray(parsed.challenges) ? parsed.challenges : []
          };
        }
      }
    } catch {
      // Fallback to /tmp
    }
  }

  try {
    if (fs.existsSync(TMP_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(TMP_PATH, "utf8"));
      return {
        users: Array.isArray(parsed.users) ? parsed.users : [],
        challenges: Array.isArray(parsed.challenges) ? parsed.challenges : []
      };
    }
  } catch {
    // Ignore
  }
  return { users: [], challenges: [] };
}

export async function saveStore(store) {
  const clean = {
    users: Array.isArray(store.users) ? store.users : [],
    challenges: Array.isArray(store.challenges) ? store.challenges : []
  };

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
