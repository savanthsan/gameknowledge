import { loadStore } from "./_store.mjs";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const store = await loadStore();
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ users: store.users, challenges: store.challenges });
}
