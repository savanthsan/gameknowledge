import { loadStore } from "./_store.mjs";

export default async function handler(req, res) {
  const store = await loadStore();
  res.status(200).json({ ok: true, users: store.users.length, challenges: store.challenges.length });
}
