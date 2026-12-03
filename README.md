<div align="center">

# 🏢 ByteClimb HQ

### *Walk the office. Crack the whiteboard. Ride the elevator to Principal Architect.*

**42 playable levels · 4 language towers (Java, Python, C, C++) · Interactive DSA visualizers · Live multiplayer leaderboard & topic duels**

[![Play Live on Vercel](https://img.shields.io/badge/▶_Play_Live-ByteClimb_HQ-ea580c?style=for-the-badge)](https://gameknowledge.vercel.app)
[![42 Levels](https://img.shields.io/badge/Levels-35_DSA_Floors_+_7_Exams-2563eb?style=for-the-badge)](#-the-42-level-skyscraper)
[![4 Languages](https://img.shields.io/badge/Towers-Java_·_Python_·_C_·_C++-15803d?style=for-the-badge)](#-pick-your-language-tower)
[![Tests](https://img.shields.io/badge/140_Solutions-Tested-f59e0b?style=for-the-badge)](#-run-locally)

</div>

---

## 🎮 Why ByteClimb HQ?

Learning Data Structures & Algorithms shouldn't feel like staring at a wall of dry interview problems.

In **ByteClimb HQ**, you're a brand-new engineer stepping onto a colorful tech campus. Pick your **animated Boy or Girl protagonist**, choose your **Java, Python, C, or C++ building**, and explore cozy sunlit office floors—glass cabins, conference tables, coffee bars, whiteboards, and dual-monitor coding desks—one bite-sized concept at a time.

> **One floor = one crystal-clear DSA idea + one step-by-step animated visualizer + one hands-on coding desk.**  
> No information overload. Just steady, satisfying progress all the way up to the Executive Penthouse.

---

## ✨ What Makes It Fun

- **Animated Character Selection:** Pick **Boy Engineer** (teal hoodie & headset) or **Girl Engineer** (plum blazer & gold lapel pin)—watch them wave, jump, and celebrate as you enter the campus!
- **Walkable 2.5D Office Floors:** Stroll around glass-walled manager cabins, quiet pods, bookshelves, watercoolers, and conference rooms using `WASD` / `Arrow Keys` (or click anywhere to walk).
- **Interactive DSA Whiteboards:** Walk up to whiteboards and press `E` to read the intuition, watch a **step-by-step algorithm visualizer** play out live, and answer a quick comprehension check for bonus XP.
- **Real Code Sandbox (`Java`, `Python`, `C`, `C++`):** Sit at any engineering workstation, write real code in your tower's language, and hit `Ctrl + Enter` to run visible and hidden edge-case tests!
- **Elevator & Floor-Up Celebrations:** Unlock the elevator doors on every floor, ride up with a celebratory confetti welcome, and collect every blueprint in your **DSA Handbook**.
- **Crimson Rapid Revision Promotion Chambers:** Every 5 floors, the elevator stops at a bold **Crimson & Gold Assessment Hall**! Beat the 60-second Rapid Revision sprint to earn your promotion title and unlock the next wing.
- **Bot-Free Live Leaderboard & Topic Duels:** Real engineers who sign in appear on the live side leaderboard. Pick any opponent, choose your **DSA topics of choice**, and send them a 4-round **Topic Challenge**!
- **Hard-Refresh Proof Saving:** Your account, XP, solved desks, code drafts, and floor progress persist per building even across hard refreshes.

---

## 🏛 Pick Your Language Tower

| Tower | Style & Focus | Data Structures & Syntax |
| :--- | :--- | :--- |
| ☕ **Java Spire** | Object-oriented collections | `Solution` class, `HashMap`, `HashSet`, `Stack`, `ArrayDeque`, `ListNode`, `TreeNode` |
| 🐍 **Python Tower** | Expressive & concise | `def` functions, `dict`, `set`, list slicing, tuple unpacking |
| ⚙️ **C Forge** | Close-to-the-metal pointers | `malloc`, `struct ListNode*`, `struct TreeNode*`, index arithmetic |
| ⚡ **C++ Citadel** | High-speed STL engineering | `vector`, `unordered_map`, `unordered_set`, `stack`, `queue`, `sort` |

---

## 🗺 The 42-Level Skyscraper

Every 5 DSA floors concludes with a **Crimson Rapid Revision Promotion Exam**:

| Wing | Floors | What You Master |
| :--- | :---: | :--- |
| **1. Foundations Wing** | `1 – 5` + `Exam 1` | Linear Max Scan, Prefix Sums, In-Place Array Swap, Sorted Two Sum, Fixed Sliding Window |
| **2. Hashing Wing** | `6 – 10` + `Exam 2` | Palindromes, Hash Set Duplicates, Unsorted Two Sum, Valid Anagram, First Unique Char |
| **3. Linear ADTs Wing** | `11 – 15` + `Exam 3` | Move Zeroes, Sorted Deduplication, Valid Brackets Stack, Score Stack, Monotonic Stack |
| **4. Search & Lists Wing** | `16 – 20` + `Exam 4` | Linked List Traversal, Reverse Linked List, Binary Search, Search Insert, Find Peak |
| **5. Trees & Recursion Wing** | `21 – 25` + `Exam 5` | Tribonacci Recurrence, Tree Max Depth, Invert Binary Tree, Path Sum, Tree Max Value |
| **6. Greedy & Graphs Wing** | `26 – 30` + `Exam 6` | Buy & Sell Stock, Jump Game, Merge Intervals, Number of Islands (DFS), Shortest Path (BFS) |
| **7. Optimization Penthouse** | `31 – 35` + `Final Exam` | Climbing Stairs, Min Cost Stairs, House Robber, Kadane's Subarray, Coin Change DP |

---

## 🕹 Controls

- **`WASD` / `Arrow Keys`** (or click anywhere on the office floor, or use the mobile D-pad) — Walk around the office
- **`E` / `Space`** — Inspect whiteboards, open coding desks, start Promotion Exams, or ride the Elevator
- **`Ctrl + Enter`** (inside the code editor) — Compile & run all test cases
- **`Tab`** (inside the code editor) — Insert 2-space indent

---

## 🚀 Run Locally

Zero external npm dependencies required — just **Node.js 20+**:

```bash
git clone https://github.com/savanthsan/gameknowledge.git
cd gameknowledge
npm start
```

Open **http://localhost:3000** in your browser!

### Run the Test Suite

Verify all **42 level layouts**, **35 logic stations**, and **140 coding solutions** (`35 challenges × 4 languages`):

```bash
npm test
```

---

## 🛠 Project Structure

```text
├── index.html               # Campus menu, gameplay stage, side leaderboard & modals
├── styles/main.css          # Sunlit studio palette, tactile cards & responsive layout
├── server.mjs               # Zero-dependency local Node server + live leaderboard API
├── api/                     # Vercel serverless functions (/api/health, /api/leaderboard, /api/challenges)
├── src/
│   ├── curriculum.js        # 42-level skyscraper, 4 buildings, office cabins & test suites
│   ├── lang_packs.js        # Java, Python, C & C++ logic patterns, starters & solutions
│   ├── sandbox.js           # Multi-language transpiler & automated test runner
│   ├── visualizer.js        # Step-by-step animated DSA visualizers
│   ├── sprites.js           # Boy/Girl animations, 4 campus towers & office furniture
│   ├── engine.js            # Game loop, AABB collision, particles & profile persistence
│   ├── leaderboard.js       # Bot-free live user roster & topic challenge sync
│   ├── audio.js             # Web Audio API synth sound effects
│   └── ui.js                # Menu, HUD, code editor, promotion exam & duel controller
└── tests/curriculum.test.mjs
```

---

<div align="center">

**Ready to climb from Junior Intern to Principal DSA Architect?**  
**[▶ Play ByteClimb HQ Now](https://gameknowledge.vercel.app)**

</div>
