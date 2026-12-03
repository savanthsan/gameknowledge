import { loadStore, saveStore } from "../_store.mjs";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const data = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  if (!data.id || !data.name) {
    return res.status(400).json({ error: "Missing user id or name" });
  }

  const store = await loadStore();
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

  await saveStore(store);
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ users: store.users, challenges: store.challenges });
}
