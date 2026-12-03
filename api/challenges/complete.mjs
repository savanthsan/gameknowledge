import { loadStore, saveStore } from "../_store.mjs";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const data = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const store = await loadStore();
  const ch = store.challenges.find((c) => c.id === data.challengeId);
  if (!ch || ch.status !== "pending") {
    return res.status(404).json({ error: "Pending challenge not found" });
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

  await saveStore(store);
  res.status(200).json({ challenge: ch, users: store.users, challenges: store.challenges });
}
