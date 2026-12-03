(function (global) {
  "use strict";

  const root = (global.AlgoTower = global.AlgoTower || {});
  const USERS_KEY = "algotower_users_v2";
  const CHALLENGES_KEY = "algotower_challenges_v2";

  function canUseApi() {
    return (
      typeof fetch === "function" &&
      typeof location !== "undefined" &&
      (location.protocol === "http:" || location.protocol === "https:")
    );
  }

  function toUserId(name) {
    return (name || "engineer").trim().toLowerCase().replace(/[^a-z0-9]/g, "_") || "engineer";
  }

  function loadUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadChallenges() {
    try {
      const raw = localStorage.getItem(CHALLENGES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveChallenges(list) {
    try {
      localStorage.setItem(CHALLENGES_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage errors
    }
  }

  function syncRealUser(profileSummary, onRemoteUpdate) {
    const users = loadUsers();
    const userId = toUserId(profileSummary.name);
    const entry = {
      id: userId,
      name: profileSummary.name,
      gender: profileSummary.gender || "boy",
      building: profileSummary.building || "java",
      xp: profileSummary.totalXp || 0,
      floor: profileSummary.highestFloor || 1,
      wins: profileSummary.duelWins || 0,
      losses: profileSummary.duelLosses || 0,
      updatedAt: Date.now()
    };

    const idx = users.findIndex((u) => u.id === userId);
    if (idx >= 0) users[idx] = entry;
    else users.push(entry);

    saveUsers(users);

    if (canUseApi()) {
      fetch("/api/users/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry)
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && Array.isArray(data.users)) {
            saveUsers(data.users);
            if (Array.isArray(data.challenges)) saveChallenges(data.challenges);
            if (typeof onRemoteUpdate === "function") onRemoteUpdate();
          }
        })
        .catch(() => {});
    }

    return getSortedRoster(userId);
  }

  function fetchRemoteLeaderboard(onRemoteUpdate) {
    if (!canUseApi()) return;
    fetch("/api/leaderboard")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.users)) {
          saveUsers(data.users);
          if (Array.isArray(data.challenges)) saveChallenges(data.challenges);
          if (typeof onRemoteUpdate === "function") onRemoteUpdate();
        }
      })
      .catch(() => {});
  }

  function getSortedRoster(activeUserId = null) {
    const users = loadUsers();
    const sorted = [...users].sort((a, b) => {
      if (b.xp !== a.xp) return b.xp - a.xp;
      return (b.wins || 0) - (a.wins || 0);
    });
    return sorted.map((item, i) => ({
      ...item,
      rank: i + 1,
      isCurrentPlayer: activeUserId ? item.id === activeUserId : false
    }));
  }

  function pickQuestionIndicesForTopics(topicIds, count = 4) {
    const bank = root.curriculum.REVISION_QUESTIONS;
    const matchingIndices = [];
    const fallbackIndices = [];
    bank.forEach((q, idx) => {
      if (topicIds.includes(q.topic)) matchingIndices.push(idx);
      else fallbackIndices.push(idx);
    });
    const pool = matchingIndices.length >= count ? matchingIndices : [...matchingIndices, ...fallbackIndices];
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }

  function createPeerChallenge({ fromName, toId, toName, topicIds, topicLabels, questionIndices, fromScore }, onRemoteUpdate) {
    const list = loadChallenges();
    const challenge = {
      id: `ch_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      fromId: toUserId(fromName),
      fromName,
      toId,
      toName,
      topicIds,
      topicLabels,
      questionIndices,
      fromScore,
      toScore: null,
      status: "pending",
      winnerId: null,
      createdAt: Date.now()
    };
    list.unshift(challenge);
    saveChallenges(list.slice(0, 60));

    if (canUseApi()) {
      fetch("/api/challenges", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(challenge)
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && Array.isArray(data.challenges)) {
            saveChallenges(data.challenges);
            if (typeof onRemoteUpdate === "function") onRemoteUpdate();
          }
        })
        .catch(() => {});
    }

    return challenge;
  }

  function completePeerChallenge(challengeId, toScore, onRemoteUpdate) {
    const list = loadChallenges();
    const ch = list.find((c) => c.id === challengeId);
    if (!ch || ch.status !== "pending") return null;

    ch.toScore = toScore;
    ch.status = "completed";
    if (toScore > ch.fromScore) ch.winnerId = ch.toId;
    else if (ch.fromScore > toScore) ch.winnerId = ch.fromId;
    else ch.winnerId = "tie";

    const users = loadUsers();
    const sender = users.find((u) => u.id === ch.fromId);
    const receiver = users.find((u) => u.id === ch.toId);
    if (ch.winnerId === ch.fromId && sender) {
      sender.wins = (sender.wins || 0) + 1;
      sender.xp = (sender.xp || 0) + 75;
    } else if (ch.winnerId === ch.toId && receiver) {
      receiver.wins = (receiver.wins || 0) + 1;
      receiver.xp = (receiver.xp || 0) + 75;
    }
    if (ch.winnerId === ch.fromId && receiver) receiver.losses = (receiver.losses || 0) + 1;
    if (ch.winnerId === ch.toId && sender) sender.losses = (sender.losses || 0) + 1;

    saveUsers(users);
    saveChallenges(list);

    if (canUseApi()) {
      fetch("/api/challenges/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId, toScore })
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && Array.isArray(data.users)) {
            saveUsers(data.users);
            if (Array.isArray(data.challenges)) saveChallenges(data.challenges);
            if (typeof onRemoteUpdate === "function") onRemoteUpdate();
          }
        })
        .catch(() => {});
    }

    return ch;
  }

  function getChallengesForUser(userName) {
    const uid = toUserId(userName);
    return loadChallenges().filter((c) => c.fromId === uid || c.toId === uid);
  }

  root.leaderboard = {
    toUserId,
    loadUsers,
    syncRealUser,
    fetchRemoteLeaderboard,
    getSortedRoster,
    pickQuestionIndicesForTopics,
    createPeerChallenge,
    completePeerChallenge,
    getChallengesForUser
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = root.leaderboard;
  }
})(typeof window !== "undefined" ? window : globalThis);
