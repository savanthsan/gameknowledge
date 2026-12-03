import { loadStore, saveStore, signAuthToken } from "../_store.mjs";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const data = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const userId = String(data.id || "");
  const authToken = String(data.authToken || "");
  if (!userId || !authToken) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const store = await loadStore();
  const account = store.accounts[userId];
  if (!account || signAuthToken(userId, account.passHash) !== authToken) {
    return res.status(401).json({ error: "Invalid session token" });
  }

  account.name = String(data.name || account.name).slice(0, 24);
  account.gender = data.gender === "girl" ? "girl" : "boy";
  account.lastBuilding = data.lastBuilding || account.lastBuilding;
  account.duelWins = Math.max(Number(data.duelWins || 0), account.duelWins || 0);
  account.duelLosses = Math.max(Number(data.duelLosses || 0), account.duelLosses || 0);
  if (data.buildings && typeof data.buildings === "object") {
    account.buildings = data.buildings;
  }
  account.updatedAt = Date.now();

  await saveStore(store);
  return res.status(200).json({ ok: true });
}
