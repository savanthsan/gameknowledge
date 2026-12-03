(function (global) {
  "use strict";

  const root = (global.AlgoTower = global.AlgoTower || {});

  function getSteps(vizType) {
    switch (vizType) {
      case "twoPointers":
        return [
          {
            caption: "Sorted array, target = 11. Place left = 0 (val 1) and right = 5 (val 14).",
            render(ctx) {
              drawArray(ctx, [1, 3, 5, 6, 8, 14], { left: 0, right: 5, note: "1 + 14 = 15 > 11" });
            }
          },
          {
            caption: "Sum 15 > 11, so decrement right-- to index 4 (val 8).",
            render(ctx) {
              drawArray(ctx, [1, 3, 5, 6, 8, 14], { left: 0, right: 4, note: "1 + 8 = 9 < 11" });
            }
          },
          {
            caption: "Sum 9 < 11, so increment left++ to index 1 (val 3).",
            render(ctx) {
              drawArray(ctx, [1, 3, 5, 6, 8, 14], { left: 1, right: 4, found: true, note: "3 + 8 = 11 == target! Return [1, 4]" });
            }
          }
        ];

      case "slidingWindow":
        return [
          {
            caption: "Find max sum of k = 3 contiguous items. Initial window [2, 1, 5] = 8.",
            render(ctx) {
              drawWindow(ctx, [2, 1, 5, 1, 3, 2], 0, 2, "sum = 8, best = 8");
            }
          },
          {
            caption: "Slide right: +1, -2 → window [1, 5, 1] = 7. Best remains 8.",
            render(ctx) {
              drawWindow(ctx, [2, 1, 5, 1, 3, 2], 1, 3, "sum = 8 + 1 - 2 = 7, best = 8");
            }
          },
          {
            caption: "Slide right: +3, -1 → window [5, 1, 3] = 9. New best = 9!",
            render(ctx) {
              drawWindow(ctx, [2, 1, 5, 1, 3, 2], 2, 4, "sum = 7 + 3 - 1 = 9, best = 9!", true);
            }
          },
          {
            caption: "Slide right: +2, -5 → window [1, 3, 2] = 6. Final answer = 9.",
            render(ctx) {
              drawWindow(ctx, [2, 1, 5, 1, 3, 2], 3, 5, "sum = 6, final best = 9");
            }
          }
        ];

      case "hashMap":
        return [
          {
            caption: "Unsorted nums = [3, 2, 4], target = 6. i=0: need = 3, not in Map → store 3→0.",
            render(ctx) {
              drawHash(ctx, [3, 2, 4], 0, [["3", "idx 0"]], "need = 6 - 3 = 3 (miss)");
            }
          },
          {
            caption: "i=1 (val 2): need = 6 - 2 = 4, not in Map → store 2→1.",
            render(ctx) {
              drawHash(ctx, [3, 2, 4], 1, [["3", "idx 0"], ["2", "idx 1"]], "need = 6 - 2 = 4 (miss)");
            }
          },
          {
            caption: "i=2 (val 4): need = 6 - 4 = 2. seen.has(2) is TRUE at idx 1 → Return [1, 2]!",
            render(ctx) {
              drawHash(ctx, [3, 2, 4], 2, [["3", "idx 0"], ["2", "idx 1"]], "HIT! seen.get(2) = 1 → [1, 2]", 1);
            }
          }
        ];

      case "freqMap":
        return [
          {
            caption: "Compare s='tea' and t='eat'. First count every character of s.",
            render(ctx) {
              drawBuckets(ctx, "s = 'tea'", [["t", 1], ["e", 1], ["a", 1]], "Incremented counts for s");
            }
          },
          {
            caption: "Scan t='eat': decrement 'e' (1→0), 'a' (1→0), 't' (1→0).",
            render(ctx) {
              drawBuckets(ctx, "t = 'eat'", [["t", 0], ["e", 0], ["a", 0]], "All counts balanced to 0 → Valid Anagram!", true);
            }
          }
        ];

      case "stackQueue":
        return [
          {
            caption: "Validate '({[]})'. Push '(' then '{' then '[' onto the LIFO stack.",
            render(ctx) {
              drawStack(ctx, ["(", "{", "["], "Top of stack is '['");
            }
          },
          {
            caption: "Read ']': matches top '[' → pop! Then '}' matches '{' → pop!",
            render(ctx) {
              drawStack(ctx, ["("], "Inner pairs matched & popped");
            }
          },
          {
            caption: "Read ')': matches '(' → pop! Stack is empty → Valid = true.",
            render(ctx) {
              drawStack(ctx, [], "Stack empty at end → Valid!", true);
            }
          }
        ];

      case "linkedList":
        return [
          {
            caption: "Initial: prev = null, curr = [1]. Save nextTemp = [2].",
            render(ctx) {
              drawLinkedList(ctx, [1, 2, 3], -1, 0, "curr.next currently points forward");
            }
          },
          {
            caption: "Flip curr.next = prev (null). Advance prev = [1], curr = [2].",
            render(ctx) {
              drawLinkedList(ctx, [1, 2, 3], 0, 1, "Node 1 now points to null");
            }
          },
          {
            caption: "Flip [2].next = [1], then [3].next = [2]. prev is new head [3]!",
            render(ctx) {
              drawLinkedList(ctx, [1, 2, 3], 2, 3, "Reversed: 3 → 2 → 1 → null", true);
            }
          }
        ];

      case "binarySearch":
        return [
          {
            caption: "nums = [1, 3, 5, 7, 9, 11], target = 7. lo=0, hi=5 → mid=2 (val 5).",
            render(ctx) {
              drawBSearch(ctx, [1, 3, 5, 7, 9, 11], 0, 5, 2, "5 < 7 → discard left half (lo = mid + 1)");
            }
          },
          {
            caption: "lo=3, hi=5 → mid=4 (val 9). 9 > 7 → discard right half (hi = mid - 1).",
            render(ctx) {
              drawBSearch(ctx, [1, 3, 5, 7, 9, 11], 3, 5, 4, "9 > 7 → hi = 4 - 1 = 3");
            }
          },
          {
            caption: "lo=3, hi=3 → mid=3 (val 7). Found at index 3 in 3 checks!",
            render(ctx) {
              drawBSearch(ctx, [1, 3, 5, 7, 9, 11], 3, 3, 3, "nums[3] === 7 → Return 3!", true);
            }
          }
        ];

      case "binaryTree":
        return [
          {
            caption: "Post-order DFS depth: visit leaf 9 → depth = 1.",
            render(ctx) {
              drawTree(ctx, { active: 9, done: [9] }, "Leaf 9: 1 + max(0, 0) = 1");
            }
          },
          {
            caption: "Visit right subtree (20 with leaves 15, 7) → depth(20) = 1 + max(1, 1) = 2.",
            render(ctx) {
              drawTree(ctx, { active: 20, done: [9, 15, 7, 20] }, "Subtree 20 has depth 2");
            }
          },
          {
            caption: "Combine at root 3: 1 + max(depth(9)=1, depth(20)=2) = 3!",
            render(ctx) {
              drawTree(ctx, { active: 3, done: [9, 15, 7, 20, 3] }, "Root 3 returns total maxDepth = 3", true);
            }
          }
        ];

      case "graphBfs":
        return [
          {
            caption: "BFS from src=0 to dst=4. Enqueue [0, dist=0].",
            render(ctx) {
              drawGraph(ctx, [0], 0, "Ring 0: {0}");
            }
          },
          {
            caption: "Pop 0, enqueue unvisited neighbors 1 and 2 at dist = 1.",
            render(ctx) {
              drawGraph(ctx, [0, 1, 2], 1, "Ring 1: {1, 2} (dist = 1)");
            }
          },
          {
            caption: "Neighbors of 1, 2 discover node 3 at dist = 2.",
            render(ctx) {
              drawGraph(ctx, [0, 1, 2, 3], 3, "Ring 2: {3} (dist = 2)");
            }
          },
          {
            caption: "Pop 3, discover dst=4 at dist = 3! First arrival is shortest.",
            render(ctx) {
              drawGraph(ctx, [0, 1, 2, 3, 4], 4, "Reached dst=4 at shortest distance = 3!", true);
            }
          }
        ];

      case "gridDfs":
        return [
          {
            caption: "Scan grid. Found unvisited '1' at (0,0) → islands = 1.",
            render(ctx) {
              drawGrid(ctx, [[1,1,0],[1,0,0],[0,0,1]], [[0,0]], "Start flood-fill from (0,0)");
            }
          },
          {
            caption: "DFS sinks all connected '1's of Island #1 so they aren't recounted.",
            render(ctx) {
              drawGrid(ctx, [[2,2,0],[2,0,0],[0,0,1]], [[0,0],[0,1],[1,0]], "Island #1 sunk (marked visited)");
            }
          },
          {
            caption: "Scan reaches (2,2)='1' → islands = 2 and sink it. Total = 2!",
            render(ctx) {
              drawGrid(ctx, [[2,2,0],[2,0,0],[0,0,2]], [[2,2]], "Found & sunk Island #2 → Total = 2", true);
            }
          }
        ];

      case "dpTable":
        return [
          {
            caption: "Coin Change: coins=[1,3,4], amount=6. Base case dp[0] = 0.",
            render(ctx) {
              drawDp(ctx, [0, "∞", "∞", "∞", "∞", "∞", "∞"], 0, "dp[0] = 0 coins");
            }
          },
          {
            caption: "Fill dp[1..4]: dp[1]=1, dp[2]=2, dp[3]=1 (coin 3), dp[4]=1 (coin 4).",
            render(ctx) {
              drawDp(ctx, [0, 1, 2, 1, 1, "∞", "∞"], 4, "dp[3]=1, dp[4]=1");
            }
          },
          {
            caption: "At a=6: try coin 4 (1+dp[2]=3) vs coin 3 (1+dp[3]=2) → dp[6] = 2!",
            render(ctx) {
              drawDp(ctx, [0, 1, 2, 1, 1, 2, 2], 6, "dp[6] = 2 (3 + 3 beats greedy 4+1+1!)", true);
            }
          }
        ];

      case "prefixSum":
        return [
          {
            caption: "Input [2, 4, 1, 5]. Start running total = 0 → prefix[0] = 2.",
            render(ctx) {
              drawDp(ctx, [2, "-", "-", "-"], 0, "sum = 2");
            }
          },
          {
            caption: "Add nums[1]=4 and nums[2]=1: prefix[1]=6, prefix[2]=7.",
            render(ctx) {
              drawDp(ctx, [2, 6, 7, "-"], 2, "prefix[i] = prefix[i-1] + nums[i]");
            }
          },
          {
            caption: "Add nums[3]=5 → prefix = [2, 6, 7, 12] in one O(n) pass!",
            render(ctx) {
              drawDp(ctx, [2, 6, 7, 12], 3, "Running Sum Complete: [2, 6, 7, 12]", true);
            }
          }
        ];

      case "monotonicStack":
        return [
          {
            caption: "Temps [73, 74, 75, 71]. Push idx 0 (73); 74 > 73 pops idx 0 → wait 1 day.",
            render(ctx) {
              drawStack(ctx, ["idx 1 (74)"], "Day 0 resolved: 1 - 0 = 1 day");
            }
          },
          {
            caption: "75 > 74 pops idx 1 (wait 1); then 71 < 75 so idx 3 stays waiting on stack.",
            render(ctx) {
              drawStack(ctx, ["idx 2 (75)", "idx 3 (71)"], "Monotonic decreasing stack");
            }
          },
          {
            caption: "When 76 arrives later, it resolves both 71 and 75 in O(1) each!",
            render(ctx) {
              drawStack(ctx, ["idx 4 (76)"], "All colder waiting days resolved!", true);
            }
          }
        ];

      case "greedyStock":
        return [
          {
            caption: "Prices [7, 1, 5, 3, 6]. Day 0: minPrice = 7, best = 0.",
            render(ctx) {
              drawWindow(ctx, [7, 1, 5, 3, 6], 0, 0, "minPrice = 7, profit = 0");
            }
          },
          {
            caption: "Day 1 sees price 1 → update minPrice = 1! Day 2 sees 5 → profit = 5 - 1 = 4.",
            render(ctx) {
              drawWindow(ctx, [7, 1, 5, 3, 6], 1, 2, "Buy at 1, sell at 5 → profit = 4");
            }
          },
          {
            caption: "Day 4 sees 6 with minPrice still 1 → best profit = 6 - 1 = 5!",
            render(ctx) {
              drawWindow(ctx, [7, 1, 5, 3, 6], 1, 4, "Best Profit = 5 (buy 1, sell 6)", true);
            }
          }
        ];

      case "kadane":
        return [
          {
            caption: "Nums [-2, 1, -3, 4, -1, 2, 1]. At -2: curr=-2. At 1: restart! (1 > -2+1).",
            render(ctx) {
              drawWindow(ctx, [-2, 1, -3, 4, -1, 2, 1], 1, 1, "Drop negative prefix; restart at 1");
            }
          },
          {
            caption: "At -3: curr=-2. At 4: drop negative prefix again! Start fresh at 4.",
            render(ctx) {
              drawWindow(ctx, [-2, 1, -3, 4, -1, 2, 1], 3, 3, "Restart at 4 → curr = 4");
            }
          },
          {
            caption: "Extend [4, -1, 2, 1]: 4 - 1 + 2 + 1 = 6! Best subarray sum = 6.",
            render(ctx) {
              drawWindow(ctx, [-2, 1, -3, 4, -1, 2, 1], 3, 6, "Max Subarray Sum = 6!", true);
            }
          }
        ];

      case "intervals":
      default:
        return [
          {
            caption: "Unsorted intervals: [[8,10], [1,3], [2,6]]. Step 1: Sort by start time.",
            render(ctx) {
              drawIntervals(ctx, [[1,3],[2,6],[8,10]], 0, "Sorted: [1,3], [2,6], [8,10]");
            }
          },
          {
            caption: "[2,6] starts at 2 <= prev end 3 → overlap! Merge to [1, max(3,6)] = [1,6].",
            render(ctx) {
              drawIntervals(ctx, [[1,6],[8,10]], 0, "Merged [1,3] + [2,6] → [1,6]", true);
            }
          },
          {
            caption: "[8,10] starts at 8 > 6 → disjoint. Append [8,10]. Result: [[1,6],[8,10]].",
            render(ctx) {
              drawIntervals(ctx, [[1,6],[8,10]], 1, "Final: [[1,6], [8,10]]", true);
            }
          }
        ];
    }
  }

  // ---- Drawing helpers for visualizer canvas (520 x 270) ----
  function clearBg(ctx) {
    ctx.fillStyle = "#060911";
    ctx.fillRect(0, 0, 520, 270);
  }

  function drawFooterNote(ctx, text, success = false) {
    ctx.fillStyle = success ? "#34d399" : "#94a3b8";
    ctx.font = "bold 13px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(text, 260, 236);
  }

  function drawArray(ctx, arr, { left, right, found, note }) {
    clearBg(ctx);
    const boxW = 62;
    const gap = 10;
    const startX = (520 - (arr.length * boxW + (arr.length - 1) * gap)) / 2;
    arr.forEach((v, i) => {
      const x = startX + i * (boxW + gap);
      const y = 92;
      const isL = i === left;
      const isR = i === right;
      ctx.fillStyle = found && (isL || isR) ? "#065f46" : isL || isR ? "#1e293b" : "#0f172a";
      ctx.strokeStyle = found && (isL || isR) ? "#34d399" : isL ? "#22d3ee" : isR ? "#a78bfa" : "#334155";
      ctx.lineWidth = isL || isR ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.roundRect(x, y, boxW, 56, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 18px monospace";
      ctx.textAlign = "center";
      ctx.fillText(String(v), x + boxW / 2, y + 34);

      ctx.fillStyle = "#64748b";
      ctx.font = "11px monospace";
      ctx.fillText(`[${i}]`, x + boxW / 2, y + 72);

      if (isL) {
        ctx.fillStyle = "#22d3ee";
        ctx.font = "bold 12px monospace";
        ctx.fillText("L ▼", x + boxW / 2, y - 12);
      }
      if (isR) {
        ctx.fillStyle = "#a78bfa";
        ctx.font = "bold 12px monospace";
        ctx.fillText("R ▼", x + boxW / 2, y - 12);
      }
    });
    drawFooterNote(ctx, note, found);
  }

  function drawWindow(ctx, arr, l, r, note, success = false) {
    clearBg(ctx);
    const boxW = 62;
    const gap = 10;
    const startX = (520 - (arr.length * boxW + (arr.length - 1) * gap)) / 2;
    const wx = startX + l * (boxW + gap) - 6;
    const ww = (r - l + 1) * boxW + (r - l) * gap + 12;
    ctx.fillStyle = success ? "rgba(52, 211, 153, 0.14)" : "rgba(34, 211, 238, 0.12)";
    ctx.strokeStyle = success ? "#34d399" : "#22d3ee";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(wx, 78, ww, 84, 12);
    ctx.fill();
    ctx.stroke();

    arr.forEach((v, i) => {
      const x = startX + i * (boxW + gap);
      const inWin = i >= l && i <= r;
      ctx.fillStyle = inWin ? "#1e293b" : "#0f172a";
      ctx.strokeStyle = inWin ? "#38bdf8" : "#334155";
      ctx.beginPath();
      ctx.roundRect(x, 92, boxW, 56, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 18px monospace";
      ctx.textAlign = "center";
      ctx.fillText(String(v), x + boxW / 2, 126);
    });
    drawFooterNote(ctx, note, success);
  }

  function drawHash(ctx, arr, activeIdx, mapEntries, note, hitIdx = -1) {
    clearBg(ctx);
    arr.forEach((v, i) => {
      const x = 44 + i * 74;
      ctx.fillStyle = i === activeIdx ? "#1e293b" : "#0f172a";
      ctx.strokeStyle = i === activeIdx ? "#fbbf24" : "#334155";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, 54, 58, 48, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 17px monospace";
      ctx.textAlign = "center";
      ctx.fillText(String(v), x + 29, 84);
      ctx.fillStyle = "#64748b";
      ctx.font = "11px monospace";
      ctx.fillText(`i=${i}`, x + 29, 118);
    });

    // Hash map box on right
    ctx.fillStyle = "#0f172a";
    ctx.strokeStyle = "#818cf8";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(295, 36, 196, 152, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#a5b4fc";
    ctx.font = "bold 12px monospace";
    ctx.textAlign = "left";
    ctx.fillText("Map<val, idx>", 312, 60);

    mapEntries.forEach(([k, val], idx) => {
      const y = 76 + idx * 34;
      const isHit = hitIdx === idx;
      ctx.fillStyle = isHit ? "rgba(52, 211, 153, 0.22)" : "#1e293b";
      ctx.beginPath();
      ctx.roundRect(310, y, 166, 26, 6);
      ctx.fill();
      ctx.fillStyle = isHit ? "#6ee7b7" : "#e2e8f0";
      ctx.font = "13px monospace";
      ctx.fillText(`${k}  →  ${val}`, 322, y + 17);
    });
    drawFooterNote(ctx, note, hitIdx >= 0);
  }

  function drawBuckets(ctx, label, pairs, note, success = false) {
    clearBg(ctx);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "bold 14px monospace";
    ctx.textAlign = "center";
    ctx.fillText(label, 260, 46);
    pairs.forEach(([k, c], i) => {
      const x = 105 + i * 115;
      ctx.fillStyle = success ? "#064e3b" : "#1e293b";
      ctx.strokeStyle = success ? "#34d399" : "#818cf8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, 82, 84, 86, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#a5b4fc";
      ctx.font = "bold 18px monospace";
      ctx.fillText(`'${k}'`, x + 42, 114);
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 20px monospace";
      ctx.fillText(String(c), x + 42, 148);
    });
    drawFooterNote(ctx, note, success);
  }

  function drawStack(ctx, items, note, success = false) {
    clearBg(ctx);
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(190, 42);
    ctx.lineTo(190, 192);
    ctx.lineTo(330, 192);
    ctx.lineTo(330, 42);
    ctx.stroke();

    items.forEach((ch, idx) => {
      const y = 152 - idx * 42;
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = "#fbbf24";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(206, y, 108, 34, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 17px monospace";
      ctx.textAlign = "center";
      ctx.fillText(ch, 260, y + 23);
    });
    drawFooterNote(ctx, note, success);
  }

  function drawLinkedList(ctx, vals, reversedUpTo, currIdx, note, success = false) {
    clearBg(ctx);
    vals.forEach((v, i) => {
      const x = 76 + i * 130;
      const y = 94;
      ctx.fillStyle = i === currIdx ? "#312e81" : "#1e293b";
      ctx.strokeStyle = i <= reversedUpTo ? "#34d399" : i === currIdx ? "#fbbf24" : "#38bdf8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, 70, 48, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 18px monospace";
      ctx.textAlign = "center";
      ctx.fillText(String(v), x + 35, y + 30);

      // Arrow
      ctx.strokeStyle = i <= reversedUpTo ? "#34d399" : "#94a3b8";
      ctx.fillStyle = ctx.strokeStyle;
      ctx.font = "bold 18px monospace";
      if (i < vals.length - 1) {
        const arrow = i < reversedUpTo ? "←" : "→";
        ctx.fillText(arrow, x + 100, y + 30);
      }
    });
    drawFooterNote(ctx, note, success);
  }

  function drawBSearch(ctx, arr, lo, hi, mid, note, success = false) {
    clearBg(ctx);
    const boxW = 62;
    const gap = 10;
    const startX = (520 - (arr.length * boxW + (arr.length - 1) * gap)) / 2;
    arr.forEach((v, i) => {
      const x = startX + i * (boxW + gap);
      const inRange = i >= lo && i <= hi;
      ctx.globalAlpha = inRange ? 1 : 0.25;
      ctx.fillStyle = i === mid && success ? "#065f46" : i === mid ? "#312e81" : "#0f172a";
      ctx.strokeStyle = i === mid ? "#a78bfa" : "#334155";
      ctx.lineWidth = i === mid ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.roundRect(x, 92, boxW, 56, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 18px monospace";
      ctx.textAlign = "center";
      ctx.fillText(String(v), x + boxW / 2, 126);
      ctx.globalAlpha = 1;
      if (i === lo) {
        ctx.fillStyle = "#22d3ee";
        ctx.font = "bold 11px monospace";
        ctx.fillText("lo", x + boxW / 2, 168);
      }
      if (i === hi) {
        ctx.fillStyle = "#fbbf24";
        ctx.font = "bold 11px monospace";
        ctx.fillText("hi", x + boxW / 2, 182);
      }
      if (i === mid) {
        ctx.fillStyle = "#c4b5fd";
        ctx.font = "bold 11px monospace";
        ctx.fillText("mid ▼", x + boxW / 2, 78);
      }
    });
    drawFooterNote(ctx, note, success);
  }

  function drawTree(ctx, state, note, success = false) {
    clearBg(ctx);
    const nodes = [
      { v: 3, x: 260, y: 46 },
      { v: 9, x: 165, y: 112 },
      { v: 20, x: 355, y: 112 },
      { v: 15, x: 300, y: 178 },
      { v: 7, x: 410, y: 178 }
    ];
    const edges = [[0, 1], [0, 2], [2, 3], [2, 4]];
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 2;
    edges.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(nodes[a].x, nodes[a].y);
      ctx.lineTo(nodes[b].x, nodes[b].y);
      ctx.stroke();
    });
    nodes.forEach((n) => {
      const done = state.done.includes(n.v);
      const act = state.active === n.v;
      ctx.fillStyle = act ? "#4c1d95" : done ? "#065f46" : "#1e293b";
      ctx.strokeStyle = act ? "#c4b5fd" : done ? "#34d399" : "#64748b";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 14px monospace";
      ctx.textAlign = "center";
      ctx.fillText(String(n.v), n.x, n.y + 5);
    });
    drawFooterNote(ctx, note, success);
  }

  function drawGraph(ctx, visited, active, note, success = false) {
    clearBg(ctx);
    const pts = [
      { id: 0, x: 95, y: 112 },
      { id: 1, x: 195, y: 56 },
      { id: 2, x: 195, y: 168 },
      { id: 3, x: 310, y: 112 },
      { id: 4, x: 420, y: 112 }
    ];
    const edges = [[0,1],[0,2],[1,3],[2,3],[3,4]];
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 2.5;
    edges.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(pts[a].x, pts[a].y);
      ctx.lineTo(pts[b].x, pts[b].y);
      ctx.stroke();
    });
    pts.forEach((p) => {
      const isVis = visited.includes(p.id);
      const isAct = active === p.id;
      ctx.fillStyle = isAct ? "#065f46" : isVis ? "#164e63" : "#1e293b";
      ctx.strokeStyle = isAct ? "#34d399" : isVis ? "#22d3ee" : "#475569";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 15px monospace";
      ctx.textAlign = "center";
      ctx.fillText(String(p.id), p.x, p.y + 5);
    });
    drawFooterNote(ctx, note, success);
  }

  function drawGrid(ctx, grid, highlight, note, success = false) {
    clearBg(ctx);
    const cell = 46;
    const sx = 260 - (3 * cell) / 2;
    const sy = 42;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const val = grid[r][c];
        const isHi = highlight.some(([hr, hc]) => hr === r && hc === c);
        ctx.fillStyle = val === 2 ? "#065f46" : val === 1 ? "#0284c7" : "#0f172a";
        ctx.strokeStyle = isHi ? "#fbbf24" : "#334155";
        ctx.lineWidth = isHi ? 2.5 : 1.5;
        ctx.beginPath();
        ctx.roundRect(sx + c * cell, sy + r * cell, cell - 4, cell - 4, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 15px monospace";
        ctx.textAlign = "center";
        ctx.fillText(val === 2 ? "✓" : String(val), sx + c * cell + 21, sy + r * cell + 27);
      }
    }
    drawFooterNote(ctx, note, success);
  }

  function drawDp(ctx, dp, active, note, success = false) {
    clearBg(ctx);
    const boxW = 54;
    const gap = 8;
    const sx = (520 - (dp.length * boxW + (dp.length - 1) * gap)) / 2;
    dp.forEach((v, i) => {
      const x = sx + i * (boxW + gap);
      ctx.fillStyle = i === active && success ? "#065f46" : i <= active ? "#1e293b" : "#0f172a";
      ctx.strokeStyle = i === active ? "#fbbf24" : i < active ? "#34d399" : "#334155";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, 86, boxW, 54, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 16px monospace";
      ctx.textAlign = "center";
      ctx.fillText(String(v), x + boxW / 2, 118);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "11px monospace";
      ctx.fillText(`a=${i}`, x + boxW / 2, 158);
    });
    drawFooterNote(ctx, note, success);
  }

  function drawIntervals(ctx, intervals, activeIdx, note, success = false) {
    clearBg(ctx);
    const scale = 34;
    const ox = 65;
    intervals.forEach(([s, e], i) => {
      const y = 60 + i * 48;
      const x = ox + s * scale;
      const w = (e - s) * scale;
      ctx.fillStyle = i === activeIdx ? "rgba(251, 191, 36, 0.25)" : "rgba(56, 189, 248, 0.2)";
      ctx.strokeStyle = i === activeIdx ? "#fbbf24" : "#38bdf8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, Math.max(24, w), 28, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 13px monospace";
      ctx.textAlign = "center";
      ctx.fillText(`[${s}, ${e}]`, x + Math.max(24, w) / 2, y + 19);
    });
    drawFooterNote(ctx, note, success);
  }

  class VisualizerController {
    constructor(canvas, captionEl, counterEl) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.captionEl = captionEl;
      this.counterEl = counterEl;
      this.steps = [];
      this.index = 0;
      this.timer = null;
    }

    load(vizType) {
      this.stop();
      this.steps = getSteps(vizType);
      this.index = 0;
      this.render();
    }

    render() {
      if (!this.steps.length) return;
      const step = this.steps[this.index];
      step.render(this.ctx);
      if (this.captionEl) this.captionEl.textContent = step.caption;
      if (this.counterEl) {
        this.counterEl.textContent = `Step ${this.index + 1} / ${this.steps.length}`;
      }
    }

    next() {
      if (!this.steps.length) return;
      this.index = (this.index + 1) % this.steps.length;
      this.render();
    }

    prev() {
      if (!this.steps.length) return;
      this.index = (this.index - 1 + this.steps.length) % this.steps.length;
      this.render();
    }

    reset() {
      this.stop();
      this.index = 0;
      this.render();
    }

    togglePlay(playBtn) {
      if (this.timer) {
        this.stop();
        if (playBtn) playBtn.textContent = "▶ Play";
        return;
      }
      if (playBtn) playBtn.textContent = "⏸ Pause";
      this.timer = setInterval(() => {
        if (this.index >= this.steps.length - 1) {
          this.stop();
          if (playBtn) playBtn.textContent = "▶ Play";
        } else {
          this.next();
        }
      }, 1700);
    }

    stop() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    }
  }

  root.visualizer = { VisualizerController, getSteps };
})(typeof window !== "undefined" ? window : globalThis);
