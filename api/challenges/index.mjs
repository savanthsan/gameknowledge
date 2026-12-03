import { loadStore, saveStore } from "../_store.mjs";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const data = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  if (!data.id || !data.fromId || !data.toId) {
    return res.status(400).json({ error: "Invalid challenge payload" });
  }

  const store = await loadStore();
  store.challenges.unshift(data);
  store.challenges = store.challenges.slice(0, 60);
  await saveStore(store);
  res.status(200).json({ ok: true, challenges: store.challenges });
}
