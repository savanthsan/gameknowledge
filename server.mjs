import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.join(__dirname, "data");
const STORE_PATH = path.join(DATA_DIR, "live-store.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon"
};

function loadStore() {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (!fs.existsSync(STORE_PATH)) {
      return { users: [], challenges: [], profiles: {} };
    }
    const raw = fs.readFileSync(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      challenges: Array.isArray(parsed.challenges) ? parsed.challenges : [],
      profiles: parsed.profiles && typeof parsed.profiles === "object" ? parsed.profiles : {}
    };
  } catch {
    return { users: [], challenges: [], profiles: {} };
  }
}

function saveStore(store) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1024 * 512) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function serveStatic(reqPath, res) {
  let cleanPath = reqPath.split("?")[0];
  if (cleanPath === "/") cleanPath = "/index.html";

  const resolved = path.resolve(__dirname, `.${cleanPath}`);
  if (!resolved.startsWith(__dirname) || resolved.includes(`${path.sep}data${path.sep}`)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(resolved, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }
    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  try {
    if (req.method === "GET" && urlPath === "/api/health") {
      const store = loadStore();
      return sendJson(res, 200, { ok: true, users: store.users.length, challenges: store.challenges.length });
    }

    if (req.method === "GET" && urlPath === "/api/leaderboard") {
      const store = loadStore();
      return sendJson(res, 200, { users: store.users, challenges: store.challenges });
    }

    if (req.method === "POST" && urlPath === "/api/users/sync") {
      const data = await readBody(req);
      if (!data || !data.id || !data.name) {
        return sendJson(res, 400, { error: "Missing user id or name" });
      }
      const store = loadStore();
      const idx = store.users.findIndex((u) => u.id === data.id);
      const existing = idx >= 0 ? store.users[idx] : {};
      const entry = {
        id: String(data.id),
        name: String(data.name).slice(0, 24),
        gender: data.gender === "girl" ? "girl" : "boy",
        building: data.building || "java",
        xp: Math.max(Number(data.xp || 0), Number(existing.xp || 0)),
        floor: Math.max(Number(data.floor || 1), Number(existing.floor || 1)),
        wins: Math.max(Number(data.wins || 0), Number(existing.wins || 0)),
        losses: Math.max(Number(data.losses || 0), Number(existing.losses || 0)),
        updatedAt: Date.now()
      };
      if (idx >= 0) store.users[idx] = entry;
      else store.users.push(entry);
      saveStore(store);
      return sendJson(res, 200, { users: store.users, challenges: store.challenges });
    }

    if (req.method === "POST" && urlPath === "/api/challenges") {
      const data = await readBody(req);
      if (!data || !data.id || !data.fromId || !data.toId) {
        return sendJson(res, 400, { error: "Invalid challenge payload" });
      }
      const store = loadStore();
      store.challenges.unshift(data);
      store.challenges = store.challenges.slice(0, 60);
      saveStore(store);
      return sendJson(res, 200, { ok: true, challenges: store.challenges });
    }

    if (req.method === "POST" && urlPath === "/api/challenges/complete") {
      const data = await readBody(req);
      const store = loadStore();
      const ch = store.challenges.find((c) => c.id === data.challengeId);
      if (!ch || ch.status !== "pending") {
        return sendJson(res, 404, { error: "Pending challenge not found" });
      }
      ch.toScore = Number(data.toScore || 0);
      ch.status = "completed";
      if (ch.toScore > ch.fromScore) ch.winnerId = ch.toId;
      else if (ch.fromScore > ch.toScore) ch.winnerId = ch.fromId;
      else ch.winnerId = "tie";

      const sender = store.users.find((u) => u.id === ch.fromId);
      const receiver = store.users.find((u) => u.id === ch.toId);
      if (ch.winnerId === ch.fromId && sender) {
        sender.wins = (sender.wins || 0) + 1;
        sender.xp = (sender.xp || 0) + 75;
      } else if (ch.winnerId === ch.toId && receiver) {
        receiver.wins = (receiver.wins || 0) + 1;
        receiver.xp = (receiver.xp || 0) + 75;
      }
      if (ch.winnerId === ch.fromId && receiver) receiver.losses = (receiver.losses || 0) + 1;
      if (ch.winnerId === ch.toId && sender) sender.losses = (sender.losses || 0) + 1;

      saveStore(store);
      return sendJson(res, 200, { challenge: ch, users: store.users, challenges: store.challenges });
    }

    serveStatic(urlPath, res);
  } catch (err) {
    sendJson(res, 500, { error: err.message });
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`AlgoCampus live server running at http://localhost:${PORT}`);
});
