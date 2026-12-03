import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const curriculum = require("../src/curriculum.js");
const langPacks = require("../src/lang_packs.js");
const sandbox = require("../src/sandbox.js");
const leaderboard = require("../src/leaderboard.js");
require("../src/visualizer.js");
const visualizer = globalThis.AlgoTower.visualizer;

const LANGS = ["java", "python", "c", "cpp"];

function boxesOverlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

test("All 42 tower levels (35 DSA floors + 7 Crimson Promotion Halls) have valid non-overlapping geometry", () => {
  assert.deepEqual(Object.keys(curriculum.BUILDINGS).sort(), ["c", "cpp", "java", "python"]);
  assert.equal(curriculum.FLOORS.length, 42);
  assert.equal(curriculum.FLOORS.filter((f) => !f.isPromotion).length, 35);
  assert.equal(curriculum.FLOORS.filter((f) => f.isPromotion).length, 7);

  const { width, height, wallThickness } = curriculum.WORLD;

  for (const floor of curriculum.FLOORS) {
    assert.ok(floor.spawn.x > wallThickness && floor.spawn.x < width - wallThickness);
    assert.ok(floor.spawn.y > wallThickness && floor.spawn.y < height - wallThickness);

    const spawnBox = { x: floor.spawn.x - 14, y: floor.spawn.y - 14, w: 28, h: 28 };
    const obstacles = [...(floor.walls || []), ...floor.decor, ...floor.stations];
    for (const obs of obstacles) {
      assert.equal(boxesOverlap(spawnBox, obs), false, `Level ${floor.id} spawn overlap`);
      assert.ok(obs.x >= wallThickness && obs.x + obs.w <= width - wallThickness, `Level ${floor.id} X bounds`);
      assert.ok(obs.y >= wallThickness && obs.y + obs.h <= height - wallThickness, `Level ${floor.id} Y bounds`);
    }

    const nonWalls = [...floor.decor, ...floor.stations];
    for (let i = 0; i < nonWalls.length; i++) {
      for (let j = i + 1; j < nonWalls.length; j++) {
        assert.equal(boxesOverlap(nonWalls[i], nonWalls[j]), false, `Level ${floor.id} decor/station overlap`);
      }
      for (const wall of floor.walls || []) {
        assert.equal(boxesOverlap(nonWalls[i], wall), false, `Level ${floor.id} wall overlap`);
      }
    }
  }
});

test("Every logic station (35) has code patterns for Java, Python, C, C++ and visualizer steps", () => {
  let logicCount = 0;
  for (const floor of curriculum.FLOORS) {
    for (const st of floor.stations.filter((s) => s.kind === "logic")) {
      const patterns = langPacks.LOGIC_CODE_BY_LANG[st.id];
      assert.ok(patterns, `Missing LOGIC_CODE_BY_LANG for ${st.id}`);
      for (const lang of LANGS) {
        assert.ok(patterns[lang] && patterns[lang].trim().length > 10, `Missing ${lang} logic code for ${st.id}`);
      }
      assert.ok(visualizer.getSteps(st.vizType).length >= 2);
      logicCount++;
    }
  }
  assert.equal(logicCount, 35);
});

test("All 140 language solutions (35 challenges x 4 languages) compile and pass 100% of test cases", () => {
  let verifiedCount = 0;
  for (const floor of curriculum.FLOORS) {
    for (const ch of floor.stations.filter((s) => s.kind === "challenge")) {
      const pack = langPacks.CHALLENGE_CODE_BY_LANG[ch.id];
      assert.ok(pack, `Missing CHALLENGE_CODE_BY_LANG for ${ch.id}`);

      for (const lang of LANGS) {
        const spec = pack[lang];
        assert.ok(spec && spec.solutionCode && spec.starterCode, `Missing ${lang} spec for ${ch.id}`);

        const report = sandbox.evaluateSolution(ch, spec.solutionCode, lang);
        assert.equal(
          report.compiled,
          true,
          `[${lang}] ${ch.id} (${ch.fnName}) compile error: ${report.error}`
        );
        assert.equal(
          report.allPassed,
          true,
          `[${lang}] ${ch.id} (${ch.fnName}) failed tests: ${JSON.stringify(report.results.filter((r) => !r.passed))}`
        );

        const starterReport = sandbox.evaluateSolution(ch, spec.starterCode, lang);
        assert.equal(
          starterReport.allPassed,
          false,
          `[${lang}] ${ch.id} starter code unexpectedly passed all tests`
        );
        verifiedCount++;
      }
    }
  }
  assert.equal(verifiedCount, 140);
});

test("Every Promotion Exam level has matching Rapid Revision questions", () => {
  for (const floor of curriculum.FLOORS.filter((f) => f.isPromotion)) {
    const [startF, endF] = floor.reviewRange;
    const qs = curriculum.REVISION_QUESTIONS.filter((q) => q.floor >= startF && q.floor <= endF);
    assert.equal(qs.length, 5, `Promotion Exam ${floor.examNum} should cover 5 floor questions`);
  }
});

test("Leaderboard starts with zero bot users and supports real user-to-user topic challenges", () => {
  assert.deepEqual(leaderboard.loadUsers(), []);

  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k)
  };

  leaderboard.syncRealUser({ name: "Maya", gender: "girl", building: "python", totalXp: 140, highestFloor: 2 });
  leaderboard.syncRealUser({ name: "Aarav", gender: "boy", building: "java", totalXp: 320, highestFloor: 3 });

  const roster = leaderboard.getSortedRoster("aarav");
  assert.equal(roster.length, 2);
  assert.equal(roster[0].name, "Aarav");
  assert.equal(roster[1].name, "Maya");

  const qIdx = leaderboard.pickQuestionIndicesForTopics(["arrays", "graphs"], 4);
  assert.equal(qIdx.length, 4);

  const sent = leaderboard.createPeerChallenge({
    fromName: "Aarav",
    toId: "maya",
    toName: "Maya",
    topicIds: ["arrays", "graphs"],
    topicLabels: "Arrays, Graphs",
    questionIndices: qIdx,
    fromScore: 3
  });
  assert.equal(sent.status, "pending");

  const done = leaderboard.completePeerChallenge(sent.id, 4);
  assert.equal(done.status, "completed");
  assert.equal(done.winnerId, "maya");
});
