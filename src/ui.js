(function (global) {
  "use strict";

  const root = (global.AlgoTower = global.AlgoTower || {});

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const selectScreen = document.getElementById("char-select-screen");
    const gameScreen = document.getElementById("game-screen");

    const cardBoy = document.getElementById("card-boy");
    const cardGirl = document.getElementById("card-girl");
    const previewBoy = document.getElementById("preview-boy");
    const previewGirl = document.getElementById("preview-girl");
    const nameInput = document.getElementById("player-name-input");
    const passwordInput = document.getElementById("player-password-input");
    const signinError = document.getElementById("signin-error");
    const signinNote = document.getElementById("signin-status-note");
    const mobileInteractBtn = document.getElementById("mobile-interact");
    const mobileQuestLine = document.getElementById("mobile-quest-line");
    const codeWorkspace = document.getElementById("code-workspace");
    const existingProfilesRow = document.getElementById("existing-profiles-row");
    const existingProfilesChips = document.getElementById("existing-profiles-chips");
    const buildingCards = Array.from(document.querySelectorAll(".building-card"));
    const startBtn = document.getElementById("start-game-btn");
    const startBtnText = document.getElementById("start-btn-text");

    // HUD
    const hudAvatar = document.getElementById("hud-avatar");
    const hudPlayerName = document.getElementById("hud-player-name");
    const hudXp = document.getElementById("hud-xp");
    const hudRank = document.getElementById("hud-rank");
    const hudBuildingChip = document.getElementById("hud-building-chip");
    const hudBuildingName = document.getElementById("hud-building-name");
    const hudFloorNum = document.getElementById("hud-floor-num");
    const hudFloorTitle = document.getElementById("hud-floor-title");
    const hudLogicCount = document.getElementById("hud-logic-count");
    const hudSolveCount = document.getElementById("hud-solve-count");
    const hudElevatorStatus = document.getElementById("hud-elevator-status");
    const questLogic = document.getElementById("quest-logic");
    const questSolve = document.getElementById("quest-solve");
    const questElevator = document.getElementById("quest-elevator");

    const interactToast = document.getElementById("interact-toast");
    const interactLabel = document.getElementById("interact-label");
    const npcBubble = document.getElementById("npc-bubble");
    const npcName = document.getElementById("npc-name");
    const npcText = document.getElementById("npc-text");
    const floorBanner = document.getElementById("floor-banner");
    const bannerKicker = document.getElementById("banner-kicker");
    const bannerTitle = document.getElementById("banner-title");
    const bannerSub = document.getElementById("banner-sub");
    const elevatorOverlay = document.getElementById("elevator-overlay");
    const elevTargetLabel = document.getElementById("elev-target-label");

    // Modals
    const logicModal = document.getElementById("logic-modal");
    const codeModal = document.getElementById("code-modal");
    const towerModal = document.getElementById("tower-modal");
    const handbookModal = document.getElementById("handbook-modal");
    const victoryModal = document.getElementById("victory-modal");
    const congratsModal = document.getElementById("congrats-modal");
    const promotionModal = document.getElementById("promotion-modal");
    const duelModal = document.getElementById("duel-modal");
    const sideLeaderboard = document.getElementById("side-leaderboard");
    const btnLeaderboardToggle = document.getElementById("btn-leaderboard-toggle");

    // Code editor refs
    const codeEditor = document.getElementById("code-editor");
    const lineNumbers = document.getElementById("line-numbers");
    const consoleSummary = document.getElementById("console-summary");
    const testResultsList = document.getElementById("test-results-list");
    const hintBox = document.getElementById("hint-box");
    const hintText = document.getElementById("hint-text");
    const solutionBox = document.getElementById("solution-box");
    const solutionExplain = document.getElementById("solution-explain");
    const solutionCodeEl = document.getElementById("solution-code");

    const viz = new root.visualizer.VisualizerController(
      document.getElementById("viz-canvas"),
      document.getElementById("viz-caption"),
      document.getElementById("viz-step-counter")
    );

    let selectedGender = null;
    let selectedBuilding = null;
    let selectAnim = { boy: 0, girl: 0 };
    let activeLogicStation = null;
    let activeChallenge = null;
    let bannerTimer = null;

    const engine = new root.GameEngine(document.getElementById("game-canvas"), {
      onFloorChange(floor, showBanner) {
        updateHud();
        if (showBanner) triggerFloorBanner(floor);
      },
      onProgressChange(justUnlocked) {
        updateHud();
        if (justUnlocked) {
          const fl = engine.state.currentFloor;
          const nextFl = root.curriculum.FLOORS.find((f) => f.id === fl + 1);
          if (nextFl) {
            showTransientNotice("Floor Cleared!", `Elevator unlocked → Proceed to ${nextFl.badge}!`);
          } else {
            openVictoryModal();
          }
        }
      },
      onProximity(station, npc) {
        if (station && !engine.modalOpen) {
          const prog = engine.getFloorProgress();
          const floor = engine.getFloorData();
          if (station.kind === "logic") {
            interactLabel.textContent = `Read DSA Logic: ${station.label}`;
          } else if (station.kind === "challenge") {
            interactLabel.textContent = `Solve in ${getBuildingMeta().langLabel}: ${station.label}`;
          } else if (station.kind === "promotion") {
            interactLabel.textContent = prog.elevatorUnlocked
              ? `Retake ${floor.badge} (Passed ✓)`
              : `Start ${floor.badge} (5 Rapid Revision Questions)`;
          } else if (station.kind === "elevator") {
            const nextFloor = root.curriculum.FLOORS.find((f) => f.id === engine.state.currentFloor + 1);
            interactLabel.textContent = prog.elevatorUnlocked
              ? nextFloor
                ? `Take Elevator to ${nextFloor.badge}`
                : "View Graduation Summary"
              : floor.isPromotion
              ? "Pass the Rapid Revision Exam (4/5) to unlock next wing"
              : `Elevator Locked (${prog.readCount}/${prog.totalLogics} Logic · ${prog.solvedCount}/${prog.totalChallenges} Solved)`;
          }
          interactToast.classList.remove("hidden");
          if (mobileInteractBtn) {
            mobileInteractBtn.disabled = false;
            mobileInteractBtn.textContent = `⚡ ${interactLabel.textContent}`;
          }
        } else {
          interactToast.classList.add("hidden");
          if (mobileInteractBtn) {
            mobileInteractBtn.disabled = true;
            mobileInteractBtn.textContent = "Walk near station...";
          }
        }

        if (npc && !engine.modalOpen) {
          npcName.textContent = npc.name;
          npcText.textContent = npc.tip;
          npcBubble.classList.remove("hidden");
        } else {
          npcBubble.classList.add("hidden");
        }
      },
      onInteract(station) {
        if (station.kind === "logic") openLogicModal(station);
        else if (station.kind === "challenge") openCodeModal(station);
        else if (station.kind === "promotion") openPromotionModal();
        else if (station.kind === "elevator") handleElevatorInteract();
      }
    });

    function getBuildingMeta(id = engine.state.building) {
      return root.curriculum.BUILDINGS[id] || root.curriculum.BUILDINGS.java;
    }

    // ==================== CAMPUS MENU, SIGN IN & BUILDING PICKER ====================
    function chooseGender(gender, silent = false) {
      selectedGender = gender;
      selectAnim[gender] = 1.0;
      if (!silent) root.audio.selectGender(gender);

      cardBoy.classList.toggle("selected", gender === "boy");
      cardGirl.classList.toggle("selected", gender === "girl");
      cardBoy.setAttribute("aria-pressed", String(gender === "boy"));
      cardGirl.setAttribute("aria-pressed", String(gender === "girl"));
      refreshLaunchButton();
    }

    function chooseBuilding(bldgId, silent = false) {
      selectedBuilding = bldgId;
      if (!silent) root.audio.interact();
      buildingCards.forEach((card) => {
        const isSel = card.dataset.building === bldgId;
        card.classList.toggle("selected", isSel);
        card.setAttribute("aria-pressed", String(isSel));
      });
      refreshLaunchButton();
    }

    function refreshLaunchButton() {
      const name = nameInput.value.trim();
      const pw = passwordInput ? passwordInput.value : "";
      const bMeta = selectedBuilding ? root.curriculum.BUILDINGS[selectedBuilding] : null;
      if (!name || pw.length < 4 || !selectedGender || !bMeta) {
        startBtn.disabled = true;
        startBtnText.textContent = !name
          ? "Enter Your Engineer Name"
          : pw.length < 4
          ? "Enter Password (4+ chars)"
          : !selectedGender
          ? "Select Boy or Girl Protagonist"
          : "Select One of the 4 Language Buildings";
      } else {
        startBtn.disabled = false;
        const prof = engine.getProfile(name);
        const hasBuildingSave = prof && prof.buildings && prof.buildings[selectedBuilding];
        startBtnText.textContent = hasBuildingSave
          ? `Resume ${bMeta.name} (${bMeta.langLabel}) as ${name}`
          : `Enter ${bMeta.name} (${bMeta.langLabel}) as ${name}`;
      }
    }

    let nameCheckTimer = null;
    async function refreshProfileBadges() {
      const name = nameInput.value.trim();
      const prof = name ? engine.getProfile(name) : null;
      if (prof) {
        const totals = engine.getTotalProfileStats(prof);
        signinNote.textContent = `Welcome back, ${prof.name}! Enter your password to sign in (Total XP: ${totals.totalXp}).`;
      } else if (name.length >= 2) {
        signinNote.textContent = "Checking engineer handle...";
        clearTimeout(nameCheckTimer);
        nameCheckTimer = setTimeout(async () => {
          const exists = await engine.checkAccountExists(name);
          if (nameInput.value.trim() !== name) return;
          signinNote.textContent = exists
            ? `Account "${name}" exists! Enter your password to load your saved progress on this device.`
            : `New handle "${name}"! Choose a password (4+ chars) to protect your account across devices.`;
        }, 250);
      } else {
        signinNote.textContent = "New here? Set a password to lock your handle and sync progress across devices.";
      }

      Object.keys(root.curriculum.BUILDINGS).forEach((bId) => {
        const el = document.getElementById(`bldg-prog-${bId}`);
        if (!el) return;
        const bSave = prof && prof.buildings && prof.buildings[bId];
        if (bSave) {
          const flMeta = engine.getFloorData(bSave.currentFloor || 1);
          el.textContent = `${flMeta.badge.split("·")[0].trim()} · ${bSave.xp || 0} XP`;
        } else {
          el.textContent = "Floor 1 · Fresh Start";
        }
      });
    }

    function renderSavedProfileChips() {
      const profiles = engine.listSavedProfiles();
      if (!profiles.length) {
        existingProfilesRow.classList.add("hidden");
        return;
      }
      existingProfilesRow.classList.remove("hidden");
      existingProfilesChips.innerHTML = "";
      profiles.slice(0, 6).forEach((p) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "profile-chip-btn";
        const stats = engine.getTotalProfileStats(p);
        btn.textContent = `${p.name} (${stats.totalXp} XP)`;
        btn.addEventListener("click", () => {
          nameInput.value = p.name;
          chooseGender(p.gender || "boy", true);
          chooseBuilding(p.lastBuilding || "java", true);
          refreshProfileBadges();
          refreshLaunchButton();
        });
        existingProfilesChips.appendChild(btn);
      });
    }

    cardBoy.addEventListener("click", () => chooseGender("boy"));
    cardGirl.addEventListener("click", () => chooseGender("girl"));
    buildingCards.forEach((card) => {
      card.addEventListener("click", () => chooseBuilding(card.dataset.building));
    });
    nameInput.addEventListener("input", () => {
      if (signinError) signinError.classList.add("hidden");
      refreshProfileBadges();
      refreshLaunchButton();
    });
    if (passwordInput) {
      passwordInput.addEventListener("input", () => {
        if (signinError) signinError.classList.add("hidden");
        refreshLaunchButton();
      });
    }

    function renderCampusPreviews(ts) {
      if (!selectScreen.classList.contains("active")) return;
      const t = ts / 1000;
      ["boy", "girl"].forEach((g) => {
        const cvs = g === "boy" ? previewBoy : previewGirl;
        const ctx = cvs.getContext("2d");
        ctx.clearRect(0, 0, cvs.width, cvs.height);
        if (selectAnim[g] > 0) selectAnim[g] = Math.max(0, selectAnim[g] - 0.015);
        root.sprites.drawCharacter(ctx, {
          x: cvs.width / 2,
          y: cvs.height / 2 + 16,
          gender: g,
          dir: "down",
          time: t,
          scale: 1.85,
          celebrateProgress: selectAnim[g] > 0 ? 1 - selectAnim[g] : 0,
          mode: selectedGender === g ? "celebrate" : "idle"
        });
      });

      Object.keys(root.curriculum.BUILDINGS).forEach((bId) => {
        const cvs = document.getElementById(`bldg-art-${bId}`);
        if (!cvs) return;
        root.sprites.drawBuildingPreview(cvs.getContext("2d"), bId, selectedBuilding === bId, t);
      });

      requestAnimationFrame(renderCampusPreviews);
    }

    startBtn.addEventListener("click", async () => {
      const name = nameInput.value.trim();
      const password = passwordInput ? passwordInput.value : "";
      if (!name || password.length < 4 || !selectedGender || !selectedBuilding) return;

      startBtn.disabled = true;
      startBtnText.textContent = "Verifying account...";
      if (signinError) signinError.classList.add("hidden");

      const auth = await engine.authenticateAndEnter(name, password, selectedGender, selectedBuilding);
      if (!auth.ok) {
        if (signinError) {
          signinError.textContent = auth.error || "Incorrect password.";
          signinError.classList.remove("hidden");
        }
        root.audio.fail();
        refreshLaunchButton();
        return;
      }

      launchIntoGameScreen();
    });

    function launchIntoGameScreen() {
      selectScreen.classList.remove("active");
      gameScreen.classList.add("active");
      if (global.innerWidth <= 960) {
        sideLeaderboard.classList.add("hidden");
        btnLeaderboardToggle.classList.remove("active-toggle");
      }
      drawHudAvatar();
      updateHud();
      engine.start();
    }

    function enterGame(name, gender, buildingId) {
      engine.signInAndEnter(name, gender, buildingId);
      launchIntoGameScreen();
    }

    // ==================== HARD-REFRESH AUTO-RESTORE ====================
    renderSavedProfileChips();
    const active = engine.loadActiveSession();
    if (active) {
      const { session, profile } = active;
      nameInput.value = profile.name;
      chooseGender(profile.gender || "boy", true);
      chooseBuilding(session.building || profile.lastBuilding || "java", true);
      refreshProfileBadges();

      if (session.inGame) {
        enterGame(profile.name, profile.gender || "boy", session.building || profile.lastBuilding || "java");
      } else {
        requestAnimationFrame(renderCampusPreviews);
      }
    } else {
      refreshProfileBadges();
      refreshLaunchButton();
      requestAnimationFrame(renderCampusPreviews);
    }

    // ==================== HUD & BANNERS ====================
    function drawHudAvatar() {
      const ctx = hudAvatar.getContext("2d");
      ctx.clearRect(0, 0, 42, 42);
      root.sprites.drawCharacter(ctx, {
        x: 21,
        y: 32,
        gender: engine.state.gender,
        dir: "down",
        scale: 1.0,
        mode: "portrait"
      });
    }

    function getRank(xp) {
      if (engine.state.promotedTitle && xp < 1000) return engine.state.promotedTitle;
      const ranks = root.curriculum.RANKS;
      let current = ranks[0].title;
      for (const r of ranks) {
        if (xp >= r.minXp) current = r.title;
      }
      return current;
    }

    function updateHud() {
      const floor = engine.getFloorData();
      const prog = engine.getFloorProgress();
      const bMeta = getBuildingMeta();

      hudPlayerName.textContent = engine.state.name;
      hudXp.textContent = `${engine.state.xp} XP`;
      hudRank.textContent = getRank(engine.state.xp);
      hudBuildingName.textContent = `${bMeta.name} (${bMeta.langLabel})`;
      hudBuildingChip.style.background = bMeta.color;
      hudFloorNum.textContent = floor.badge || `FLOOR ${floor.id}`;
      hudFloorTitle.textContent = floor.topic;

      if (floor.isPromotion) {
        hudLogicCount.textContent = prog.elevatorUnlocked ? "Passed" : "Exam";
        hudSolveCount.textContent = prog.elevatorUnlocked ? "4+/5" : "0/1";
      } else {
        hudLogicCount.textContent = `${prog.readCount}/${prog.totalLogics}`;
        hudSolveCount.textContent = `${prog.solvedCount}/${prog.totalChallenges}`;
      }
      if (mobileQuestLine) {
        mobileQuestLine.textContent = floor.isPromotion
          ? prog.elevatorUnlocked
            ? "Exam Passed ✓ · Take Elevator"
            : "Walk to Podium · Rapid Revision"
          : `Logic ${prog.readCount}/${prog.totalLogics} · Solved ${prog.solvedCount}/${prog.totalChallenges}`;
      }
      questLogic.classList.toggle("done", prog.readCount === prog.totalLogics);
      questSolve.classList.toggle("done", prog.solvedCount === prog.totalChallenges);
      questElevator.classList.toggle("unlocked", prog.elevatorUnlocked);
      hudElevatorStatus.textContent = prog.elevatorUnlocked ? "Elevator Unlocked!" : "Elevator Locked";

      renderLeaderboard();
    }

    function triggerFloorBanner(floor) {
      const bMeta = getBuildingMeta();
      showTransientNotice(`${bMeta.name} · ${floor.badge || `FLOOR ${floor.id}`}`, `${floor.name} — ${floor.topic}`);
    }

    function showTransientNotice(kicker, sub) {
      clearTimeout(bannerTimer);
      bannerKicker.textContent = kicker;
      bannerTitle.textContent = sub;
      bannerSub.textContent = "Walk to whiteboards & desks, solve challenges, and unlock the elevator.";
      floorBanner.classList.remove("hidden");
      bannerTimer = setTimeout(() => floorBanner.classList.add("hidden"), 3400);
    }

    // ==================== LOGIC READER MODAL (LANGUAGE-AWARE) ====================
    function openLogicModal(station) {
      activeLogicStation = station;
      engine.modalOpen = true;
      const bMeta = getBuildingMeta();
      const langCode =
        (root.langPacks &&
          root.langPacks.LOGIC_CODE_BY_LANG[station.id] &&
          root.langPacks.LOGIC_CODE_BY_LANG[station.id][engine.state.building]) ||
        station.codePattern;

      document.getElementById("logic-eyebrow").textContent = `${bMeta.name.toUpperCase()} · FLOOR ${engine.state.currentFloor} · DSA LOGIC`;
      document.getElementById("logic-title").textContent = station.title;
      document.getElementById("logic-intuition").textContent = station.intuition;
      document.getElementById("logic-time").textContent = station.timeComplexity;
      document.getElementById("logic-space").textContent = station.spaceComplexity;
      document.getElementById("logic-code-heading").textContent = `Reusable ${bMeta.langLabel} Code Pattern`;
      document.getElementById("logic-code").textContent = langCode;
      document.getElementById("logic-pitfall").textContent = station.pitfall;

      const bulletsEl = document.getElementById("logic-bullets");
      bulletsEl.innerHTML = "";
      station.bullets.forEach((b) => {
        const li = document.createElement("li");
        li.textContent = b;
        bulletsEl.appendChild(li);
      });

      document.getElementById("viz-title").textContent = `${station.label} Trace`;
      document.getElementById("viz-play").textContent = "▶ Play";
      viz.load(station.vizType);

      const quiz = station.quiz;
      const qOpts = document.getElementById("quiz-options");
      const qFeedback = document.getElementById("quiz-feedback");
      const qStatus = document.getElementById("quiz-status");
      const alreadyQuiz = engine.state.quizSolved.includes(station.id);

      document.getElementById("quiz-question").textContent = quiz.question;
      qOpts.innerHTML = "";
      qFeedback.classList.add("hidden");
      qStatus.textContent = alreadyQuiz ? "✓ +25 XP Earned" : "";

      quiz.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt";
        btn.textContent = optText;
        if (alreadyQuiz && idx === quiz.correctIndex) btn.classList.add("correct");
        btn.addEventListener("click", () => {
          qOpts.querySelectorAll(".quiz-opt").forEach((b) => (b.disabled = true));
          if (idx === quiz.correctIndex) {
            btn.classList.add("correct");
            qFeedback.textContent = `Correct! ${quiz.explanation}`;
            qFeedback.style.color = "#15803d";
            qStatus.textContent = "✓ +25 XP Earned";
            root.audio.pass();
            engine.markQuizSolved(station.id);
          } else {
            btn.classList.add("wrong");
            qOpts.children[quiz.correctIndex].classList.add("correct");
            qFeedback.textContent = `Not quite — ${quiz.explanation}`;
            qFeedback.style.color = "#be123c";
            root.audio.fail();
          }
          qFeedback.classList.remove("hidden");
        });
        qOpts.appendChild(btn);
      });

      const alreadyRead = engine.state.readLogics.includes(station.id);
      document.getElementById("logic-read-status").textContent = alreadyRead
        ? "✓ You already mastered this DSA station."
        : "Click 'Mark Logic Mastered' (+40 XP) once you've reviewed the intuition.";

      logicModal.classList.remove("hidden");
    }

    function closeLogicModal() {
      viz.stop();
      logicModal.classList.add("hidden");
      engine.modalOpen = false;
      activeLogicStation = null;
    }

    document.getElementById("viz-prev").addEventListener("click", () => viz.prev());
    document.getElementById("viz-next").addEventListener("click", () => viz.next());
    document.getElementById("viz-reset").addEventListener("click", () => {
      viz.reset();
      document.getElementById("viz-play").textContent = "▶ Play";
    });
    document.getElementById("viz-play").addEventListener("click", (e) => viz.togglePlay(e.currentTarget));
    document.getElementById("complete-logic-btn").addEventListener("click", () => {
      if (activeLogicStation) {
        engine.markLogicRead(activeLogicStation.id);
        root.audio.pass();
      }
      closeLogicModal();
    });
    document.getElementById("close-logic-modal").addEventListener("click", closeLogicModal);

    // ==================== CODING WORKSTATION MODAL (4 LANGUAGES) ====================
    function getLangChallengeSpec(station) {
      const lang = engine.state.building;
      const pack =
        root.langPacks &&
        root.langPacks.CHALLENGE_CODE_BY_LANG[station.id] &&
        root.langPacks.CHALLENGE_CODE_BY_LANG[station.id][lang];
      return pack || {
        fileName: "solution.js",
        signature: station.signature,
        starterCode: station.starterCode,
        solutionCode: station.solutionCode
      };
    }

    function openCodeModal(station) {
      activeChallenge = station;
      engine.modalOpen = true;
      const bMeta = getBuildingMeta();
      const langSpec = getLangChallengeSpec(station);

      document.getElementById("code-eyebrow").textContent = `${bMeta.name.toUpperCase()} · FLOOR ${engine.state.currentFloor} · CODING WORKSTATION`;
      document.getElementById("code-title").textContent = station.label;

      const diffEl = document.getElementById("code-diff");
      diffEl.textContent = station.difficulty;
      diffEl.className = `diff-badge diff-${station.difficulty}`;

      const langBadge = document.getElementById("code-lang-badge");
      langBadge.textContent = bMeta.langLabel;
      langBadge.className = `lang-badge badge-${bMeta.id}`;

      document.getElementById("code-desc").innerHTML = station.description;
      document.getElementById("code-fn-sig").textContent = langSpec.fileName;

      const exEl = document.getElementById("code-examples");
      exEl.innerHTML = "";
      station.examples.forEach((ex, i) => {
        const div = document.createElement("div");
        div.className = "example-card";
        const label = document.createElement("strong");
        label.textContent = `Example ${i + 1}:`;
        const br = document.createElement("br");
        const codeEl = document.createElement("code");
        codeEl.textContent = ex;
        div.append(label, br, codeEl);
        exEl.appendChild(div);
      });

      const conEl = document.getElementById("code-constraints");
      conEl.innerHTML = "";
      station.constraints.forEach((c) => {
        const li = document.createElement("li");
        li.textContent = c;
        conEl.appendChild(li);
      });

      hintBox.classList.add("hidden");
      solutionBox.classList.add("hidden");
      hintText.textContent = station.hint;
      solutionExplain.textContent = station.solutionExplain;
      solutionCodeEl.textContent = langSpec.solutionCode;

      codeEditor.value = engine.state.savedCode[station.id] || langSpec.starterCode;
      syncLineNumbers();

      consoleSummary.textContent = `Write ${bMeta.langLabel} and click "Run & Submit"`;
      consoleSummary.className = "console-summary";
      testResultsList.innerHTML = '<div class="console-placeholder">All visible and hidden edge-case tests will appear here.</div>';

      if (codeWorkspace) codeWorkspace.dataset.activePane = "problem";
      document.querySelectorAll(".m-tab-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.pane === "problem");
      });
      codeModal.classList.remove("hidden");
      if (global.innerWidth > 768) codeEditor.focus();
    }

    document.querySelectorAll(".m-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pane = btn.dataset.pane;
        if (codeWorkspace) codeWorkspace.dataset.activePane = pane;
        document.querySelectorAll(".m-tab-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.pane === pane);
        });
      });
    });

    function closeCodeModal() {
      if (activeChallenge) {
        engine.saveChallengeDraft(activeChallenge.id, codeEditor.value);
      }
      codeModal.classList.add("hidden");
      engine.modalOpen = false;
      activeChallenge = null;
    }

    function syncLineNumbers() {
      const count = codeEditor.value.split("\n").length;
      lineNumbers.textContent = Array.from({ length: count }, (_, i) => i + 1).join("\n");
    }

    codeEditor.addEventListener("input", syncLineNumbers);
    codeEditor.addEventListener("scroll", () => {
      lineNumbers.scrollTop = codeEditor.scrollTop;
    });
    codeEditor.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const s = codeEditor.selectionStart;
        const end = codeEditor.selectionEnd;
        codeEditor.value = codeEditor.value.substring(0, s) + "  " + codeEditor.value.substring(end);
        codeEditor.selectionStart = codeEditor.selectionEnd = s + 2;
        syncLineNumbers();
      } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        runChallengeTests();
      }
    });

    function runChallengeTests() {
      if (!activeChallenge) return;
      const code = codeEditor.value;
      const report = root.sandbox.evaluateSolution(activeChallenge, code, engine.state.building);

      testResultsList.innerHTML = "";
      if (!report.compiled) {
        consoleSummary.textContent = "Compilation Failed";
        consoleSummary.className = "console-summary fail";
        const row = document.createElement("div");
        row.className = "test-case-row fail";
        row.textContent = report.error;
        testResultsList.appendChild(row);
        root.audio.fail();
        return;
      }

      report.results.forEach((r) => {
        const row = document.createElement("div");
        row.className = `test-case-row ${r.passed ? "pass" : "fail"}`;
        row.innerHTML = `
          <div class="test-case-head">
            <span>${r.passed ? "✓ PASS" : "✕ FAIL"} · Test ${r.index}: ${esc(r.label)}</span>
            <span>${esc(r.elapsedMs)} ms</span>
          </div>
          <div class="test-case-detail">Input: ${esc(r.inputStr)}\nExpected: ${esc(r.expectedStr)} | Got: ${esc(r.actualStr)}${r.error ? `\nError: ${esc(r.error)}` : ""}</div>
        `;
        testResultsList.appendChild(row);
      });

      if (report.allPassed) {
        const { firstTime } = engine.markChallengeSolved(activeChallenge.id, code);
        consoleSummary.textContent = `All ${report.totalCount}/${report.totalCount} tests passed!${firstTime ? " (+100 XP)" : " (Completed)"}`;
        consoleSummary.className = "console-summary pass";
        root.audio.pass();
      } else {
        consoleSummary.textContent = `${report.passedCount}/${report.totalCount} tests passed — keep iterating!`;
        consoleSummary.className = "console-summary fail";
        root.audio.fail();
      }
    }

    document.getElementById("btn-run-tests").addEventListener("click", runChallengeTests);
    document.getElementById("btn-reset-code").addEventListener("click", () => {
      if (!activeChallenge) return;
      codeEditor.value = getLangChallengeSpec(activeChallenge).starterCode;
      syncLineNumbers();
    });
    document.getElementById("btn-hint").addEventListener("click", () => hintBox.classList.toggle("hidden"));
    document.getElementById("btn-solution").addEventListener("click", () => solutionBox.classList.toggle("hidden"));
    document.getElementById("btn-load-solution").addEventListener("click", () => {
      if (!activeChallenge) return;
      codeEditor.value = getLangChallengeSpec(activeChallenge).solutionCode;
      syncLineNumbers();
    });
    document.getElementById("close-code-modal").addEventListener("click", closeCodeModal);

    // ==================== ELEVATOR & CONGRATULATIONS ====================
    function handleElevatorInteract() {
      const prog = engine.getFloorProgress();
      if (!prog.elevatorUnlocked) {
        root.audio.fail();
        showTransientNotice(
          "ELEVATOR LOCKED",
          `Read ${prog.totalLogics - prog.readCount} more logic & solve ${prog.totalChallenges - prog.solvedCount} more problems`
        );
        return;
      }

      const nextFloor = engine.state.currentFloor + 1;
      if (nextFloor <= root.curriculum.FLOORS.length) {
        rideElevatorTo(nextFloor);
      } else {
        openVictoryModal();
      }
    }

    function rideElevatorTo(targetFloor) {
      engine.modalOpen = true;
      const targetMeta = engine.getFloorData(targetFloor);
      const goingUp = targetFloor > engine.state.currentFloor;
      elevTargetLabel.textContent = `${goingUp ? "GOING UP" : "GOING DOWN"} · ${targetMeta.badge || `FLOOR ${targetFloor}`}`;
      elevatorOverlay.classList.remove("hidden");
      elevatorOverlay.classList.add("open");

      requestAnimationFrame(() => elevatorOverlay.classList.remove("open"));

      setTimeout(() => {
        engine.loadFloor(targetFloor, true);
        elevatorOverlay.classList.add("open");
      }, 650);

      setTimeout(() => {
        elevatorOverlay.classList.add("hidden");
        if (goingUp && engine.shouldShowFloorCongrats(targetFloor)) {
          openCongratsModal(targetMeta);
        } else {
          engine.modalOpen = false;
        }
      }, 1150);
    }

    let congratsAnimId = null;
    function openCongratsModal(floor) {
      engine.modalOpen = true;
      engine.markCongratsSeen(floor.id);
      root.audio.unlockFloor();

      const prevFloor = engine.getFloorData(floor.id - 1);
      const range = floor.reviewRange || [1, 5];
      document.getElementById("congrats-eyebrow").textContent = floor.isPromotion
        ? `FLOORS ${range[0]}–${range[1]} CONQUERED · PROMOTION STAGE`
        : `CONGRATULATIONS · ${prevFloor ? prevFloor.name.toUpperCase() : "FLOOR"} CLEARED`;
      document.getElementById("congrats-title").textContent = floor.isPromotion
        ? `Welcome to ${floor.name}!`
        : `Welcome to ${floor.name}!`;
      document.getElementById("congrats-message").textContent = floor.isPromotion
        ? `Awesome progress! You completed Floors ${range[0]}–${range[1]}. Step onto the Crimson & Gold Podium and score 4/5 on the Rapid Revision Test to earn your promotion!`
        : `Great work! You unlocked ${floor.badge} (${floor.topic}) in ${getBuildingMeta().name}. Read the whiteboard and solve the desk challenge to continue.`;

      document.getElementById("congrats-stats").innerHTML = `
        <div class="v-stat"><span>ENGINEER</span><strong>${esc(engine.state.name)}</strong></div>
        <div class="v-stat"><span>TOWER XP</span><strong>${engine.state.xp} XP</strong></div>
        <div class="v-stat"><span>RANK</span><strong>${esc(getRank(engine.state.xp))}</strong></div>
      `;
      document.getElementById("congrats-continue").textContent = floor.isPromotion
        ? "Enter Crimson Assessment Hall →"
        : `Explore ${floor.badge} →`;

      const cvs = document.getElementById("congrats-canvas");
      const ctx = cvs.getContext("2d");
      const confetti = Array.from({ length: 28 }, (_, i) => ({
        x: Math.random() * cvs.width,
        y: Math.random() * cvs.height,
        vy: 35 + Math.random() * 55,
        vx: (Math.random() - 0.5) * 30,
        color: ["#ea580c", "#2563eb", "#16a34a", "#f59e0b", "#e11d48"][i % 5],
        size: 5 + (i % 4)
      }));

      let lastT = performance.now();
      function drawCongratsFrame(now) {
        if (congratsModal.classList.contains("hidden")) return;
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        ctx.clearRect(0, 0, cvs.width, cvs.height);
        confetti.forEach((c) => {
          c.x += c.vx * dt;
          c.y += c.vy * dt;
          if (c.y > cvs.height) { c.y = -6; c.x = Math.random() * cvs.width; }
          ctx.fillStyle = c.color;
          ctx.fillRect(c.x, c.y, c.size, c.size * 0.6);
        });
        root.sprites.drawCharacter(ctx, {
          x: cvs.width / 2,
          y: cvs.height / 2 + 28,
          gender: engine.state.gender,
          dir: "down",
          scale: 2.1,
          time: now / 1000,
          celebrateProgress: (Math.sin(now / 260) + 1) * 0.35,
          mode: "celebrate"
        });
        congratsAnimId = requestAnimationFrame(drawCongratsFrame);
      }

      congratsModal.classList.remove("hidden");
      cancelAnimationFrame(congratsAnimId);
      congratsAnimId = requestAnimationFrame(drawCongratsFrame);
    }

    function closeCongratsModal() {
      cancelAnimationFrame(congratsAnimId);
      congratsModal.classList.add("hidden");
      engine.modalOpen = false;
    }
    document.getElementById("congrats-continue").addEventListener("click", closeCongratsModal);
    document.getElementById("close-congrats-modal").addEventListener("click", closeCongratsModal);

    // ==================== RAPID REVISION PROMOTION EXAM ====================
    let promoState = null;
    let promoTimerId = null;

    function openPromotionModal() {
      engine.modalOpen = true;
      clearInterval(promoTimerId);
      const floor = engine.getFloorData();
      const range = floor.reviewRange || [1, 5];
      const qBank = root.curriculum.REVISION_QUESTIONS;
      const wingQs = qBank.filter((q) => q.floor >= range[0] && q.floor <= range[1]);
      const picked = (wingQs.length >= 5 ? wingQs : qBank).slice(0, 5).sort(() => Math.random() - 0.5);

      document.querySelector(".promo-eyebrow").textContent = `CRIMSON ASSESSMENT HALL · FLOORS ${range[0]}–${range[1]} REVISION`;
      promoState = { floorId: floor.id, examNum: floor.examNum || 1, questions: picked, index: 0, score: 0, timeLeft: 60, finished: false };
      document.getElementById("promo-result").classList.add("hidden");
      promotionModal.classList.remove("hidden");

      renderPromoQuestion();
      promoTimerId = setInterval(() => {
        if (!promoState || promoState.finished) return;
        promoState.timeLeft -= 1;
        document.getElementById("promo-timer").textContent = `⏱ ${promoState.timeLeft}s`;
        if (promoState.timeLeft <= 0) finishPromotionExam();
      }, 1000);
    }

    function renderPromoQuestion() {
      const q = promoState.questions[promoState.index];
      const total = promoState.questions.length;
      const topicObj = root.curriculum.TOPICS.find((t) => t.id === q.topic);

      document.getElementById("promo-progress").textContent = `Question ${promoState.index + 1} / ${total}`;
      document.getElementById("promo-score-pill").textContent = `Score: ${promoState.score}`;
      document.getElementById("promo-timer").textContent = `⏱ ${promoState.timeLeft}s`;
      document.getElementById("promo-progress-bar").style.width = `${((promoState.index + 1) / total) * 100}%`;
      document.getElementById("promo-topic-tag").textContent = topicObj ? topicObj.label : q.topic;
      document.getElementById("promo-question").textContent = q.question;

      const fb = document.getElementById("promo-feedback");
      fb.classList.add("hidden");
      const optsEl = document.getElementById("promo-options");
      optsEl.innerHTML = "";

      q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt";
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          optsEl.querySelectorAll(".quiz-opt").forEach((b) => (b.disabled = true));
          if (idx === q.correctIndex) {
            promoState.score += 1;
            btn.classList.add("correct");
            fb.textContent = `✓ Correct! ${q.explanation}`;
            fb.style.color = "#15803d";
            root.audio.pass();
          } else {
            btn.classList.add("wrong");
            optsEl.children[q.correctIndex].classList.add("correct");
            fb.textContent = `✕ ${q.explanation}`;
            fb.style.color = "#be123c";
            root.audio.fail();
          }
          document.getElementById("promo-score-pill").textContent = `Score: ${promoState.score}`;
          fb.classList.remove("hidden");

          setTimeout(() => {
            if (!promoState || promoState.finished) return;
            promoState.index += 1;
            if (promoState.index >= total) finishPromotionExam();
            else renderPromoQuestion();
          }, 1100);
        });
        optsEl.appendChild(btn);
      });
    }

    function finishPromotionExam() {
      promoState.finished = true;
      clearInterval(promoTimerId);
      const passed = promoState.score >= 4;
      const resBox = document.getElementById("promo-result");
      resBox.classList.remove("hidden");

      if (passed) {
        const { firstTime } = engine.markPromotionPassed(promoState.floorId, promoState.examNum);
        root.audio.unlockFloor();
        resBox.innerHTML = `
          <h3 style="margin:0;color:#15803d;">🎉 PROMOTION GRANTED! (${promoState.score}/${promoState.questions.length})</h3>
          <p style="margin:0;">You passed Rapid Revision Exam ${promoState.examNum} and earned <strong>${esc(engine.state.promotedTitle || "Promoted")}</strong>${firstTime ? " (+200 XP)" : ""}! The Elevator is now unlocked.</p>
          <button class="btn-tactile" id="promo-done-btn">Collect Promotion &amp; Exit</button>
        `;
        document.getElementById("promo-done-btn").addEventListener("click", closePromotionModal);
      } else {
        root.audio.fail();
        resBox.innerHTML = `
          <h3 style="margin:0;color:#be123c;">Scored ${promoState.score}/${promoState.questions.length} (Need 4/5 to Promote)</h3>
          <p style="margin:0;">Review the Notes handbook, then try the Rapid Revision sprint again!</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-tactile" id="promo-retry-btn">↺ Retry Exam</button>
            <button class="btn-secondary" id="promo-exit-btn">Close</button>
          </div>
        `;
        document.getElementById("promo-retry-btn").addEventListener("click", openPromotionModal);
        document.getElementById("promo-exit-btn").addEventListener("click", closePromotionModal);
      }
    }

    function closePromotionModal() {
      clearInterval(promoTimerId);
      promoState = null;
      promotionModal.classList.add("hidden");
      engine.modalOpen = false;
    }
    document.getElementById("close-promotion-modal").addEventListener("click", closePromotionModal);

    // ==================== LIVE REAL-USER LEADERBOARD & PEER TOPIC CHALLENGES ====================
    btnLeaderboardToggle.addEventListener("click", () => {
      sideLeaderboard.classList.toggle("hidden");
      btnLeaderboardToggle.classList.toggle("active-toggle", !sideLeaderboard.classList.contains("hidden"));
    });
    const closeSideBtn = document.getElementById("close-side-leaderboard");
    if (closeSideBtn) {
      closeSideBtn.addEventListener("click", () => {
        sideLeaderboard.classList.add("hidden");
        btnLeaderboardToggle.classList.remove("active-toggle");
      });
    }

    function renderLeaderboard(syncRemote = true) {
      if (!root.leaderboard) return;
      const prof = engine.getProfile(engine.state.name);
      const totals = engine.getTotalProfileStats(prof);
      const payload = {
        name: engine.state.name,
        gender: engine.state.gender,
        building: engine.state.building,
        totalXp: Math.max(totals.totalXp, engine.state.xp),
        highestFloor: Math.max(totals.highestFloor, engine.state.unlockedFloor),
        duelWins: engine.state.duelWins,
        duelLosses: engine.state.duelLosses
      };
      const ranked = syncRemote
        ? root.leaderboard.syncRealUser(payload, () => renderLeaderboard(false))
        : root.leaderboard.getSortedRoster(root.leaderboard.toUserId(engine.state.name));

      const me = ranked.find((r) => r.isCurrentPlayer);
      document.getElementById("side-my-rank").textContent = me ? `#${me.rank}` : "#1";
      document.getElementById("side-my-record").textContent = `${engine.state.duelWins}W - ${engine.state.duelLosses}L`;

      const listEl = document.getElementById("leaderboard-list");
      listEl.innerHTML = "";
      ranked.forEach((entry) => {
        const row = document.createElement("div");
        row.className = `lb-row ${entry.isCurrentPlayer ? "me" : ""}`;
        const bMeta = getBuildingMeta(entry.building);
        const flMeta = engine.getFloorData(entry.floor || 1);
        const floorLabel = flMeta ? flMeta.badge.replace(" / 35", "") : `Floor ${entry.floor}`;

        row.innerHTML = `
          <div class="lb-left">
            <span class="lb-rank ${entry.rank === 1 ? "top1" : ""}">#${entry.rank}</span>
            <span class="lb-avatar-dot ${entry.gender === "girl" ? "girl" : "boy"}"></span>
            <div class="lb-meta">
              <span class="lb-name">${esc(entry.name)}${entry.isCurrentPlayer ? " (You)" : ""}</span>
              <span class="lb-sub">${esc(bMeta.langLabel)} · ${floorLabel} · ${entry.wins || 0}W</span>
            </div>
          </div>
          <div class="lb-right">
            <span class="lb-xp">${entry.xp} XP</span>
          </div>
        `;

        if (!entry.isCurrentPlayer) {
          const duelBtn = document.createElement("button");
          duelBtn.className = "btn-duel-mini";
          duelBtn.textContent = "⚔️";
          duelBtn.title = `Send Topic Challenge to ${entry.name}`;
          duelBtn.addEventListener("click", () => openDuelComposer(entry.id));
          row.querySelector(".lb-right").appendChild(duelBtn);
        }
        listEl.appendChild(row);
      });

      // Render real user-to-user incoming/sent/completed challenges
      const histEl = document.getElementById("challenge-history-list");
      const myUid = root.leaderboard.toUserId(engine.state.name);
      const challenges = root.leaderboard.getChallengesForUser(engine.state.name);
      histEl.innerHTML = "";

      if (challenges.length === 0) {
        histEl.innerHTML =
          ranked.length <= 1
            ? '<div class="history-empty">No other real engineers have joined yet. When others sign in on the campus menu, they appear live above for topic challenges!</div>'
            : '<div class="history-empty">Click ⚔️ next to any signed-in engineer to send a topic challenge!</div>';
      } else {
        challenges.slice(0, 6).forEach((ch) => {
          const item = document.createElement("div");
          const isIncomingPending = ch.status === "pending" && ch.toId === myUid;
          const isSentPending = ch.status === "pending" && ch.fromId === myUid;
          item.className = `history-item ${
            ch.status === "completed" ? (ch.winnerId === myUid ? "won" : "") : "pending"
          }`;

          if (isIncomingPending) {
            item.innerHTML = `<strong>⚔️ Challenge from ${esc(ch.fromName)}!</strong><br><span>Topics: ${esc(ch.topicLabels)} · Target: ${ch.fromScore}/4</span>`;
            const accBtn = document.createElement("button");
            accBtn.className = "btn-tactile btn-sm";
            accBtn.style.marginTop = "6px";
            accBtn.textContent = "Accept & Play →";
            accBtn.addEventListener("click", () => startAcceptChallenge(ch));
            item.appendChild(accBtn);
          } else if (isSentPending) {
            item.innerHTML = `<strong>⏳ Sent to ${esc(ch.toName)}</strong> (${ch.fromScore}/4)<br><span>${esc(ch.topicLabels)} · Waiting for ${esc(ch.toName)}</span>`;
          } else {
            const won = ch.winnerId === myUid;
            const tie = ch.winnerId === "tie";
            const other = ch.fromId === myUid ? ch.toName : ch.fromName;
            item.innerHTML = `<strong>${tie ? "🤝 Tie" : won ? "🏆 Won" : "⚔️ Lost"} vs ${esc(other)}</strong> (${ch.fromScore}-${ch.toScore})<br><span>${esc(ch.topicLabels)}</span>`;
          }
          histEl.appendChild(item);
        });
      }
    }

    let duelSelectedTopics = new Set(["arrays"]);
    let activeDuel = null;

    function openDuelComposer(preselectOppId = null) {
      if (global.innerWidth <= 960) {
        sideLeaderboard.classList.add("hidden");
        btnLeaderboardToggle.classList.remove("active-toggle");
      }
      engine.modalOpen = true;
      const myUid = root.leaderboard.toUserId(engine.state.name);
      const peers = root.leaderboard.getSortedRoster(myUid).filter((r) => !r.isCurrentPlayer);

      const noPeersMsg = document.getElementById("duel-no-peers-msg");
      const oppWrap = document.getElementById("duel-opp-wrap");
      const launchBtn = document.getElementById("btn-launch-duel");
      const sel = document.getElementById("duel-opponent-select");
      sel.innerHTML = "";

      if (peers.length === 0) {
        noPeersMsg.classList.remove("hidden");
        oppWrap.classList.add("hidden");
        launchBtn.disabled = true;
      } else {
        noPeersMsg.classList.add("hidden");
        oppWrap.classList.remove("hidden");
        launchBtn.disabled = false;
        peers.forEach((opp) => {
          const opt = document.createElement("option");
          opt.value = opp.id;
          opt.textContent = `#${opp.rank} ${opp.name} (${opp.xp} XP)`;
          if (preselectOppId && opp.id === preselectOppId) opt.selected = true;
          sel.appendChild(opt);
        });
      }

      const topicGrid = document.getElementById("duel-topic-grid");
      topicGrid.innerHTML = "";
      root.curriculum.TOPICS.forEach((t) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = `topic-pill ${duelSelectedTopics.has(t.id) ? "selected" : ""}`;
        pill.textContent = t.label;
        pill.addEventListener("click", () => {
          if (duelSelectedTopics.has(t.id)) {
            if (duelSelectedTopics.size > 1) duelSelectedTopics.delete(t.id);
          } else {
            duelSelectedTopics.add(t.id);
          }
          pill.classList.toggle("selected", duelSelectedTopics.has(t.id));
        });
        topicGrid.appendChild(pill);
      });

      document.getElementById("duel-modal-title").textContent = "Send Topic Challenge";
      document.getElementById("duel-setup-view").classList.remove("hidden");
      document.getElementById("duel-play-view").classList.add("hidden");
      duelModal.classList.remove("hidden");
    }

    document.getElementById("btn-open-challenge-composer").addEventListener("click", () => openDuelComposer());

    document.getElementById("btn-launch-duel").addEventListener("click", () => {
      const oppId = document.getElementById("duel-opponent-select").value;
      const opponent = root.leaderboard.loadUsers().find((u) => u.id === oppId);
      if (!opponent) return;

      const topicIds = Array.from(duelSelectedTopics);
      const topicLabels = root.curriculum.TOPICS.filter((t) => topicIds.includes(t.id))
        .map((t) => t.label.split("&")[0].trim())
        .join(", ");
      const questionIndices = root.leaderboard.pickQuestionIndicesForTopics(topicIds, 4);
      const questions = questionIndices.map((i) => root.curriculum.REVISION_QUESTIONS[i]);

      activeDuel = {
        mode: "send",
        opponent,
        topicIds,
        topicLabels,
        questionIndices,
        questions,
        index: 0,
        playerScore: 0
      };

      beginDuelPlayView(`Topic Challenge → ${opponent.name}`, opponent.name, "Pending", topicLabels);
    });

    function startAcceptChallenge(ch) {
      if (global.innerWidth <= 960) {
        sideLeaderboard.classList.add("hidden");
        btnLeaderboardToggle.classList.remove("active-toggle");
      }
      engine.modalOpen = true;
      const questions = ch.questionIndices.map((i) => root.curriculum.REVISION_QUESTIONS[i]).filter(Boolean);
      activeDuel = {
        mode: "accept",
        challenge: ch,
        topicLabels: ch.topicLabels,
        questions,
        index: 0,
        playerScore: 0
      };
      duelModal.classList.remove("hidden");
      beginDuelPlayView(`Accepting Challenge from ${ch.fromName}`, ch.fromName, String(ch.fromScore), ch.topicLabels);
    }

    function beginDuelPlayView(title, oppName, oppScoreLabel, topicLabels) {
      document.getElementById("duel-modal-title").textContent = title;
      document.getElementById("duel-p1-name").textContent = engine.state.name;
      document.getElementById("duel-p2-name").textContent = oppName;
      document.getElementById("duel-p1-score").textContent = "0";
      document.getElementById("duel-p2-score").textContent = oppScoreLabel;
      document.getElementById("duel-topics-summary").textContent = topicLabels;
      document.getElementById("duel-result-banner").classList.add("hidden");
      document.getElementById("duel-setup-view").classList.add("hidden");
      document.getElementById("duel-play-view").classList.remove("hidden");
      renderDuelRound();
    }

    function renderDuelRound() {
      const q = activeDuel.questions[activeDuel.index];
      const total = activeDuel.questions.length;
      document.getElementById("duel-q-counter").textContent = `Round ${activeDuel.index + 1} / ${total}`;
      document.getElementById("duel-question").textContent = q.question;
      const fb = document.getElementById("duel-feedback");
      fb.classList.add("hidden");

      const opts = document.getElementById("duel-options");
      opts.innerHTML = "";
      q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt";
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          opts.querySelectorAll(".quiz-opt").forEach((b) => (b.disabled = true));
          if (idx === q.correctIndex) {
            activeDuel.playerScore += 1;
            btn.classList.add("correct");
            fb.textContent = `✓ Point scored! ${q.explanation}`;
            fb.style.color = "#15803d";
            root.audio.pass();
          } else {
            btn.classList.add("wrong");
            opts.children[q.correctIndex].classList.add("correct");
            fb.textContent = `✕ ${q.explanation}`;
            fb.style.color = "#be123c";
            root.audio.fail();
          }
          document.getElementById("duel-p1-score").textContent = String(activeDuel.playerScore);
          fb.classList.remove("hidden");

          setTimeout(() => {
            if (!activeDuel) return;
            activeDuel.index += 1;
            if (activeDuel.index >= total) finishDuel();
            else renderDuelRound();
          }, 950);
        });
        opts.appendChild(btn);
      });
    }

    function finishDuel() {
      const banner = document.getElementById("duel-result-banner");
      banner.classList.remove("hidden");

      if (activeDuel.mode === "send") {
        root.leaderboard.createPeerChallenge(
          {
            fromName: engine.state.name,
            toId: activeDuel.opponent.id,
            toName: activeDuel.opponent.name,
            topicIds: activeDuel.topicIds,
            topicLabels: activeDuel.topicLabels,
            questionIndices: activeDuel.questionIndices,
            fromScore: activeDuel.playerScore
          },
          () => renderLeaderboard(false)
        );
        engine.recordDuelOutcome(15, "sent");
        root.audio.pass();
        banner.innerHTML = `
          <h3 style="margin:0;color:#15803d;">📨 Challenge Sent to ${esc(activeDuel.opponent.name)}!</h3>
          <p style="margin:0;">You scored <strong>${activeDuel.playerScore}/${activeDuel.questions.length}</strong> on <em>${esc(activeDuel.topicLabels)}</em> (+15 XP). When ${esc(activeDuel.opponent.name)} signs in and accepts your challenge, the winner earns +75 XP!</p>
          <button class="btn-tactile" id="duel-close-done">Back to Office</button>
        `;
      } else {
        const ch = root.leaderboard.completePeerChallenge(
          activeDuel.challenge.id,
          activeDuel.playerScore,
          () => renderLeaderboard(false)
        );
        const myUid = root.leaderboard.toUserId(engine.state.name);
        const won = ch && ch.winnerId === myUid;
        const tie = ch && ch.winnerId === "tie";
        const xpGain = won ? 75 : 25;
        engine.recordDuelOutcome(xpGain, won ? "win" : tie ? "tie" : "loss");
        if (won) root.audio.unlockFloor();
        banner.innerHTML = `
          <h3 style="margin:0;color:${won ? "#15803d" : "#b45309"};">${tie ? "🤝 Draw Match!" : won ? `🏆 You defeated ${esc(activeDuel.challenge.fromName)}!` : `⚔️ ${esc(activeDuel.challenge.fromName)} edged ahead!`}</h3>
          <p style="margin:0;">Score: You <strong>${activeDuel.playerScore}</strong> – <strong>${activeDuel.challenge.fromScore}</strong> ${esc(activeDuel.challenge.fromName)}. You earned <strong>+${xpGain} XP</strong>!</p>
          <button class="btn-tactile" id="duel-close-done">Back to Office</button>
        `;
      }

      document.getElementById("duel-close-done").addEventListener("click", closeDuelModal);
    }

    function closeDuelModal() {
      activeDuel = null;
      duelModal.classList.add("hidden");
      engine.modalOpen = false;
    }
    document.getElementById("close-duel-modal").addEventListener("click", closeDuelModal);

    // ==================== TOWER MAP, HANDBOOK & VICTORY ====================
    document.getElementById("btn-tower-map").addEventListener("click", () => {
      engine.modalOpen = true;
      const list = document.getElementById("tower-floors-list");
      list.innerHTML = "";
      root.curriculum.FLOORS.forEach((fl) => {
        const unlocked = fl.id <= engine.state.unlockedFloor;
        const isCurrent = fl.id === engine.state.currentFloor;
        const prog = engine.getFloorProgress(fl.id);

        const card = document.createElement("div");
        card.className = `tower-floor-card ${isCurrent ? "current" : ""} ${unlocked ? "" : "locked"}`;
        card.innerHTML = `
          <div class="tower-floor-info">
            <span class="modal-eyebrow">${fl.badge || `FLOOR ${fl.id}`} ${unlocked ? "· UNLOCKED" : "· LOCKED"}</span>
            <h3>${fl.name}</h3>
            <p>${fl.topic} · ${fl.isPromotion ? (prog.elevatorUnlocked ? "Exam Passed ✓" : "Rapid Revision Test") : `Logic ${prog.readCount}/${prog.totalLogics} · Solved ${prog.solvedCount}/${prog.totalChallenges}`}</p>
          </div>
        `;
        const btn = document.createElement("button");
        btn.className = isCurrent ? "btn-secondary btn-sm" : "btn-tactile btn-sm";
        btn.textContent = isCurrent ? "Current Floor" : unlocked ? "Take Elevator" : "Locked";
        btn.disabled = !unlocked || isCurrent;
        btn.addEventListener("click", () => {
          towerModal.classList.add("hidden");
          rideElevatorTo(fl.id);
        });
        card.appendChild(btn);
        list.appendChild(card);
      });
      towerModal.classList.remove("hidden");
      const currentCard = list.querySelector(".tower-floor-card.current");
      if (currentCard) currentCard.scrollIntoView({ block: "center" });
    });

    document.getElementById("close-tower-modal").addEventListener("click", () => {
      towerModal.classList.add("hidden");
      engine.modalOpen = false;
    });

    document.getElementById("btn-handbook").addEventListener("click", () => {
      engine.modalOpen = true;
      const box = document.getElementById("handbook-content");
      box.innerHTML = "";
      const bMeta = getBuildingMeta();
      root.curriculum.FLOORS.forEach((fl) => {
        fl.stations
          .filter((s) => s.kind === "logic")
          .forEach((st) => {
            const unlocked = engine.state.readLogics.includes(st.id);
            const card = document.createElement("div");
            card.className = `handbook-card ${unlocked ? "" : "locked-note"}`;
            const eye = document.createElement("span");
            eye.className = "modal-eyebrow";
            const h3 = document.createElement("h3");
            const p = document.createElement("p");

            if (unlocked) {
              eye.textContent = `${bMeta.langLabel} · FLOOR ${fl.dsaFloor || fl.id} · ${st.timeComplexity}`;
              h3.textContent = st.title;
              p.textContent = st.intuition;
              const pre = document.createElement("pre");
              pre.className = "code-snippet";
              const code = document.createElement("code");
              code.textContent =
                (root.langPacks &&
                  root.langPacks.LOGIC_CODE_BY_LANG[st.id] &&
                  root.langPacks.LOGIC_CODE_BY_LANG[st.id][engine.state.building]) ||
                st.codePattern;
              pre.appendChild(code);
              card.append(eye, h3, p, pre);
            } else {
              eye.textContent = `FLOOR ${fl.dsaFloor || fl.id} · UNREAD`;
              h3.textContent = `🔒 ${st.label}`;
              p.textContent = `Visit the whiteboard on Floor ${fl.dsaFloor || fl.id} to unlock this DSA blueprint.`;
              card.append(eye, h3, p);
            }
            box.appendChild(card);
          });
      });
      handbookModal.classList.remove("hidden");
    });

    document.getElementById("close-handbook-modal").addEventListener("click", () => {
      handbookModal.classList.add("hidden");
      engine.modalOpen = false;
    });

    function openVictoryModal() {
      engine.modalOpen = true;
      const cvs = document.getElementById("victory-canvas");
      const ctx = cvs.getContext("2d");
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      root.sprites.drawCharacter(ctx, {
        x: 110,
        y: 120,
        gender: engine.state.gender,
        dir: "down",
        scale: 2.3,
        time: 0.4,
        mode: "celebrate"
      });
      const totalChallenges = root.curriculum.FLOORS.reduce(
        (acc, fl) => acc + fl.stations.filter((s) => s.kind === "challenge").length,
        0
      );
      const totalLogics = root.curriculum.FLOORS.reduce(
        (acc, fl) => acc + fl.stations.filter((s) => s.kind === "logic").length,
        0
      );
      document.getElementById("victory-stats").innerHTML = `
        <div class="v-stat"><span>ENGINEER</span><strong>${esc(engine.state.name)}</strong></div>
        <div class="v-stat"><span>BUILDING</span><strong>${esc(getBuildingMeta().name)}</strong></div>
        <div class="v-stat"><span>TOWER XP</span><strong>${engine.state.xp} XP</strong></div>
        <div class="v-stat"><span>PROBLEMS</span><strong>${engine.state.solvedChallenges.length} / ${totalChallenges}</strong></div>
        <div class="v-stat"><span>LOGIC</span><strong>${engine.state.readLogics.length} / ${totalLogics}</strong></div>
      `;
      victoryModal.classList.remove("hidden");
    }

    document.getElementById("victory-continue").addEventListener("click", () => {
      victoryModal.classList.add("hidden");
      engine.modalOpen = false;
    });
    document.getElementById("close-victory-modal").addEventListener("click", () => {
      victoryModal.classList.add("hidden");
      engine.modalOpen = false;
    });

    // Sound & Campus Switch (preserves profile, returns to campus menu)
    document.getElementById("btn-sound").addEventListener("click", () => {
      const muted = root.audio.toggleMute();
      document.getElementById("sound-icon").textContent = muted ? "🔇" : "🔊";
    });

    document.getElementById("btn-switch-char").addEventListener("click", () => {
      engine.save(false);
      engine.stop();
      gameScreen.classList.remove("active");
      selectScreen.classList.add("active");
      renderSavedProfileChips();
      refreshProfileBadges();
      refreshLaunchButton();
      requestAnimationFrame(renderCampusPreviews);
    });

    // Mobile D-pad
    document.querySelectorAll(".dpad-btn[data-dir]").forEach((btn) => {
      const dir = btn.dataset.dir;
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        engine.dpadDir = dir;
        engine.moveTarget = null;
      });
      btn.addEventListener("pointerup", () => (engine.dpadDir = null));
      btn.addEventListener("pointercancel", () => (engine.dpadDir = null));
      btn.addEventListener("pointerleave", () => (engine.dpadDir = null));
    });
    document.getElementById("mobile-interact").addEventListener("click", () => engine.triggerInteract());

    // Periodic live leaderboard refresh when in-game
    setInterval(() => {
      if (gameScreen.classList.contains("active") && !engine.modalOpen && root.leaderboard.fetchRemoteLeaderboard) {
        root.leaderboard.fetchRemoteLeaderboard(() => renderLeaderboard(false));
      }
    }, 10000);

    // Escape closes active modal
    global.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!logicModal.classList.contains("hidden")) closeLogicModal();
      else if (!codeModal.classList.contains("hidden")) closeCodeModal();
      else if (!congratsModal.classList.contains("hidden")) closeCongratsModal();
      else if (!promotionModal.classList.contains("hidden")) closePromotionModal();
      else if (!duelModal.classList.contains("hidden")) closeDuelModal();
      else if (!towerModal.classList.contains("hidden")) {
        towerModal.classList.add("hidden");
        engine.modalOpen = false;
      } else if (!handbookModal.classList.contains("hidden")) {
        handbookModal.classList.add("hidden");
        engine.modalOpen = false;
      }
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
