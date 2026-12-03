(function (global) {
  "use strict";

  const root = (global.AlgoTower = global.AlgoTower || {});
  const PROFILES_KEY = "algotower_profiles_v2";
  const SESSION_KEY = "algotower_active_session_v2";

  class GameEngine {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.cb = callbacks;

      this.state = this.createDefaultState();
      this.keys = new Set();
      this.dpadDir = null;
      this.moveTarget = null;

      this.player = {
        x: 110,
        y: 470,
        radius: 13,
        speed: 215,
        dir: "down",
        walkPhase: 0,
        isMoving: false,
        celebrateTimer: 0
      };

      this.particles = [];
      this.nearStation = null;
      this.nearNpc = null;
      this.modalOpen = false;
      this.running = false;
      this.lastTs = 0;
      this.authToken = null;
      this.viewTransform = { scale: 1, offsetX: 0, offsetY: 0 };

      this._bindInput();
    }

    createDefaultState(building = "java", gender = "boy", name = "Engineer") {
      return {
        building,
        gender,
        name,
        currentFloor: 1,
        unlockedFloor: 1,
        xp: 0,
        readLogics: [],
        quizSolved: [],
        solvedChallenges: [],
        savedCode: {},
        passedExams: [],
        promotedTitle: null,
        congratsSeenFloors: [1],
        duelWins: 0,
        duelLosses: 0,
        graduated: false
      };
    }

    _userKey(name) {
      return (name || "engineer").trim().toLowerCase().replace(/[^a-z0-9]/g, "_") || "engineer";
    }

    _loadAllProfiles() {
      try {
        const raw = localStorage.getItem(PROFILES_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === "object" ? parsed : {};
      } catch {
        return {};
      }
    }

    _saveAllProfiles(profiles) {
      try {
        localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
      } catch {
        // Ignore storage quota errors
      }
    }

    listSavedProfiles() {
      const profiles = this._loadAllProfiles();
      return Object.values(profiles).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    }

    _canUseApi() {
      return (
        typeof fetch === "function" &&
        typeof location !== "undefined" &&
        (location.protocol === "http:" || location.protocol === "https:")
      );
    }

    _localHash(pw) {
      let h = 2166136261;
      const s = String(pw || "");
      for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return (h >>> 0).toString(16);
    }

    getProfile(name) {
      const profiles = this._loadAllProfiles();
      return profiles[this._userKey(name)] || null;
    }

    save(inGame = true) {
      const key = this._userKey(this.state.name);
      const profiles = this._loadAllProfiles();
      const existing = profiles[key] || {
        id: key,
        name: this.state.name,
        gender: this.state.gender,
        lastBuilding: this.state.building,
        duelWins: 0,
        duelLosses: 0,
        buildings: {}
      };

      existing.name = this.state.name;
      existing.gender = this.state.gender;
      existing.lastBuilding = this.state.building;
      existing.duelWins = this.state.duelWins;
      existing.duelLosses = this.state.duelLosses;
      existing.updatedAt = Date.now();
      existing.buildings[this.state.building] = {
        currentFloor: this.state.currentFloor,
        unlockedFloor: this.state.unlockedFloor,
        xp: this.state.xp,
        readLogics: this.state.readLogics,
        quizSolved: this.state.quizSolved,
        solvedChallenges: this.state.solvedChallenges,
        savedCode: this.state.savedCode,
        passedExams: this.state.passedExams,
        promotedTitle: this.state.promotedTitle,
        congratsSeenFloors: this.state.congratsSeenFloors,
        graduated: this.state.graduated
      };

      profiles[key] = existing;
      this._saveAllProfiles(profiles);
      this._saveSession(key, this.state.building, inGame, this.authToken);

      if (this._canUseApi() && this.authToken) {
        fetch("/api/profile/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: key,
            authToken: this.authToken,
            name: existing.name,
            gender: existing.gender,
            lastBuilding: existing.lastBuilding,
            duelWins: existing.duelWins,
            duelLosses: existing.duelLosses,
            buildings: existing.buildings
          })
        }).catch(() => {});
      }
    }

    _saveSession(userKey, building, inGame, authToken = null) {
      try {
        localStorage.setItem(SESSION_KEY, JSON.stringify({ userKey, building, inGame, authToken }));
      } catch {
        // Ignore
      }
    }

    setInGameSession(inGame) {
      try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (!raw) return;
        const s = JSON.parse(raw);
        s.inGame = inGame;
        localStorage.setItem(SESSION_KEY, JSON.stringify(s));
      } catch {
        // Ignore
      }
    }

    loadActiveSession() {
      try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (!raw) return null;
        const session = JSON.parse(raw);
        if (!session || !session.userKey) return null;
        const profiles = this._loadAllProfiles();
        const profile = profiles[session.userKey];
        if (!profile) return null;
        if (session.authToken) this.authToken = session.authToken;
        return { session, profile };
      } catch {
        return null;
      }
    }

    getTotalProfileStats(profile) {
      if (!profile || !profile.buildings) return { totalXp: 0, highestFloor: 1 };
      let totalXp = 0;
      let highestFloor = 1;
      Object.values(profile.buildings).forEach((b) => {
        totalXp += b.xp || 0;
        if ((b.unlockedFloor || 1) > highestFloor) highestFloor = b.unlockedFloor;
      });
      return { totalXp, highestFloor };
    }

    async checkAccountExists(name) {
      const key = this._userKey(name);
      const localProf = this.getProfile(name);
      if (localProf && localProf.localPassHash) return true;
      if (!this._canUseApi()) return Boolean(localProf);
      try {
        const res = await fetch(`/api/auth?id=${encodeURIComponent(key)}`);
        if (!res.ok) return Boolean(localProf);
        const data = await res.json();
        return Boolean(data.exists);
      } catch {
        return Boolean(localProf);
      }
    }

    async authenticateAndEnter(name, password, gender, buildingId) {
      const cleanName = (name || "").trim() || "Engineer";
      const key = this._userKey(cleanName);
      const profiles = this._loadAllProfiles();
      let profile = profiles[key] || null;

      if (this._canUseApi()) {
        try {
          const res = await fetch("/api/auth", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: cleanName, password, gender, building: buildingId })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            return { ok: false, error: data.error || "Authentication failed." };
          }
          this.authToken = data.authToken || null;
          if (data.profile) {
            // Merge cloud profile with any local buildings if local is newer/further
            const cloudProf = data.profile;
            if (!profile) {
              profile = cloudProf;
            } else {
              profile.buildings = Object.assign({}, cloudProf.buildings || {}, profile.buildings || {});
              profile.duelWins = Math.max(profile.duelWins || 0, cloudProf.duelWins || 0);
              profile.duelLosses = Math.max(profile.duelLosses || 0, cloudProf.duelLosses || 0);
            }
            profile.localPassHash = this._localHash(password);
            profiles[key] = profile;
            this._saveAllProfiles(profiles);
          }
        } catch {
          // Offline / static fallback checks local password hash below
        }
      }

      if (profile && profile.localPassHash && !this.authToken) {
        if (profile.localPassHash !== this._localHash(password)) {
          return { ok: false, error: "Incorrect password for this username." };
        }
      } else if (!profile) {
        profile = {
          id: key,
          name: cleanName,
          gender,
          lastBuilding: buildingId,
          localPassHash: this._localHash(password),
          duelWins: 0,
          duelLosses: 0,
          buildings: {}
        };
        profiles[key] = profile;
        this._saveAllProfiles(profiles);
      }

      this.signInAndEnter(cleanName, gender, buildingId);
      return { ok: true };
    }

    signInAndEnter(name, gender, buildingId) {
      const cleanName = (name || "").trim() || "Engineer";
      const key = this._userKey(cleanName);
      const profiles = this._loadAllProfiles();
      const profile = profiles[key];

      const fresh = this.createDefaultState(buildingId, gender, cleanName);
      if (profile) {
        fresh.duelWins = profile.duelWins || 0;
        fresh.duelLosses = profile.duelLosses || 0;
        const bSave = profile.buildings && profile.buildings[buildingId];
        if (bSave) {
          Object.assign(fresh, bSave, {
            building: buildingId,
            gender,
            name: cleanName
          });
        }
      }

      this.state = fresh;
      this.save(true);
      this.loadFloor(this.state.currentFloor, true);
    }

    getFloorData(floorNum = this.state.currentFloor) {
      return root.curriculum.FLOORS.find((f) => f.id === floorNum) || root.curriculum.FLOORS[0];
    }

    getFloorProgress(floorNum = this.state.currentFloor) {
      const floor = this.getFloorData(floorNum);
      if (floor.isPromotion) {
        const passed = Array.isArray(this.state.passedExams) && this.state.passedExams.includes(floor.id);
        return {
          isPromotion: true,
          readCount: passed ? 1 : 0,
          totalLogics: 1,
          solvedCount: passed ? 1 : 0,
          totalChallenges: 1,
          elevatorUnlocked: passed
        };
      }
      const logics = floor.stations.filter((s) => s.kind === "logic");
      const challenges = floor.stations.filter((s) => s.kind === "challenge");
      const readCount = logics.filter((s) => this.state.readLogics.includes(s.id)).length;
      const solvedCount = challenges.filter((s) => this.state.solvedChallenges.includes(s.id)).length;
      const elevatorUnlocked = readCount === logics.length && solvedCount === challenges.length;
      return {
        isPromotion: false,
        readCount,
        totalLogics: logics.length,
        solvedCount,
        totalChallenges: challenges.length,
        elevatorUnlocked
      };
    }

    loadFloor(floorNum, showBanner = true) {
      this.state.currentFloor = floorNum;
      const floor = this.getFloorData(floorNum);
      this.player.x = floor.spawn.x;
      this.player.y = floor.spawn.y;
      this.player.dir = "down";
      this.moveTarget = null;
      this.particles = [];
      this.save();
      if (this.cb.onFloorChange) this.cb.onFloorChange(floor, showBanner);
    }

    markLogicRead(stationId) {
      if (!this.state.readLogics.includes(stationId)) {
        this.state.readLogics.push(stationId);
        this.state.xp += 40;
        this.player.celebrateTimer = 0.8;
        this.spawnBurst(this.player.x, this.player.y - 10, "#38bdf8");
        this._checkFloorUnlock();
        this.save();
        if (this.cb.onProgressChange) this.cb.onProgressChange();
      }
    }

    markQuizSolved(stationId) {
      if (!this.state.quizSolved.includes(stationId)) {
        this.state.quizSolved.push(stationId);
        this.state.xp += 25;
        this.save();
        if (this.cb.onProgressChange) this.cb.onProgressChange();
      }
    }

    markChallengeSolved(stationId, code) {
      this.state.savedCode[stationId] = code;
      const firstTime = !this.state.solvedChallenges.includes(stationId);
      if (firstTime) {
        this.state.solvedChallenges.push(stationId);
        this.state.xp += 100;
        this.player.celebrateTimer = 1.1;
        this.spawnBurst(this.player.x, this.player.y - 12, "#34d399");
      }
      const justUnlocked = this._checkFloorUnlock();
      this.save();
      if (this.cb.onProgressChange) this.cb.onProgressChange(justUnlocked);
      return { firstTime, justUnlocked };
    }

    saveChallengeDraft(stationId, code) {
      this.state.savedCode[stationId] = code;
      this.save();
    }

    markPromotionPassed(floorId = this.state.currentFloor, examNum = 1) {
      if (!Array.isArray(this.state.passedExams)) this.state.passedExams = [];
      const firstTime = !this.state.passedExams.includes(floorId);
      const titles = [
        "Associate Engineer",
        "Software Engineer I",
        "Systems Engineer II",
        "Senior Algorithmist",
        "Staff Architect",
        "Senior Staff Architect",
        "Principal DSA Architect"
      ];
      if (firstTime) {
        this.state.passedExams.push(floorId);
        this.state.promotedTitle = `${titles[Math.min(titles.length - 1, examNum - 1)]} (Promoted)`;
        this.state.xp += 200;
        this.player.celebrateTimer = 1.4;
        this.spawnBurst(this.player.x, this.player.y - 12, "#fbbf24");
      }
      const justUnlocked = this._checkFloorUnlock();
      this.save();
      if (this.cb.onProgressChange) this.cb.onProgressChange(justUnlocked);
      return { firstTime, justUnlocked };
    }

    recordDuelOutcome(xpGain, resultType) {
      if (resultType === "win") this.state.duelWins += 1;
      else if (resultType === "loss") this.state.duelLosses += 1;
      this.state.xp += xpGain;
      this.save(true);
      if (this.cb.onProgressChange) this.cb.onProgressChange(false);
    }

    shouldShowFloorCongrats(floorId) {
      return floorId > 1 && !this.state.congratsSeenFloors.includes(floorId);
    }

    markCongratsSeen(floorId) {
      if (!this.state.congratsSeenFloors.includes(floorId)) {
        this.state.congratsSeenFloors.push(floorId);
        this.save();
      }
    }

    _checkFloorUnlock() {
      const prog = this.getFloorProgress(this.state.currentFloor);
      if (!prog.elevatorUnlocked) return false;

      let unlockedNext = false;
      const totalFloors = root.curriculum.FLOORS.length;
      if (this.state.currentFloor < totalFloors && this.state.unlockedFloor <= this.state.currentFloor) {
        this.state.unlockedFloor = this.state.currentFloor + 1;
        unlockedNext = true;
        root.audio.unlockFloor();
      } else if (this.state.currentFloor === totalFloors && !this.state.graduated) {
        this.state.graduated = true;
        unlockedNext = true;
        root.audio.unlockFloor();
      }
      return unlockedNext;
    }

    spawnBurst(x, y, color) {
      for (let i = 0; i < 18; i++) {
        const ang = (Math.PI * 2 * i) / 18 + Math.random() * 0.25;
        const spd = 45 + Math.random() * 90;
        this.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 20,
          life: 0.7 + Math.random() * 0.4,
          maxLife: 1.0,
          color
        });
      }
    }

    start() {
      if (this.running) return;
      this.running = true;
      this.lastTs = performance.now();
      const loop = (ts) => {
        if (!this.running) return;
        const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
        this.lastTs = ts;
        this.update(dt, ts / 1000);
        this.render(ts / 1000);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    stop() {
      this.running = false;
    }

    _bindInput() {
      const isTypingTarget = (ev) => {
        const el = ev && ev.target;
        const tag = el && el.tagName ? el.tagName.toUpperCase() : "";
        return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || !!(el && el.isContentEditable);
      };

      global.addEventListener("keydown", (e) => {
        if (!this.running || this.modalOpen || isTypingTarget(e)) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const k = e.key.toLowerCase();
        if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) {
          this.keys.add(k);
          this.moveTarget = null;
          e.preventDefault();
        }
        if (k === "e" || k === " ") {
          e.preventDefault();
          this.triggerInteract();
        }
      });

      global.addEventListener("keyup", (e) => {
        this.keys.delete(e.key.toLowerCase());
      });

      global.addEventListener("blur", () => {
        this.keys.clear();
        this.dpadDir = null;
      });

      this.canvas.addEventListener("click", (e) => {
        if (this.modalOpen) return;
        const rect = this.canvas.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;
        const wx = (cx - this.viewTransform.offsetX) / this.viewTransform.scale;
        const wy = (cy - this.viewTransform.offsetY) / this.viewTransform.scale;

        // If user clicked directly on a nearby station, open it or walk to it
        const floor = this.getFloorData();
        const clickedStation = floor.stations.find(
          (st) => wx >= st.x - 10 && wx <= st.x + st.w + 10 && wy >= st.y - 20 && wy <= st.y + st.h + 10
        );
        if (clickedStation && this.nearStation && this.nearStation.id === clickedStation.id) {
          this.triggerInteract();
          return;
        }
        this.moveTarget = { x: wx, y: wy };
      });
    }

    triggerInteract() {
      if (!this.nearStation || this.modalOpen) return;
      root.audio.interact();
      if (this.cb.onInteract) this.cb.onInteract(this.nearStation);
    }

    update(dt) {
      if (this.player.celebrateTimer > 0) {
        this.player.celebrateTimer = Math.max(0, this.player.celebrateTimer - dt);
      }

      // Particles
      this.particles = this.particles.filter((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 90 * dt;
        p.life -= dt;
        return p.life > 0;
      });

      if (this.modalOpen) {
        this.player.isMoving = false;
        return;
      }

      let dx = 0;
      let dy = 0;
      if (this.keys.has("w") || this.keys.has("arrowup") || this.dpadDir === "up") dy -= 1;
      if (this.keys.has("s") || this.keys.has("arrowdown") || this.dpadDir === "down") dy += 1;
      if (this.keys.has("a") || this.keys.has("arrowleft") || this.dpadDir === "left") dx -= 1;
      if (this.keys.has("d") || this.keys.has("arrowright") || this.dpadDir === "right") dx += 1;

      if (dx === 0 && dy === 0 && this.moveTarget) {
        const tx = this.moveTarget.x - this.player.x;
        const ty = this.moveTarget.y - this.player.y;
        const dist = Math.hypot(tx, ty);
        if (dist > 8) {
          dx = tx / dist;
          dy = ty / dist;
        } else {
          this.moveTarget = null;
        }
      }

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        dx /= len;
        dy /= len;

        if (Math.abs(dx) > Math.abs(dy)) {
          this.player.dir = dx > 0 ? "right" : "left";
        } else {
          this.player.dir = dy > 0 ? "down" : "up";
        }

        const stepX = dx * this.player.speed * dt;
        const stepY = dy * this.player.speed * dt;

        if (!this._collides(this.player.x + stepX, this.player.y)) {
          this.player.x += stepX;
        }
        if (!this._collides(this.player.x, this.player.y + stepY)) {
          this.player.y += stepY;
        }

        this.player.isMoving = true;
        this.player.walkPhase += dt * 12;
        root.audio.step();
      } else {
        this.player.isMoving = false;
      }

      this._updateProximity();
    }

    _collides(px, py) {
      const { width, height, wallThickness } = root.curriculum.WORLD;
      const r = this.player.radius;
      if (
        px - r < wallThickness ||
        px + r > width - wallThickness ||
        py - r < wallThickness ||
        py + r > height - wallThickness
      ) {
        return true;
      }

      const floor = this.getFloorData();
      const boxes = [...(floor.walls || []), ...floor.decor, ...floor.stations];
      for (const b of boxes) {
        const pad = b.kind === "elevator" || b.style ? 0 : 2;
        if (
          px + r > b.x + pad &&
          px - r < b.x + b.w - pad &&
          py + r > b.y + pad &&
          py - r < b.y + b.h - pad
        ) {
          return true;
        }
      }
      return false;
    }

    _updateProximity() {
      const floor = this.getFloorData();
      let closest = null;
      let bestDist = 42;
      for (const st of floor.stations) {
        const dx = Math.max(st.x - this.player.x, 0, this.player.x - (st.x + st.w));
        const dy = Math.max(st.y - this.player.y, 0, this.player.y - (st.y + st.h));
        const d = Math.hypot(dx, dy);
        if (d < bestDist) {
          bestDist = d;
          closest = st;
        }
      }
      this.nearStation = closest;

      let closestNpc = null;
      let bestNpcDist = 85;
      for (const npc of floor.npcs) {
        const d = Math.hypot(this.player.x - npc.x, this.player.y - npc.y);
        if (d < bestNpcDist) {
          bestNpcDist = d;
          closestNpc = npc;
        }
      }
      this.nearNpc = closestNpc;

      if (this.cb.onProximity) {
        this.cb.onProximity(this.nearStation, this.nearNpc);
      }
    }

    render(time) {
      const dpr = global.devicePixelRatio || 1;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const cssW = Math.max(320, rect.width);
      const cssH = Math.max(240, rect.height);
      if (this.canvas.width !== Math.floor(cssW * dpr) || this.canvas.height !== Math.floor(cssH * dpr)) {
        this.canvas.width = Math.floor(cssW * dpr);
        this.canvas.height = Math.floor(cssH * dpr);
      }

      const ctx = this.ctx;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#d8ccb4";
      ctx.fillRect(0, 0, cssW, cssH);

      const { width, height, wallThickness } = root.curriculum.WORLD;
      const fitScale = Math.min((cssW - 16) / width, (cssH - 16) / height);
      let scale = fitScale;
      let offsetX = (cssW - width * scale) / 2;
      let offsetY = (cssH - height * scale) / 2;

      // Mobile / narrow viewport: zoom in comfortably & smoothly follow the protagonist!
      if (cssW < 760) {
        scale = Math.max(fitScale, Math.min(1.02, cssW / 380));
        const worldViewW = width * scale;
        const worldViewH = height * scale;
        if (worldViewW > cssW) {
          const desiredX = cssW / 2 - this.player.x * scale;
          offsetX = Math.min(8, Math.max(cssW - worldViewW - 8, desiredX));
        } else {
          offsetX = (cssW - worldViewW) / 2;
        }
        if (worldViewH > cssH) {
          const desiredY = cssH / 2 - this.player.y * scale;
          offsetY = Math.min(8, Math.max(cssH - worldViewH - 8, desiredY));
        } else {
          offsetY = (cssH - worldViewH) / 2;
        }
      }

      this.viewTransform = { scale, offsetX, offsetY };

      ctx.translate(offsetX, offsetY);
      ctx.scale(scale, scale);

      const floor = this.getFloorData();
      const prog = this.getFloorProgress();

      // Floor background
      ctx.fillStyle = floor.theme.floorBg;
      ctx.beginPath();
      ctx.roundRect(0, 0, width, height, 14);
      ctx.fill();

      // Architectural floor tile grid
      ctx.strokeStyle = floor.theme.tileLine;
      ctx.lineWidth = 1;
      for (let gx = wallThickness; gx < width - wallThickness; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, wallThickness);
        ctx.lineTo(gx, height - wallThickness);
        ctx.stroke();
      }
      for (let gy = wallThickness; gy < height - wallThickness; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(wallThickness, gy);
        ctx.lineTo(width - wallThickness, gy);
        ctx.stroke();
      }

      // Carpet / studio zones
      floor.carpetZones.forEach((z) => {
        ctx.fillStyle = floor.theme.carpet;
        ctx.strokeStyle = floor.theme.carpetBorder;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(z.x, z.y, z.w, z.h, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = floor.theme.carpetBorder;
        ctx.font = "bold 10px Inter, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(z.label, z.x + 12, z.y + z.h - 10);
      });

      // Office perimeter walls
      ctx.strokeStyle = floor.isPromotion ? "#881337" : "#57534e";
      ctx.lineWidth = wallThickness;
      ctx.strokeRect(wallThickness / 2, wallThickness / 2, width - wallThickness, height - wallThickness);
      ctx.strokeStyle = floor.theme.accent;
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = 2;
      ctx.strokeRect(wallThickness, wallThickness, width - wallThickness * 2, height - wallThickness * 2);
      ctx.globalAlpha = 1;

      // Click-to-walk target marker
      if (this.moveTarget) {
        ctx.strokeStyle = floor.theme.accent;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(this.moveTarget.x, this.moveTarget.y, 10 + Math.sin(time * 8) * 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Office glass partitions & walls
      (floor.walls || []).forEach((w) => root.sprites.drawOfficeWall(ctx, w, floor.theme.accent));

      // Decor props
      floor.decor.forEach((p) => root.sprites.drawDecorProp(ctx, p, time));

      // Interactive stations
      floor.stations.forEach((st) => {
        const completed =
          st.kind === "logic"
            ? this.state.readLogics.includes(st.id)
            : st.kind === "challenge"
            ? this.state.solvedChallenges.includes(st.id)
            : st.kind === "promotion"
            ? Array.isArray(this.state.passedExams) && this.state.passedExams.includes(floor.id)
            : false;
        const near = this.nearStation && this.nearStation.id === st.id;
        root.sprites.drawOfficeStation(ctx, st, {
          completed,
          near,
          unlocked: prog.elevatorUnlocked,
          time
        });
      });

      // Depth-sort NPCs & player by Y coordinate
      const actors = [
        ...floor.npcs.map((n) => ({ type: "npc", y: n.y, data: n })),
        { type: "player", y: this.player.y }
      ].sort((a, b) => a.y - b.y);

      actors.forEach((actor) => {
        if (actor.type === "npc") {
          root.sprites.drawNpc(ctx, actor.data, time);
        } else {
          root.sprites.drawCharacter(ctx, {
            x: this.player.x,
            y: this.player.y,
            gender: this.state.gender,
            dir: this.player.dir,
            walkPhase: this.player.walkPhase,
            isMoving: this.player.isMoving,
            time,
            celebrateProgress: this.player.celebrateTimer > 0 ? 1 - this.player.celebrateTimer : 0,
            mode: "walk"
          });
        }
      });

      // Sparkle particles
      this.particles.forEach((p) => {
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      const nextTarget = cssW < 760 ? this._getNextObjectiveStation(floor, prog) : null;
      if (nextTarget && (!this.nearStation || this.nearStation.id !== nextTarget.station.id)) {
        this._drawWorldTargetArrow(ctx, nextTarget, time);
      }

      ctx.restore();

      if (nextTarget && (!this.nearStation || this.nearStation.id !== nextTarget.station.id)) {
        ctx.save();
        ctx.scale(dpr, dpr);
        this._drawMobileEdgePointer(ctx, nextTarget, cssW, cssH, scale, offsetX, offsetY, time);
        ctx.restore();
      }
    }

    _getNextObjectiveStation(floor, prog) {
      if (floor.isPromotion && !prog.elevatorUnlocked) {
        const promo = floor.stations.find((s) => s.kind === "promotion");
        return promo ? { station: promo, tag: "EXAM", color: "#be123c", bg: "#ffe4e6" } : null;
      }

      const pickNearest = (list) => {
        if (!list.length) return null;
        return list.slice().sort((a, b) => {
          const da = Math.hypot(a.x + a.w / 2 - this.player.x, a.y + a.h / 2 - this.player.y);
          const db = Math.hypot(b.x + b.w / 2 - this.player.x, b.y + b.h / 2 - this.player.y);
          return da - db;
        })[0];
      };

      const unreadLogic = pickNearest(
        floor.stations.filter((s) => s.kind === "logic" && !this.state.readLogics.includes(s.id))
      );
      if (unreadLogic) {
        return { station: unreadLogic, tag: "LOGIC", color: "#0284c7", bg: "#e0f2fe" };
      }

      const unsolvedChallenge = pickNearest(
        floor.stations.filter((s) => s.kind === "challenge" && !this.state.solvedChallenges.includes(s.id))
      );
      if (unsolvedChallenge) {
        return { station: unsolvedChallenge, tag: "CODE", color: "#15803d", bg: "#dcfce7" };
      }

      if (prog.elevatorUnlocked) {
        const elev = floor.stations.find((s) => s.kind === "elevator");
        if (elev) return { station: elev, tag: "ELEVATOR", color: "#d97706", bg: "#fef3c7" };
      }
      return null;
    }

    _drawWorldTargetArrow(ctx, targetInfo, time) {
      const st = targetInfo.station;
      const tx = st.x + st.w / 2;
      const bob = Math.sin(time * 5.5) * 4;
      const ty = st.y - 26 + bob;

      ctx.save();
      ctx.fillStyle = targetInfo.color;
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(tx, ty + 11);
      ctx.lineTo(tx - 9, ty - 4);
      ctx.lineTo(tx - 3.5, ty - 4);
      ctx.lineTo(tx - 3.5, ty - 13);
      ctx.lineTo(tx + 3.5, ty - 13);
      ctx.lineTo(tx + 3.5, ty - 4);
      ctx.lineTo(tx + 9, ty - 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    _drawMobileEdgePointer(ctx, targetInfo, cssW, cssH, scale, offsetX, offsetY, time) {
      const st = targetInfo.station;
      const sx = (st.x + st.w / 2) * scale + offsetX;
      const sy = (st.y + st.h / 2) * scale + offsetY;

      // Only show the edge compass arrow when the objective station is off-screen or near edge
      if (sx >= 32 && sx <= cssW - 32 && sy >= 54 && sy <= cssH - 32) {
        return;
      }

      const cx = cssW / 2;
      const cy = cssH / 2;
      const vx = sx - cx;
      const vy = sy - cy;
      const angle = Math.atan2(vy, vx);

      const minX = 32;
      const maxX = cssW - 32;
      const minY = 58;
      const maxY = cssH - 34;

      const tX = vx > 0 ? (maxX - cx) / vx : vx < 0 ? (minX - cx) / vx : Infinity;
      const tY = vy > 0 ? (maxY - cy) / vy : vy < 0 ? (minY - cy) / vy : Infinity;
      const t = Math.min(tX, tY);
      const ax = Math.max(minX, Math.min(maxX, cx + vx * t));
      const ay = Math.max(minY, Math.min(maxY, cy + vy * t));
      const pulse = 1 + Math.sin(time * 6) * 0.08;

      ctx.save();
      ctx.translate(ax, ay);
      ctx.scale(pulse, pulse);

      // Soft dark aura for contrast over bright walls
      ctx.fillStyle = "rgba(28, 25, 23, 0.24)";
      ctx.beginPath();
      ctx.arc(0, 2, 18, 0, Math.PI * 2);
      ctx.fill();

      // Oriented directional circle
      ctx.rotate(angle);
      ctx.fillStyle = targetInfo.color;
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // White directional arrow inside circle pointing toward station
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-4, -6.5);
      ctx.lineTo(-1.5, 0);
      ctx.lineTo(-4, 6.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Crisp objective tag pill tucked cleanly beside/below the pointer inside bounds
      ctx.save();
      ctx.font = "900 10px Inter, system-ui, sans-serif";
      const labelText = `NEXT: ${targetInfo.tag}`;
      const pillW = Math.ceil(ctx.measureText(labelText).width) + 14;
      const pillH = 19;
      const rawPx = ax - Math.cos(angle) * 28;
      const rawPy = ay > cssH - 64 ? ay - 26 : ay + 25;
      const px = Math.max(pillW / 2 + 8, Math.min(cssW - pillW / 2 - 8, rawPx));
      const py = Math.max(48, Math.min(cssH - 16, rawPy));

      ctx.fillStyle = targetInfo.bg;
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(px - pillW / 2, py - pillH / 2, pillW, pillH, 9);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#1c1917";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(labelText, px, py + 0.5);
      ctx.restore();
    }
  }

  root.GameEngine = GameEngine;
})(typeof window !== "undefined" ? window : globalThis);
