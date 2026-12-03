import { loadStore, saveStore, hashPassword, verifyPassword, signAuthToken } from "./_store.mjs";

export default async function handler(req, res) {
  if (req.method === "GET") {
    const id = String((req.query && req.query.id) || "").trim().toLowerCase();
    const store = await loadStore();
    return res.status(200).json({ exists: Boolean(id && store.accounts[id]) });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const data = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const name = String(data.name || "").trim();
  const password = String(data.password || "");
  if (!name || password.length < 4) {
    return res.status(400).json({ error: "Enter a username and a password (at least 4 characters)." });
  }

  const userId = name.toLowerCase().replace(/[^a-z0-9]/g, "_") || "engineer";
  const store = await loadStore();
  const existing = store.accounts[userId];

  if (existing) {
    if (!verifyPassword(password, existing.passHash)) {
      return res.status(401).json({ error: "Incorrect password for this username." });
    }
    const authToken = signAuthToken(userId, existing.passHash);
    const { passHash, ...safeProfile } = existing;
    return res.status(200).json({ ok: true, isNew: false, authToken, profile: safeProfile });
  }

  const passHash = hashPassword(password);
  const newAccount = {
    id: userId,
    name,
    passHash,
    gender: data.gender === "girl" ? "girl" : "boy",
    lastBuilding: data.building || "java",
    duelWins: 0,
    duelLosses: 0,
    buildings: {},
    updatedAt: Date.now()
  };

  store.accounts[userId] = newAccount;
  await saveStore(store);

  const authToken = signAuthToken(userId, passHash);
  const { passHash: _omit, ...safeProfile } = newAccount;
  return res.status(200).json({ ok: true, isNew: true, authToken, profile: safeProfile });
}
