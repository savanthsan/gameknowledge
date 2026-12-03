(function (global) {
  "use strict";

  const root = (global.AlgoTower = global.AlgoTower || {});

  const BUILDINGS = {
    java: { id: "java", name: "Java Spire", langLabel: "JAVA", ext: "java", fileTab: "Solution.java", color: "#ea580c" },
    python: { id: "python", name: "Python Tower", langLabel: "PYTHON", ext: "py", fileTab: "solution.py", color: "#2563eb" },
    c: { id: "c", name: "C Forge", langLabel: "C", ext: "c", fileTab: "solution.c", color: "#0f766e" },
    cpp: { id: "cpp", name: "C++ Citadel", langLabel: "C++", ext: "cpp", fileTab: "solution.cpp", color: "#15803d" }
  };

  const WORLD = { width: 960, height: 580, wallThickness: 36 };

  // 6 distinct colorful office floorplans rotated across the 35 learning floors
  const WING_THEMES = [
    { floorBg: "#e9d8bd", tileLine: "rgba(120,80,40,0.11)", carpet: "rgba(14,165,233,0.14)", carpetBorder: "rgba(3,105,161,0.45)", accent: "#0284c7" },
    { floorBg: "#e2dfd7", tileLine: "rgba(79,70,229,0.10)", carpet: "rgba(99,102,241,0.14)", carpetBorder: "rgba(67,56,202,0.45)", accent: "#4f46e5" },
    { floorBg: "#efe1c6", tileLine: "rgba(180,83,9,0.10)", carpet: "rgba(245,158,11,0.16)", carpetBorder: "rgba(180,83,9,0.45)", accent: "#d97706" },
    { floorBg: "#e5dff0", tileLine: "rgba(109,40,217,0.10)", carpet: "rgba(139,92,246,0.14)", carpetBorder: "rgba(109,40,217,0.45)", accent: "#7c3aed" },
    { floorBg: "#d6ebe2", tileLine: "rgba(15,118,110,0.11)", carpet: "rgba(16,185,129,0.15)", carpetBorder: "rgba(4,120,87,0.48)", accent: "#059669" },
    { floorBg: "#f2e5c6", tileLine: "rgba(161,98,7,0.12)", carpet: "rgba(217,119,6,0.15)", carpetBorder: "rgba(146,64,14,0.52)", accent: "#b45309" }
  ];

  const OFFICE_LAYOUTS = [
    {
      spawn: { x: 105, y: 485 },
      logicPos: { x: 255, y: 94, w: 120, h: 52 },
      challengePos: { x: 525, y: 418, w: 124, h: 56 },
      elevPos: { x: 825, y: 48, w: 78, h: 68 },
      npc: { x: 210, y: 445, name: "Maya (Lead)", color: "#0ea5e9" },
      walls: [
        { x: 162, y: 38, w: 10, h: 106, style: "glass", label: "LEAD CABIN" },
        { x: 38, y: 222, w: 134, h: 10, style: "glass" },
        { x: 205, y: 186, w: 230, h: 10, style: "glass" },
        { x: 760, y: 315, w: 10, h: 98, style: "glass", label: "QUIET POD" },
        { x: 760, y: 215, w: 162, h: 10, style: "glass" }
      ],
      decor: [
        { type: "desk", x: 56, y: 64, w: 84, h: 42 },
        { type: "bookshelf", x: 52, y: 176, w: 78, h: 24 },
        { type: "reception", x: 58, y: 300, w: 98, h: 40 },
        { type: "sofa", x: 58, y: 365, w: 94, h: 40 },
        { type: "coffee", x: 56, y: 246, w: 46, h: 36 },
        { type: "watercooler", x: 112, y: 246, w: 32, h: 36 },
        { type: "table", x: 400, y: 248, w: 156, h: 74 },
        { type: "desk", x: 804, y: 262, w: 88, h: 42 },
        { type: "plant", x: 745, y: 52, w: 36, h: 42 },
        { type: "plant", x: 874, y: 492, w: 38, h: 44 }
      ],
      carpets: [
        { x: 205, y: 74, w: 230, h: 104, label: "DSA WHITEBOARD POD" },
        { x: 465, y: 382, w: 250, h: 132, label: "CODING WORKSTATION" }
      ]
    },
    {
      spawn: { x: 105, y: 485 },
      logicPos: { x: 510, y: 94, w: 120, h: 52 },
      challengePos: { x: 270, y: 418, w: 124, h: 56 },
      elevPos: { x: 825, y: 48, w: 78, h: 68 },
      npc: { x: 818, y: 295, name: "Devon (Staff)", color: "#6366f1" },
      walls: [
        { x: 148, y: 38, w: 10, h: 140, style: "glass", label: "SERVER VAULT" },
        { x: 38, y: 245, w: 120, h: 10, style: "glass" },
        { x: 460, y: 186, w: 230, h: 10, style: "glass" },
        { x: 760, y: 325, w: 10, h: 98, style: "glass", label: "STAFF CABIN" },
        { x: 760, y: 220, w: 162, h: 10, style: "glass" }
      ],
      decor: [
        { type: "server", x: 54, y: 66, w: 46, h: 48 },
        { type: "server", x: 54, y: 126, w: 46, h: 48 },
        { type: "bookshelf", x: 52, y: 192, w: 72, h: 24 },
        { type: "sofa", x: 58, y: 315, w: 92, h: 42 },
        { type: "watercooler", x: 58, y: 264, w: 32, h: 36 },
        { type: "table", x: 400, y: 248, w: 152, h: 72 },
        { type: "desk", x: 805, y: 368, w: 86, h: 40 },
        { type: "plant", x: 745, y: 54, w: 36, h: 42 }
      ],
      carpets: [
        { x: 455, y: 74, w: 235, h: 104, label: "DSA KNOWLEDGE CABIN" },
        { x: 215, y: 382, w: 245, h: 132, label: "CODING DESK" }
      ]
    },
    {
      spawn: { x: 105, y: 485 },
      logicPos: { x: 260, y: 94, w: 120, h: 52 },
      challengePos: { x: 530, y: 418, w: 124, h: 56 },
      elevPos: { x: 825, y: 48, w: 78, h: 68 },
      npc: { x: 475, y: 222, name: "Priya (Systems)", color: "#f59e0b" },
      walls: [
        { x: 162, y: 38, w: 10, h: 112, style: "glass", label: "LOUNGE POD" },
        { x: 38, y: 224, w: 134, h: 10, style: "glass" },
        { x: 205, y: 186, w: 230, h: 10, style: "glass" },
        { x: 760, y: 318, w: 10, h: 98, style: "glass", label: "SYSTEMS ROOM" },
        { x: 760, y: 224, w: 162, h: 10, style: "glass" }
      ],
      decor: [
        { type: "coffee", x: 56, y: 68, w: 48, h: 40 },
        { type: "watercooler", x: 112, y: 68, w: 32, h: 38 },
        { type: "sofa", x: 56, y: 162, w: 94, h: 44 },
        { type: "bookshelf", x: 56, y: 280, w: 80, h: 24 },
        { type: "table", x: 402, y: 262, w: 148, h: 66 },
        { type: "desk", x: 802, y: 264, w: 88, h: 42 },
        { type: "plant", x: 745, y: 54, w: 36, h: 42 },
        { type: "plant", x: 874, y: 492, w: 38, h: 44 }
      ],
      carpets: [
        { x: 205, y: 74, w: 235, h: 104, label: "CONCEPT WHITEBOARD" },
        { x: 465, y: 382, w: 255, h: 132, label: "SYSTEMS TERMINAL" }
      ]
    },
    {
      spawn: { x: 105, y: 485 },
      logicPos: { x: 505, y: 94, w: 120, h: 52 },
      challengePos: { x: 385, y: 418, w: 124, h: 56 },
      elevPos: { x: 825, y: 48, w: 78, h: 68 },
      npc: { x: 230, y: 270, name: "Dr. Lin (R&D)", color: "#8b5cf6" },
      walls: [
        { x: 152, y: 38, w: 10, h: 132, style: "glass", label: "R&D ARCHIVE" },
        { x: 38, y: 235, w: 124, h: 10, style: "glass" },
        { x: 445, y: 186, w: 245, h: 10, style: "glass" },
        { x: 760, y: 320, w: 10, h: 98, style: "glass", label: "LAB CABIN" },
        { x: 760, y: 222, w: 162, h: 10, style: "glass" }
      ],
      decor: [
        { type: "server", x: 54, y: 66, w: 46, h: 48 },
        { type: "bookshelf", x: 52, y: 188, w: 78, h: 24 },
        { type: "plant", x: 56, y: 266, w: 38, h: 44 },
        { type: "sofa", x: 58, y: 325, w: 92, h: 42 },
        { type: "table", x: 400, y: 250, w: 150, h: 70 },
        { type: "desk", x: 804, y: 368, w: 86, h: 40 },
        { type: "plant", x: 745, y: 54, w: 36, h: 42 }
      ],
      carpets: [
        { x: 445, y: 74, w: 245, h: 104, label: "R&D LOGIC STUDIO" },
        { x: 320, y: 382, w: 260, h: 132, label: "CHALLENGE DESK" }
      ]
    }
  ];

  // 35 gentle, progressive DSA lessons (1 concept + 1 challenge per floor!)
  const LESSONS = [
    // ---- WING 1: ARRAYS & SLIDING WINDOW (Floors 1-5) ----
    {
      dsaFloor: 1, wing: "Foundations Wing", topicKey: "arrays",
      name: "Reception & Array Scan", topic: "Array Indexing & Linear Max Scan",
      tip: "Welcome to Floor 1! Start small: scan left-to-right tracking the largest value seen so far.",
      logic: {
        id: "l-01", label: "Linear Scan", vizType: "twoPointers", title: "Arrays & Single-Pass Linear Scan",
        intuition: "Arrays store elements in contiguous memory so nums[i] is O(1). To find the maximum, track best = nums[0] and update whenever nums[i] > best.",
        bullets: ["Initialize best = nums[0] (safe even if all numbers are negative).", "Loop i from 1 to n - 1 and update best.", "Each element is touched once → O(n) time, O(1) space."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Never initialize best = 0 when negative numbers exist—use nums[0].",
        quiz: { question: "Why should best start at nums[0] instead of 0?", options: ["Arrays may contain all negative values", "nums[0] is always sorted", "It saves O(n) memory"], correctIndex: 0, explanation: "If nums = [-5, -2], starting at 0 would wrongly return 0." }
      },
      challenge: {
        id: "c-01", label: "Find Maximum", difficulty: "Easy", fnName: "findMax",
        description: "Given a non-empty integer array <code>nums</code>, return the largest integer in the array.",
        examples: ["Input: nums = [3, 9, 2, 7] → Output: 9", "Input: nums = [-8, -3, -12] → Output: -3"],
        constraints: ["1 <= nums.length <= 10^4", "Solve in O(n) time and O(1) space"],
        hint: "Start best = nums[0] and loop through the remaining elements, updating best whenever you see a larger value.",
        solutionExplain: "A single linear scan compares each element to the running maximum.",
        tests: [
          { args: [[3, 9, 2, 7]], expected: 9, label: "Positive array" },
          { args: [[-8, -3, -12]], expected: -3, label: "All negatives" },
          { args: [[42]], expected: 42, label: "Single element" },
          { args: [[1, 5, 5, 2, 11]], expected: 11, label: "Max at end", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 2, wing: "Foundations Wing", topicKey: "arrays",
      name: "Prefix Sum Studio", topic: "Running Sums & Cumulative Arrays",
      tip: "Instead of re-adding from index 0 every time, add the current element to the previous running total!",
      logic: {
        id: "l-02", label: "Prefix Sum", vizType: "prefixSum", title: "Running Prefix Sums",
        intuition: "A prefix sum array stores cumulative totals: prefix[i] = prefix[i-1] + nums[i]. That turns repeated range sums into O(1) lookups.",
        bullets: ["Start with running = 0.", "At each index i, running += nums[i] and append running.", "Builds the entire prefix array in one O(n) pass."],
        timeComplexity: "O(n)", spaceComplexity: "O(n)",
        pitfall: "Keep index 0 as nums[0] (not 0) when returning runningSum of same length.",
        quiz: { question: "With a built prefix sum array, how fast is a range sum query sum(l..r)?", options: ["O(n)", "O(1) via prefix[r] - prefix[l-1]", "O(log n)"], correctIndex: 1, explanation: "Subtracting two prefix entries computes any subarray sum in O(1)." }
      },
      challenge: {
        id: "c-02", label: "Running Sum", difficulty: "Easy", fnName: "runningSum",
        description: "Given an array <code>nums</code>, return an array <code>res</code> where <code>res[i] = nums[0] + nums[1] + ... + nums[i]</code>.",
        examples: ["Input: nums = [1, 2, 3, 4] → Output: [1, 3, 6, 10]", "Input: nums = [3, 1, 2, 10, 1] → Output: [3, 4, 6, 16, 17]"],
        constraints: ["1 <= nums.length <= 10^4", "Target O(n) time"],
        hint: "Keep a variable sum = 0. For each x in nums, add x to sum and push sum to your result array.",
        solutionExplain: "Accumulating the total step by step avoids nested summations.",
        tests: [
          { args: [[1, 2, 3, 4]], expected: [1, 3, 6, 10], label: "Ascending" },
          { args: [[3, 1, 2, 10, 1]], expected: [3, 4, 6, 16, 17], label: "Mixed" },
          { args: [[-2, 5, -3]], expected: [-2, 3, 0], label: "Negatives", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 3, wing: "Foundations Wing", topicKey: "arrays",
      name: "Pointer Swap Pod", topic: "Opposite-End Two Pointers Swap",
      tip: "Place one pointer at the start and one at the end, swap them, and move inward until they meet!",
      logic: {
        id: "l-03", label: "Reverse Swap", vizType: "twoPointers", title: "In-Place Array Reversal",
        intuition: "Swapping left and right from the outer ends inward reverses an array in O(1) extra memory.",
        bullets: ["Set left = 0, right = n - 1.", "While left < right: swap nums[left] and nums[right], then left++, right--.", "Works on arrays and mutable character buffers."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Stop at left < right; using <= needlessly swaps the middle element with itself.",
        quiz: { question: "How much extra space does two-pointer in-place reversal use?", options: ["O(n)", "O(1)", "O(log n)"], correctIndex: 1, explanation: "Only two index integers and one temporary swap variable are used." }
      },
      challenge: {
        id: "c-03", label: "Reverse Array", difficulty: "Easy", fnName: "reverseArray",
        description: "Given an integer array <code>nums</code>, reverse its elements in-place using two pointers and return the reversed array.",
        examples: ["Input: nums = [1, 2, 3, 4, 5] → Output: [5, 4, 3, 2, 1]"],
        constraints: ["0 <= nums.length <= 10^4", "O(n) time, O(1) extra space"],
        hint: "Use left = 0 and right = n - 1. Swap nums[left] and nums[right] while left < right, then return nums.",
        solutionExplain: "Two pointers converge from both ends in n/2 swaps.",
        tests: [
          { args: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1], label: "Odd length" },
          { args: [[10, 20, 30, 40]], expected: [40, 30, 20, 10], label: "Even length" },
          { args: [[7]], expected: [7], label: "Single item" },
          { args: [[]], expected: [], label: "Empty", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 4, wing: "Foundations Wing", topicKey: "arrays",
      name: "Sorted Search Lounge", topic: "Two Pointers Pair Target",
      tip: "On a sorted array, compare nums[left] + nums[right] to target to decide which pointer moves!",
      logic: {
        id: "l-04", label: "Two Pointers", vizType: "twoPointers", title: "Two Pointers on Sorted Arrays",
        intuition: "Instead of checking every pair in O(n²), start at both ends of a sorted array and squeeze inward in O(n).",
        bullets: ["If sum < target → left++ to increase sum.", "If sum > target → right-- to decrease sum.", "If sum === target → return [left, right]."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Only works cleanly when the array is sorted.",
        quiz: { question: "If nums[left] + nums[right] < target in an ascending array, what should move?", options: ["left++", "right--", "Both"], correctIndex: 0, explanation: "Advancing left increases the smaller number." }
      },
      challenge: {
        id: "c-04", label: "Sorted Two Sum", difficulty: "Easy", fnName: "sortedTwoSum",
        description: "Given a <strong>sorted</strong> ascending array <code>nums</code> and <code>target</code>, return 0-based indices <code>[i, j]</code> (<code>i &lt; j</code>) such that <code>nums[i] + nums[j] == target</code>.",
        examples: ["Input: nums = [2, 7, 11, 15], target = 9 → Output: [0, 1]"],
        constraints: ["2 <= nums.length <= 10^4", "O(n) time, O(1) space"],
        hint: "Loop while (left < right) and compare nums[left] + nums[right] against target.",
        solutionExplain: "Monotonic order lets us discard one pointer per comparison.",
        tests: [
          { args: [[2, 7, 11, 15], 9], expected: [0, 1], label: "Basic pair" },
          { args: [[-3, 0, 4, 8], 5], expected: [0, 3], label: "Negatives" },
          { args: [[1, 3, 3, 9], 6], expected: [1, 2], label: "Duplicates", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 5, wing: "Foundations Wing", topicKey: "arrays",
      name: "Window Analytics Room", topic: "Fixed-Size Sliding Window",
      tip: "Add the incoming element on the right and subtract the outgoing element on the left!",
      logic: {
        id: "l-05", label: "Sliding Window", vizType: "slidingWindow", title: "Fixed Sliding Window",
        intuition: "Reuse the previous k-element sum by adding the new element and dropping the oldest element in O(1).",
        bullets: ["Accumulate windowSum += nums[i].", "Once i >= k - 1, update best and subtract nums[i - k + 1].", "Total runtime is strictly O(n)."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Initialize best to minimum integer / -Infinity if inputs can be negative.",
        quiz: { question: "What does sliding window save compared to nested loops?", options: ["Avoids re-summing k elements at every index", "Avoids using variables", "Sorts the array"], correctIndex: 0, explanation: "Reusing windowSum makes each slide O(1)." }
      },
      challenge: {
        id: "c-05", label: "Max Window Sum", difficulty: "Easy", fnName: "maxSubarraySum",
        description: "Given an integer array <code>nums</code> and integer <code>k</code>, return the maximum sum of any contiguous subarray of size <code>k</code>.",
        examples: ["Input: nums = [2, 1, 5, 1, 3, 2], k = 3 → Output: 9"],
        constraints: ["1 <= k <= nums.length <= 10^4", "Target O(n) time"],
        hint: "Maintain windowSum; when i >= k - 1, update best and subtract nums[i - k + 1].",
        solutionExplain: "One pass slides the window in O(n) time.",
        tests: [
          { args: [[2, 1, 5, 1, 3, 2], 3], expected: 9, label: "Standard" },
          { args: [[-5, -2, -1, -4], 2], expected: -3, label: "All negatives" },
          { args: [[4, 2], 2], expected: 6, label: "Full array", hidden: true }
        ]
      }
    },

    // ---- WING 2: STRINGS & HASHING (Floors 6-10) ----
    {
      dsaFloor: 6, wing: "Hashing Wing", topicKey: "hashing",
      name: "String Mirror Desk", topic: "String Two-Pointer Palindrome",
      tip: "Check s[left] == s[right] as pointers walk toward the middle!",
      logic: {
        id: "l-06", label: "Palindrome", vizType: "twoPointers", title: "Palindrome Verification",
        intuition: "A string reads the same forward and backward if every mirrored pair (left, right) matches.",
        bullets: ["Start left = 0, right = s.length - 1.", "Return false immediately on first mismatch.", "If the pointers cross without mismatch, return true."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Remember single-character and empty strings are valid palindromes.",
        quiz: { question: "What is the space complexity of checking a palindrome with two indices?", options: ["O(n)", "O(1)", "O(n²)"], correctIndex: 1, explanation: "Comparing characters directly avoids allocating a reversed copy." }
      },
      challenge: {
        id: "c-06", label: "Valid Palindrome", difficulty: "Easy", fnName: "isPalindrome",
        description: "Given a lowercase string <code>s</code>, return <code>true</code> if it reads the same forward and backward, else <code>false</code>.",
        examples: ["Input: s = 'racecar' → Output: true", "Input: s = 'hello' → Output: false"],
        constraints: ["0 <= s.length <= 10^4", "O(n) time, O(1) space"],
        hint: "Compare s[left] with s[right] while left < right.",
        solutionExplain: "Early return on any mismatch checks symmetry in O(n).",
        tests: [
          { args: ["racecar"], expected: true, label: "Odd palindrome" },
          { args: ["abba"], expected: true, label: "Even palindrome" },
          { args: ["hello"], expected: false, label: "Non-palindrome" },
          { args: ["a"], expected: true, label: "Single char", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 7, wing: "Hashing Wing", topicKey: "hashing",
      name: "Set Registry Lab", topic: "Hash Set Membership",
      tip: "A Hash Set answers 'Have I seen this before?' in O(1) average time!",
      logic: {
        id: "l-07", label: "Hash Set", vizType: "hashMap", title: "O(1) Duplicate Detection with Sets",
        intuition: "Instead of comparing every pair or sorting, insert each seen value into a Hash Set and check membership as you scan.",
        bullets: ["If seen contains x → return true immediately.", "Otherwise insert x into seen.", "O(n) average runtime."],
        timeComplexity: "O(n)", spaceComplexity: "O(n)",
        pitfall: "In C without a hash library, sorting or nested checks work on small inputs, whereas Java/Python/C++ use HashSet/set/unordered_set.",
        quiz: { question: "When does scanning with a Hash Set outperform sorting for duplicate detection?", options: ["When O(n) time is preferred over O(n log n) and O(n) space is allowed", "Always uses O(1) space", "Only on sorted arrays"], correctIndex: 0, explanation: "Hash Sets trade O(n) memory for O(n) average speed." }
      },
      challenge: {
        id: "c-07", label: "Contains Duplicate", difficulty: "Easy", fnName: "containsDuplicate",
        description: "Given an integer array <code>nums</code>, return <code>true</code> if any value appears at least twice, and <code>false</code> if every element is distinct.",
        examples: ["Input: nums = [1, 2, 3, 1] → Output: true", "Input: nums = [1, 2, 3, 4] → Output: false"],
        constraints: ["1 <= nums.length <= 10^4"],
        hint: "Store visited numbers in a Set/HashSet; if a number is already present, return true.",
        solutionExplain: "Membership lookup catches the very first repeated value.",
        tests: [
          { args: [[1, 2, 3, 1]], expected: true, label: "Has duplicate" },
          { args: [[1, 2, 3, 4]], expected: false, label: "All distinct" },
          { args: [[5, 5]], expected: true, label: "Adjacent pair", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 8, wing: "Hashing Wing", topicKey: "hashing",
      name: "Complement Lookup Pod", topic: "Hash Map Complement Lookup",
      tip: "Ask the Hash Map: 'Have I already seen target - nums[i]?'",
      logic: {
        id: "l-08", label: "Hash Map", vizType: "hashMap", title: "Hash Map Complement Pattern",
        intuition: "Store value -> index as you scan an unsorted array so finding target - x takes O(1).",
        bullets: ["Compute need = target - nums[i].", "Check seen for need BEFORE inserting nums[i].", "Return [seen[need], i]."],
        timeComplexity: "O(n)", spaceComplexity: "O(n)",
        pitfall: "Always check before inserting so you don't pair index i with itself.",
        quiz: { question: "Why check the Map before inserting nums[i]?", options: ["Prevents pairing an element with itself", "Required by compiler", "Sorts keys"], correctIndex: 0, explanation: "Ensures the matched partner appeared at an earlier index j < i." }
      },
      challenge: {
        id: "c-08", label: "Unsorted Two Sum", difficulty: "Easy", fnName: "twoSum",
        description: "Given an unsorted integer array <code>nums</code> and <code>target</code>, return indices <code>[i, j]</code> (<code>i &lt; j</code>) whose values sum to <code>target</code>.",
        examples: ["Input: nums = [3, 2, 4], target = 6 → Output: [1, 2]"],
        constraints: ["2 <= nums.length <= 10^4", "Target O(n) time"],
        hint: "Use a Map/dict storing num -> index; check if target - num is already stored.",
        solutionExplain: "Single-pass complement lookup solves unsorted Two Sum in O(n).",
        tests: [
          { args: [[3, 2, 4], 6], expected: [1, 2], label: "Unsorted" },
          { args: [[3, 3], 6], expected: [0, 1], label: "Duplicates" },
          { args: [[10, -2, 5, 8], 6], expected: [1, 3], label: "Negative complement", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 9, wing: "Hashing Wing", topicKey: "hashing",
      name: "Frequency Lab", topic: "Character Frequency Maps",
      tip: "Two strings are anagrams iff they have identical character counts!",
      logic: {
        id: "l-09", label: "Frequency Map", vizType: "freqMap", title: "Frequency Counting & Anagrams",
        intuition: "Count occurrences for string s and decrement for string t; if lengths match and no count drops below zero, they are anagrams.",
        bullets: ["If len(s) != len(t) → return false.", "Increment counts on s, decrement on t.", "Verify all counts balance to 0."],
        timeComplexity: "O(n)", spaceComplexity: "O(1) alphabet",
        pitfall: "Don't skip the length check!",
        quiz: { question: "What happens if s='ab' and t='a' without a length check?", options: ["Decrement loop might wrongly return true", "Crashes", "Sorts t"], correctIndex: 0, explanation: "Extra leftover characters in s wouldn't be caught unless lengths are checked." }
      },
      challenge: {
        id: "c-09", label: "Valid Anagram", difficulty: "Easy", fnName: "isAnagram",
        description: "Given two strings <code>s</code> and <code>t</code>, return <code>true</code> if <code>t</code> is an anagram of <code>s</code>, and <code>false</code> otherwise.",
        examples: ["Input: s = 'listen', t = 'silent' → Output: true"],
        constraints: ["0 <= s.length, t.length <= 10^4"],
        hint: "Check s.length == t.length, count characters in s, and decrement with t.",
        solutionExplain: "Frequency counting runs in O(n) time without sorting.",
        tests: [
          { args: ["listen", "silent"], expected: true, label: "Valid anagram" },
          { args: ["rat", "car"], expected: false, label: "Mismatch" },
          { args: ["aacc", "ccac"], expected: false, label: "Count mismatch", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 10, wing: "Hashing Wing", topicKey: "hashing",
      name: "Unique Signal Desk", topic: "Two-Pass Frequency Index Lookup",
      tip: "Pass 1 counts every character; Pass 2 finds the first index whose count is 1!",
      logic: {
        id: "l-10", label: "Unique Char", vizType: "freqMap", title: "Two-Pass Frequency Lookup",
        intuition: "You can't know if a character is unique until you finish reading the string—so count first, then scan in order for count === 1.",
        bullets: ["Pass 1: build freq map.", "Pass 2: iterate i = 0..n-1; return i on first freq[s[i]] === 1.", "Return -1 if none exists."],
        timeComplexity: "O(n)", spaceComplexity: "O(1) alphabet",
        pitfall: "Iterate the original string (not the map) in Pass 2 to guarantee the earliest index.",
        quiz: { question: "Why does Pass 2 iterate over the string indices rather than map keys?", options: ["To find the earliest position in s", "Maps cannot be iterated", "Saves memory"], correctIndex: 0, explanation: "Scanning 0..n-1 guarantees the first non-repeating index." }
      },
      challenge: {
        id: "c-10", label: "First Unique Char", difficulty: "Easy", fnName: "firstUniqChar",
        description: "Given a string <code>s</code>, find the first non-repeating character and return its 0-based index. If none exists, return <code>-1</code>.",
        examples: ["Input: s = 'algotower' → Output: 0 ('a')", "Input: s = 'aabb' → Output: -1"],
        constraints: ["1 <= s.length <= 10^4"],
        hint: "Build a character frequency table first, then loop i = 0..n-1 and return the first i with count 1.",
        solutionExplain: "Two linear passes run in O(n) time and O(1) alphabet space.",
        tests: [
          { args: ["leetcode"], expected: 0, label: "First char unique" },
          { args: ["lovealgotower"], expected: 2, label: "Middle unique ('v')" },
          { args: ["aabb"], expected: -1, label: "All repeat", hidden: true }
        ]
      }
    },

    // ---- WING 3: PARTITIONING & STACKS (Floors 11-15) ----
    {
      dsaFloor: 11, wing: "Linear ADTs Wing", topicKey: "linear",
      name: "Partitioning Corner", topic: "Fast/Slow Write Pointer",
      tip: "Keep a write pointer for the next non-zero slot, and let the read pointer scan forward!",
      logic: {
        id: "l-11", label: "Write Pointer", vizType: "twoPointers", title: "Fast & Slow Write-Pointer Partition",
        intuition: "To compact non-zero items to the front while preserving order, track write = 0 and swap every non-zero element into nums[write++].",
        bullets: ["Initialize write = 0.", "When nums[read] !== 0, swap nums[write] and nums[read], then write++.", "All zeroes naturally drift to the end."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Using swap keeps relative order of non-zeros intact without a second pass.",
        quiz: { question: "What does the write pointer track in Move Zeroes?", options: ["Next position for a non-zero element", "Last index of the array", "Count of zeroes"], correctIndex: 0, explanation: "Everything before write is guaranteed non-zero in original order." }
      },
      challenge: {
        id: "c-11", label: "Move Zeroes", difficulty: "Easy", fnName: "moveZeroes",
        description: "Given an integer array <code>nums</code>, move all <code>0</code>s to the end while maintaining the relative order of non-zero elements, and return the array.",
        examples: ["Input: nums = [0, 1, 0, 3, 12] → Output: [1, 3, 12, 0, 0]"],
        constraints: ["1 <= nums.length <= 10^4", "O(n) time, O(1) space"],
        hint: "Use write = 0. Whenever nums[i] != 0, swap nums[write] and nums[i] and increment write.",
        solutionExplain: "Single-pass swap moves all zeroes rightward in-place.",
        tests: [
          { args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0], label: "Mixed zeroes" },
          { args: [[0]], expected: [0], label: "Single zero" },
          { args: [[1, 2, 3]], expected: [1, 2, 3], label: "No zeroes", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 12, wing: "Linear ADTs Wing", topicKey: "linear",
      name: "Dedup Workshop", topic: "Sorted Array In-Place Dedup",
      tip: "Since duplicates are adjacent in a sorted array, only copy nums[i] when nums[i] != nums[write - 1]!",
      logic: {
        id: "l-12", label: "Sorted Dedup", vizType: "twoPointers", title: "In-Place Unique Compaction",
        intuition: "In a sorted array, every new unique value differs from the last written unique value at write - 1.",
        bullets: ["If empty return 0; otherwise start write = 1.", "For i = 1..n-1: if nums[i] != nums[write - 1], set nums[write++] = nums[i].", "Return write (number of unique elements)."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Start write at 1, not 0, because nums[0] is always the first unique element.",
        quiz: { question: "Why can we detect duplicates by checking only nums[write - 1]?", options: ["The array is sorted so duplicates are adjacent", "Arrays only have 1 duplicate", "write is always even"], correctIndex: 0, explanation: "Sorted order groups equal values together." }
      },
      challenge: {
        id: "c-12", label: "Remove Duplicates", difficulty: "Easy", fnName: "removeDuplicates",
        description: "Given a sorted ascending array <code>nums</code>, remove duplicates in-place so each unique element appears once and return the count <code>k</code> of unique elements.",
        examples: ["Input: nums = [1, 1, 2] → Output: 2", "Input: nums = [0, 0, 1, 1, 1, 2, 2, 3] → Output: 4"],
        constraints: ["0 <= nums.length <= 10^4", "O(n) time, O(1) space"],
        hint: "If empty return 0. Start write = 1 and increment whenever nums[i] != nums[write - 1].",
        solutionExplain: "Fast/slow pointer overwrites duplicates in a single O(n) pass.",
        tests: [
          { args: [[1, 1, 2]], expected: 2, label: "Three items" },
          { args: [[0, 0, 1, 1, 1, 2, 2, 3]], expected: 4, label: "Multiple groups" },
          { args: [[]], expected: 0, label: "Empty", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 13, wing: "Linear ADTs Wing", topicKey: "linear",
      name: "Bracket Vault", topic: "LIFO Stack Matching",
      tip: "Push opening brackets onto a Stack; pop and match when you see a closing bracket!",
      logic: {
        id: "l-13", label: "Bracket Stack", vizType: "stackQueue", title: "Stacks (LIFO) & Bracket Validation",
        intuition: "Nested structures always close the most recently opened item first—Last-In, First-Out.",
        bullets: ["Push '(', '[', '{' onto the stack.", "On ')', ']', '}', pop and check it matches.", "Return stack.length === 0 at the end."],
        timeComplexity: "O(n)", spaceComplexity: "O(n)",
        pitfall: "Check that stack isn't empty before popping AND is empty at the end.",
        quiz: { question: "What happens if s = '((' and you forget to check stack.empty() at the end?", options: ["It would falsely return true", "Stack overflows", "Throws syntax error"], correctIndex: 0, explanation: "Unclosed openers remain on the stack." }
      },
      challenge: {
        id: "c-13", label: "Valid Brackets", difficulty: "Easy", fnName: "isValidBrackets",
        description: "Given a string <code>s</code> of <code>'()'</code>, <code>'[]'</code>, <code>'{}'</code>, return <code>true</code> if every bracket is closed in valid nested order.",
        examples: ["Input: s = '({[]})' → Output: true", "Input: s = '([)]' → Output: false"],
        constraints: ["1 <= s.length <= 10^4"],
        hint: "Use a stack to push openers and verify every closer matches the popped top.",
        solutionExplain: "LIFO stack validates arbitrary nesting depth in O(n).",
        tests: [
          { args: ["({[]})"], expected: true, label: "Nested" },
          { args: ["()[]{}"], expected: true, label: "Sequential" },
          { args: ["([)]"], expected: false, label: "Crossed" },
          { args: ["(("], expected: false, label: "Unclosed", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 14, wing: "Linear ADTs Wing", topicKey: "linear",
      name: "Undo Scoreboard", topic: "Stack Simulation (Undo & Double)",
      tip: "Model scores with a stack so 'C' simply pops the last score and '+' peeks the last two!",
      logic: {
        id: "l-14", label: "Score Stack", vizType: "stackQueue", title: "Stack Simulation & Undo Operations",
        intuition: "Any history supporting 'cancel last action' or 'combine last two items' is naturally modeled with a Stack.",
        bullets: ["Number token → push integer.", "'C' → pop last score.", "'D' → push 2 * top.", "'+' → push sum of top two scores."],
        timeComplexity: "O(n)", spaceComplexity: "O(n)",
        pitfall: "Parse negative integer strings like '-2' properly!",
        quiz: { question: "Which operation removes the previous valid score from history?", options: ["pop()", "push()", "sort()"], correctIndex: 0, explanation: "Popping removes the most recent score in O(1)." }
      },
      challenge: {
        id: "c-14", label: "Baseball Score Stack", difficulty: "Easy", fnName: "calPoints",
        description: "Given string operations <code>ops</code>: integer adds that score, <code>'+'</code> adds sum of last two scores, <code>'D'</code> adds double the last score, <code>'C'</code> invalidates/removes the last score. Return total sum.",
        examples: ["Input: ops = ['5','2','C','D','+'] → Output: 30 (5 + 10 + 15)"],
        constraints: ["1 <= ops.length <= 1000"],
        hint: "Maintain a stack of integers; switch on '+', 'D', 'C', else parseInt.",
        solutionExplain: "Each operation updates the stack in O(1), then sum the stack.",
        tests: [
          { args: [["5","2","C","D","+"]], expected: 30, label: "Standard ops" },
          { args: [["5","-2","4","C","D","9","+","+"]], expected: 27, label: "Negative scores" },
          { args: [["1"]], expected: 1, label: "Single score", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 15, wing: "Linear ADTs Wing", topicKey: "linear",
      name: "Forecast Tower", topic: "Monotonic Decreasing Stack",
      tip: "Keep indices of unresolved colder days on a stack; when a warmer day arrives, pop and record i - prevIdx!",
      logic: {
        id: "l-15", label: "Monotonic Stack", vizType: "monotonicStack", title: "Monotonic Stack (Next Greater Element)",
        intuition: "Instead of scanning forward for every day in O(n²), keep waiting indices in decreasing temperature order. A warmer day resolves all colder days waiting on top.",
        bullets: ["Initialize ans = array of 0s and empty stack of indices.", "While stack non-empty and temps[i] > temps[top]: pop idx, set ans[idx] = i - idx.", "Push i onto stack."],
        timeComplexity: "O(n)", spaceComplexity: "O(n)",
        pitfall: "Push INDICES (not temperatures) onto the stack so you can compute day distance i - idx!",
        quiz: { question: "Why is a monotonic stack O(n) despite the inner while loop?", options: ["Each index is pushed once and popped at most once", "The array is sorted", "Stack size is always 1"], correctIndex: 0, explanation: "Amortized O(1) push/pop per element yields O(n) total." }
      },
      challenge: {
        id: "c-15", label: "Daily Temperatures", difficulty: "Medium", fnName: "dailyTemperatures",
        description: "Given daily <code>temperatures</code>, return an array where <code>ans[i]</code> is the number of days you have to wait after day <code>i</code> for a warmer temperature (or <code>0</code> if none).",
        examples: ["Input: [73,74,75,71,69,72,76,73] → Output: [1,1,4,2,1,1,0,0]"],
        constraints: ["1 <= temperatures.length <= 10^4", "Target O(n) time"],
        hint: "Store indices on a stack. Pop while temperatures[i] > temperatures[top] and set ans[idx] = i - idx.",
        solutionExplain: "Monotonic decreasing stack resolves waiting days in linear amortized time.",
        tests: [
          { args: [[73,74,75,71,69,72,76,73]], expected: [1,1,4,2,1,1,0,0], label: "Classic forecast" },
          { args: [[30,40,50,60]], expected: [1,1,1,0], label: "Strictly warming" },
          { args: [[60,50,40]], expected: [0,0,0], label: "Cooling down", hidden: true }
        ]
      }
    },

    // ---- WING 4: LINKED LISTS & BINARY SEARCH (Floors 16-20) ----
    {
      dsaFloor: 16, wing: "Search & Lists Wing", topicKey: "linear",
      name: "Node Chain Desk", topic: "Linked List Traversal",
      tip: "Walk node by node with curr = curr.next until curr reaches null!",
      logic: {
        id: "l-16", label: "List Traversal", vizType: "linkedList", title: "Linked List Traversal Basics",
        intuition: "Linked list nodes aren't indexed by [i]; you start at head and follow .next pointers until null.",
        bullets: ["Initialize curr = head, total = 0.", "While curr != null: total += curr.val, curr = curr.next.", "O(n) time, O(1) space."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Check curr != null before reading curr.val so empty lists return 0 safely.",
        quiz: { question: "What is the time complexity of accessing the k-th node in a singly linked list?", options: ["O(1)", "O(k) / O(n)", "O(log n)"], correctIndex: 1, explanation: "You must follow .next pointers sequentially from head." }
      },
      challenge: {
        id: "c-16", label: "Linked List Sum", difficulty: "Easy", fnName: "listSum",
        inputType: "list",
        description: "Given the <code>head</code> of a singly linked list (<code>node.val</code>, <code>node.next</code>), return the sum of all node values.",
        examples: ["Input: head = [4 -> 7 -> 2] → Output: 13", "Input: head = [] → Output: 0"],
        constraints: ["ListNode is provided in scope"],
        hint: "Loop while (curr != null), adding curr.val and advancing curr = curr.next.",
        solutionExplain: "Sequential pointer traversal visits each node once.",
        tests: [
          { args: [[4, 7, 2]], expected: 13, label: "Three nodes" },
          { args: [[-5, 10]], expected: 5, label: "Negative value" },
          { args: [[]], expected: 0, label: "Empty list", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 17, wing: "Search & Lists Wing", topicKey: "linear",
      name: "Pointer Rewire Lab", topic: "In-Place Linked List Reversal",
      tip: "Save nextTemp = curr.next BEFORE flipping curr.next = prev!",
      logic: {
        id: "l-17", label: "Reverse List", vizType: "linkedList", title: "In-Place Pointer Reversal",
        intuition: "Reverse every link arrow one node at a time using three pointers: prev, curr, and nextTemp.",
        bullets: ["prev = null, curr = head.", "Save nextTemp = curr.next; set curr.next = prev.", "Shift prev = curr, curr = nextTemp; return prev."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Return prev (not head or curr) when the loop ends.",
        quiz: { question: "Why must we save curr.next into nextTemp first?", options: ["Overwriting curr.next breaks the link to the rest of the list", "To double the list", "Prevents null pointer at start"], correctIndex: 0, explanation: "Once curr.next points backward, nextTemp is our only reference forward." }
      },
      challenge: {
        id: "c-17", label: "Reverse List", difficulty: "Easy", fnName: "reverseList",
        inputType: "list", outputType: "list",
        description: "Given the <code>head</code> of a singly linked list, reverse the list in-place and return the new head.",
        examples: ["Input: [1 -> 2 -> 3 -> 4] → Output: [4 -> 3 -> 2 -> 1]"],
        constraints: ["ListNode is provided in scope", "O(n) time, O(1) space"],
        hint: "Use prev = null, curr = head, and flip curr.next = prev inside while (curr != null).",
        solutionExplain: "Three-pointer rewiring reverses links without extra nodes.",
        tests: [
          { args: [[1, 2, 3, 4]], expected: [4, 3, 2, 1], label: "Four nodes" },
          { args: [[1, 2]], expected: [2, 1], label: "Two nodes" },
          { args: [[]], expected: [], label: "Empty list", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 18, wing: "Search & Lists Wing", topicKey: "trees",
      name: "Halving Search Room", topic: "Classic Binary Search",
      tip: "Check the middle element and throw away half the remaining search space every step!",
      logic: {
        id: "l-18", label: "Binary Search", vizType: "binarySearch", title: "Binary Search O(log n)",
        intuition: "On sorted data, comparing mid eliminates half of all candidates in one step.",
        bullets: ["lo = 0, hi = n - 1.", "While lo <= hi: mid = lo + (hi - lo) / 2.", "Return mid if match; else move lo = mid + 1 or hi = mid - 1."],
        timeComplexity: "O(log n)", spaceComplexity: "O(1)",
        pitfall: "Return -1 after the loop if target wasn't found.",
        quiz: { question: "Why use lo + (hi - lo) / 2 instead of (lo + hi) / 2?", options: ["Avoids integer overflow in C/Java/C++", "Runs faster", "Works on unsorted arrays"], correctIndex: 0, explanation: "lo + hi can exceed 32-bit INT_MAX on huge arrays." }
      },
      challenge: {
        id: "c-18", label: "Binary Search", difficulty: "Easy", fnName: "binarySearch",
        description: "Given a sorted ascending integer array <code>nums</code> and integer <code>target</code>, return the index of <code>target</code> or <code>-1</code> if not found.",
        examples: ["Input: nums = [-1, 0, 3, 5, 9, 12], target = 9 → Output: 4"],
        constraints: ["Must run in O(log n) time"],
        hint: "Use closed interval [lo, hi] with while (lo <= hi).",
        solutionExplain: "Halving search bounds finds target in logarithmic steps.",
        tests: [
          { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4, label: "Found" },
          { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1, label: "Not found" },
          { args: [[5], 5], expected: 0, label: "Single found", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 19, wing: "Search & Lists Wing", topicKey: "trees",
      name: "Boundary Lab", topic: "Binary Search Lower Bound",
      tip: "When target is missing from [lo, hi], lo lands at the exact sorted insertion index!",
      logic: {
        id: "l-19", label: "Lower Bound", vizType: "binarySearch", title: "Binary Search Insertion Invariant",
        intuition: "Everything before lo is strictly < target, and everything after hi is strictly > target. At termination, lo is the insertion index.",
        bullets: ["Run standard while (lo <= hi) binary search.", "If nums[mid] === target return mid.", "After loop finishes, return lo."],
        timeComplexity: "O(log n)", spaceComplexity: "O(1)",
        pitfall: "Returning -1 instead of lo fails insertion cases.",
        quiz: { question: "If target is larger than all elements in nums, what does lo equal when the loop ends?", options: ["0", "nums.length", "-1"], correctIndex: 1, explanation: "lo advances past the last index to nums.length." }
      },
      challenge: {
        id: "c-19", label: "Search Insert", difficulty: "Easy", fnName: "searchInsert",
        description: "Given sorted distinct array <code>nums</code> and <code>target</code>, return its index if found, or the index where it would be inserted in order.",
        examples: ["Input: nums = [1, 3, 5, 6], target = 2 → Output: 1"],
        constraints: ["O(log n) time required"],
        hint: "Standard binary search, returning lo instead of -1 at the end.",
        solutionExplain: "Loop invariant guarantees lo is the first index >= target.",
        tests: [
          { args: [[1, 3, 5, 6], 5], expected: 2, label: "Found" },
          { args: [[1, 3, 5, 6], 2], expected: 1, label: "Insert middle" },
          { args: [[1, 3, 5, 6], 7], expected: 4, label: "Insert end", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 20, wing: "Search & Lists Wing", topicKey: "trees",
      name: "Summit Search Pod", topic: "Binary Search on Slope (Peak)",
      tip: "If nums[mid] < nums[mid + 1], a peak MUST exist on the right side!",
      logic: {
        id: "l-20", label: "Peak Search", vizType: "binarySearch", title: "Binary Search Beyond Sorted Arrays",
        intuition: "Binary search works whenever a mid comparison tells you which half guarantees an answer—even on unsorted peak landscapes!",
        bullets: ["Use lo = 0, hi = n - 1, while (lo < hi).", "If nums[mid] < nums[mid + 1] → slope rises right, set lo = mid + 1.", "Else → peak is at mid or left, set hi = mid."],
        timeComplexity: "O(log n)", spaceComplexity: "O(1)",
        pitfall: "Use while (lo < hi) so mid + 1 is always in bounds!",
        quiz: { question: "Why is mid + 1 safe inside while (lo < hi)?", options: ["Since lo < hi and mid = floor((lo+hi)/2), mid < hi so mid + 1 <= hi", "Arrays wrap around", "hi is doubled"], correctIndex: 0, explanation: "Integer floor midpoint is strictly less than hi whenever lo < hi." }
      },
      challenge: {
        id: "c-20", label: "Find Peak Element", difficulty: "Medium", fnName: "findPeakElement",
        description: "Given an integer array <code>nums</code> where adjacent elements differ, find a peak element (strictly greater than its neighbors) and return its index.",
        examples: ["Input: nums = [1, 2, 3, 1] → Output: 2"],
        constraints: ["1 <= nums.length <= 10^4", "Target O(log n) time"],
        hint: "Binary search with lo = 0, hi = n - 1, while (lo < hi): if nums[mid] < nums[mid + 1] move lo = mid + 1 else hi = mid.",
        solutionExplain: "Always stepping uphill guarantees converging to a local peak in O(log n).",
        tests: [
          { args: [[1, 2, 3, 1]], expected: 2, label: "Mountain peak" },
          { args: [[10, 20, 15, 2]], expected: 1, label: "Early peak" },
          { args: [[5]], expected: 0, label: "Single element", hidden: true }
        ]
      }
    },

    // ---- WING 5: RECURSION & BINARY TREES (Floors 21-25) ----
    {
      dsaFloor: 21, wing: "Trees & Recursion Wing", topicKey: "trees",
      name: "Recurrence Lounge", topic: "Base Cases & State Recurrence",
      tip: "Handle base cases n == 0, 1, 2 first, then slide 3 variables upward!",
      logic: {
        id: "l-21", label: "Recurrence", vizType: "dpTable", title: "Recurrence & Avoiding Exponential Work",
        intuition: "Naive recursion recalculates the same subproblems exponentially. Computing bottom-up from base cases turns O(3^n) into O(n)!",
        bullets: ["Base cases: T(0)=0, T(1)=1, T(2)=1.", "Recurrence: T(n) = T(n-1) + T(n-2) + T(n-3).", "Track only the last 3 values for O(1) space."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Plain recursive tribonacci(35) times out without memoization or iteration.",
        quiz: { question: "Why does naive 3-way recursion blow up in runtime?", options: ["Repeatedly recomputes overlapping subtrees", "Uses too many variables", "Loops forever"], correctIndex: 0, explanation: "Memoizing or iterating bottom-up computes each state once." }
      },
      challenge: {
        id: "c-21", label: "N-th Tribonacci", difficulty: "Easy", fnName: "tribonacci",
        description: "The Tribonacci sequence satisfies <code>T(0) = 0, T(1) = 1, T(2) = 1</code>, and <code>T(n) = T(n-1) + T(n-2) + T(n-3)</code> for <code>n >= 3</code>. Return <code>T(n)</code>.",
        examples: ["Input: n = 4 → Output: 4 (0+1+1=2, 1+1+2=4)"],
        constraints: ["0 <= n <= 35", "Target O(n) time"],
        hint: "Handle n <= 2 directly, then roll a, b, c = 0, 1, 1 up to n.",
        solutionExplain: "Rolling three state variables computes T(n) in O(n) time and O(1) space.",
        tests: [
          { args: [4], expected: 4, label: "n = 4" },
          { args: [25], expected: 1389537, label: "Larger n" },
          { args: [0], expected: 0, label: "Base n = 0", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 22, wing: "Trees & Recursion Wing", topicKey: "trees",
      name: "Tree Canopy Lab", topic: "Binary Tree Max Depth",
      tip: "Depth of a node is 1 + max(depth(left), depth(right)), with null returning 0!",
      logic: {
        id: "l-22", label: "Tree Depth", vizType: "binaryTree", title: "Binary Trees & Recursive DFS",
        intuition: "Every child of a binary tree node is the root of a smaller binary tree.",
        bullets: ["Base case: root == null → return 0.", "Recursive case: 1 + max(maxDepth(root.left), maxDepth(root.right)).", "Post-order combines child heights upward."],
        timeComplexity: "O(n)", spaceComplexity: "O(h)",
        pitfall: "Forgetting the null check causes a null-reference error at leaves.",
        quiz: { question: "What is maxDepth of a single root node with null children?", options: ["0", "1", "2"], correctIndex: 1, explanation: "1 + max(0, 0) = 1." }
      },
      challenge: {
        id: "c-22", label: "Tree Max Depth", difficulty: "Easy", fnName: "maxDepth",
        inputType: "tree",
        description: "Given the <code>root</code> of a binary tree, return its maximum depth (number of nodes along longest path to a leaf).",
        examples: ["Input: [3, 9, 20, null, null, 15, 7] → Output: 3"],
        constraints: ["TreeNode is provided in scope"],
        hint: "If root is null return 0; else return 1 + max(maxDepth(root.left), maxDepth(root.right)).",
        solutionExplain: "Post-order DFS evaluates each subtree once.",
        tests: [
          { args: [[3, 9, 20, null, null, 15, 7]], expected: 3, label: "Balanced 3" },
          { args: [[1, null, 2]], expected: 2, label: "Skewed" },
          { args: [[]], expected: 0, label: "Empty tree", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 23, wing: "Trees & Recursion Wing", topicKey: "trees",
      name: "Mirror Studio", topic: "Invert Binary Tree",
      tip: "Swap root.left and root.right, then recursively invert both subtrees!",
      logic: {
        id: "l-23", label: "Invert Tree", vizType: "binaryTree", title: "Tree Structural Mirroring",
        intuition: "Flipping a binary tree horizontally just swaps left and right pointers at every node.",
        bullets: ["If root == null return null.", "Swap root.left and root.right.", "Recurse on root.left and root.right, then return root."],
        timeComplexity: "O(n)", spaceComplexity: "O(h)",
        pitfall: "Save root.left in a temp variable before overwriting it during the swap!",
        quiz: { question: "Does inverting left and right work top-down (pre-order) AND bottom-up (post-order)?", options: ["Yes, both visit every node and swap its two children", "Only pre-order", "Neither"], correctIndex: 0, explanation: "Swapping before or after recursing produces the same mirrored tree." }
      },
      challenge: {
        id: "c-23", label: "Invert Binary Tree", difficulty: "Easy", fnName: "invertTree",
        inputType: "tree", outputType: "tree",
        description: "Given the <code>root</code> of a binary tree, invert (mirror) the tree and return its root.",
        examples: ["Input: [4, 2, 7, 1, 3, 6, 9] → Output: [4, 7, 2, 9, 6, 3, 1]"],
        constraints: ["TreeNode is provided in scope"],
        hint: "If null return null; swap root.left & root.right; recurse on both children and return root.",
        solutionExplain: "Recursive swap mirrors every subtree in O(n) time.",
        tests: [
          { args: [[4, 2, 7, 1, 3, 6, 9]], expected: [4, 7, 2, 9, 6, 3, 1], label: "Full tree" },
          { args: [[2, 1, 3]], expected: [2, 3, 1], label: "Three nodes" },
          { args: [[]], expected: [], label: "Empty", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 24, wing: "Trees & Recursion Wing", topicKey: "trees",
      name: "Path Sum Room", topic: "Root-to-Leaf DFS Target Sum",
      tip: "Subtract root.val from targetSum as you descend, and check remaining == 0 ONLY at leaf nodes!",
      logic: {
        id: "l-24", label: "Path Sum", vizType: "binaryTree", title: "Root-to-Leaf Path Sum",
        intuition: "Pass the remaining sum downward. A path is valid only when you reach a leaf (both children null) with remaining === root.val.",
        bullets: ["If root == null → return false.", "If !root.left && !root.right → return targetSum === root.val.", "Else return hasPathSum(left, rem) || hasPathSum(right, rem)."],
        timeComplexity: "O(n)", spaceComplexity: "O(h)",
        pitfall: "A node with ONE child is NOT a leaf! Don't stop early at internal nodes.",
        quiz: { question: "When is a node considered a leaf in a binary tree?", options: ["Both left and right are null", "At least one child is null", "root.val == 0"], correctIndex: 0, explanation: "A leaf has zero children." }
      },
      challenge: {
        id: "c-24", label: "Path Sum", difficulty: "Easy", fnName: "hasPathSum",
        inputType: "tree",
        description: "Given a binary tree <code>root</code> and integer <code>targetSum</code>, return <code>true</code> if there is a root-to-leaf path whose node values add up to <code>targetSum</code>.",
        examples: ["Input: root = [5,4,8,11,null,13,4,7,2], targetSum = 22 → Output: true (5+4+11+2)"],
        constraints: ["TreeNode is provided in scope"],
        hint: "Subtract root.val; when at a leaf (left == null && right == null), check if remaining == 0.",
        solutionExplain: "Top-down DFS checks remaining sum at every true leaf.",
        tests: [
          { args: [[5,4,8,11,null,13,4,7,2], 22], expected: true, label: "Valid leaf path" },
          { args: [[1,2,3], 5], expected: false, label: "No matching path" },
          { args: [[1,2], 1], expected: false, label: "Internal node not a leaf", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 25, wing: "Trees & Recursion Wing", topicKey: "trees",
      name: "Tree Aggregate Pod", topic: "Tree Max Value Aggregation",
      tip: "Combine root.val with the maximum returned from left and right subtrees!",
      logic: {
        id: "l-25", label: "Tree Max", vizType: "binaryTree", title: "Aggregating Values Across a Tree",
        intuition: "Just like maxDepth, any associative aggregate (sum, min, max) combines root.val with left and right subtree results.",
        bullets: ["If root == null return -Infinity / INT_MIN.", "Compute leftMax = treeMax(root.left), rightMax = treeMax(root.right).", "Return max(root.val, leftMax, rightMax)."],
        timeComplexity: "O(n)", spaceComplexity: "O(h)",
        pitfall: "Return INT_MIN (not 0) for null children so negative node values work accurately.",
        quiz: { question: "Why return INT_MIN (not 0) for null children when computing treeMax?", options: ["Tree nodes might all hold negative values", "0 causes stack overflow", "Trees cannot store 0"], correctIndex: 0, explanation: "INT_MIN acts as the identity element for max()." }
      },
      challenge: {
        id: "c-25", label: "Tree Max Value", difficulty: "Easy", fnName: "treeMax",
        inputType: "tree",
        description: "Given a non-empty binary tree <code>root</code>, return the maximum value among all nodes in the tree.",
        examples: ["Input: [3, 9, 20, null, null, 15, 7] → Output: 20"],
        constraints: ["TreeNode is provided in scope", "1 <= nodes <= 10^4"],
        hint: "Return INT_MIN for null; otherwise max(root.val, max(treeMax(left), treeMax(right))).",
        solutionExplain: "Divide-and-conquer DFS finds the global tree maximum in O(n).",
        tests: [
          { args: [[3, 9, 20, null, null, 15, 7]], expected: 20, label: "Positive tree" },
          { args: [[-10, -3, -20]], expected: -3, label: "All negative nodes" },
          { args: [[42]], expected: 42, label: "Single root", hidden: true }
        ]
      }
    },

    // ---- WING 6: GREEDY, INTERVALS & GRAPHS (Floors 26-30) ----
    {
      dsaFloor: 26, wing: "Graphs & Greedy Wing", topicKey: "graphs",
      name: "Trading Desk", topic: "One-Pass Greedy Min-So-Far",
      tip: "Track the cheapest buy price seen so far, and check today's profit = price - minPrice!",
      logic: {
        id: "l-26", label: "Stock Profit", vizType: "greedyStock", title: "Greedy Running Minimum",
        intuition: "To maximize prices[j] - prices[i] with i < j, remember only the lowest price before day j.",
        bullets: ["minPrice = prices[0], best = 0.", "For each price: best = max(best, price - minPrice); minPrice = min(minPrice, price).", "Runs in O(n) time and O(1) space."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "If prices only fall, profit must be 0 (not negative).",
        quiz: { question: "Why can't you simply take globalMax - globalMin?", options: ["globalMin might occur AFTER globalMax in time", "Arrays aren't numbers", "Takes O(n²)"], correctIndex: 0, explanation: "You must buy before you sell." }
      },
      challenge: {
        id: "c-26", label: "Buy & Sell Stock", difficulty: "Easy", fnName: "maxProfit",
        description: "Given <code>prices[i]</code> on day <code>i</code>, return the maximum profit from one buy and one later sell (or <code>0</code> if no profit possible).",
        examples: ["Input: [7, 1, 5, 3, 6, 4] → Output: 5 (buy 1, sell 6)"],
        constraints: ["1 <= prices.length <= 10^4", "O(n) time, O(1) space"],
        hint: "Track minPrice so far and update best = max(best, price - minPrice).",
        solutionExplain: "Single greedy scan tracks best buy day before each sell day.",
        tests: [
          { args: [[7, 1, 5, 3, 6, 4]], expected: 5, label: "Buy low sell high" },
          { args: [[7, 6, 4, 3, 1]], expected: 0, label: "Falling prices" },
          { args: [[2, 4, 1]], expected: 2, label: "Early profit", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 27, wing: "Graphs & Greedy Wing", topicKey: "graphs",
      name: "Jump Pad Studio", topic: "Greedy Reachability Envelope",
      tip: "Track the farthest index reachable so far; if i > farthest, you're stranded!",
      logic: {
        id: "l-27", label: "Jump Game", vizType: "greedyStock", title: "Greedy Farthest Reach",
        intuition: "You don't need to simulate every jump path—just track the maximum index reachable from indices 0..i.",
        bullets: ["Initialize farthest = 0.", "At index i: if i > farthest return false.", "Update farthest = max(farthest, i + nums[i])."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Always check i > farthest BEFORE updating farthest with i + nums[i]!",
        quiz: { question: "When do you know the last index is unreachable?", options: ["When loop reaches an index i > farthest", "When nums[0] == 1", "When array length is odd"], correctIndex: 0, explanation: "You cannot step onto index i if no prior jump reaches it." }
      },
      challenge: {
        id: "c-27", label: "Jump Game", difficulty: "Medium", fnName: "canJump",
        description: "Given <code>nums</code> where <code>nums[i]</code> is max jump length from index <code>i</code>, return <code>true</code> if you can reach the last index starting from index <code>0</code>.",
        examples: ["Input: [2, 3, 1, 1, 4] → Output: true", "Input: [3, 2, 1, 0, 4] → Output: false"],
        constraints: ["1 <= nums.length <= 10^4", "O(n) time, O(1) space"],
        hint: "Maintain farthest = 0; if i > farthest return false, else update farthest = max(farthest, i + nums[i]).",
        solutionExplain: "Greedy reachability checks feasibility in a single linear pass.",
        tests: [
          { args: [[2, 3, 1, 1, 4]], expected: true, label: "Reachable" },
          { args: [[3, 2, 1, 0, 4]], expected: false, label: "Stuck at zero" },
          { args: [[0]], expected: true, label: "Already at end", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 28, wing: "Graphs & Greedy Wing", topicKey: "dp",
      name: "Calendar Merge Room", topic: "Sorting & Merging Intervals",
      tip: "Sort intervals by start time first so overlapping intervals always sit side-by-side!",
      logic: {
        id: "l-28", label: "Merge Intervals", vizType: "intervals", title: "Interval Sorting & Greedy Merging",
        intuition: "Once sorted by start, two adjacent intervals overlap iff nextStart <= prevEnd.",
        bullets: ["Sort by start ascending.", "Push first interval to res.", "If curr[0] <= last[1], update last[1] = max(last[1], curr[1]); else append curr."],
        timeComplexity: "O(n log n)", spaceComplexity: "O(n)",
        pitfall: "Use max(last[1], curr[1]) when merging nested intervals like [1, 10] and [2, 5].",
        quiz: { question: "What is the merged result of [1, 10] and [2, 5]?", options: ["[1, 5]", "[1, 10]", "[2, 10]"], correctIndex: 1, explanation: "Math.max(10, 5) preserves the outer boundary 10." }
      },
      challenge: {
        id: "c-28", label: "Merge Intervals", difficulty: "Medium", fnName: "mergeIntervals",
        description: "Given an array of intervals <code>[start, end]</code>, merge all overlapping intervals and return the non-overlapping result.",
        examples: ["Input: [[1,3],[2,6],[8,10],[15,18]] → Output: [[1,6],[8,10],[15,18]]"],
        constraints: ["1 <= intervals.length <= 10^4"],
        hint: "Sort by start time, then extend last[1] whenever curr[0] <= last[1].",
        solutionExplain: "Sorting reduces overlap detection to comparing only the previous merged interval.",
        tests: [
          { args: [[[1,3],[2,6],[8,10],[15,18]]], expected: [[1,6],[8,10],[15,18]], label: "Overlap" },
          { args: [[[1,4],[4,5]]], expected: [[1,5]], label: "Touching" },
          { args: [[[6,8],[1,9],[2,4]]], expected: [[1,9]], label: "Nested", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 29, wing: "Graphs & Greedy Wing", topicKey: "graphs",
      name: "Archipelago Ops", topic: "2D Grid Flood Fill (DFS)",
      tip: "Every time you step onto an unvisited '1', count +1 island and sink all connected '1's!",
      logic: {
        id: "l-29", label: "Grid Flood Fill", vizType: "gridDfs", title: "2D Grid Flood Fill",
        intuition: "A 2D grid is an implicit graph with 4-directional edges. Sinking visited land prevents recounting the same island.",
        bullets: ["Scan every cell (r, c).", "When grid[r][c] == '1': islands++, call sink(r, c).", "sink bounds-checks and recurses up, down, left, right."],
        timeComplexity: "O(R * C)", spaceComplexity: "O(R * C)",
        pitfall: "Check bounds r < 0 || c < 0 || r >= rows || c >= cols BEFORE indexing grid[r][c].",
        quiz: { question: "Do diagonal '1' cells connect into the same island?", options: ["Yes", "No, only horizontal and vertical neighbors", "Only on square grids"], correctIndex: 1, explanation: "Standard grid connectivity uses 4 orthogonal directions." }
      },
      challenge: {
        id: "c-29", label: "Number of Islands", difficulty: "Medium", fnName: "numIslands",
        description: "Given a 2D grid of <code>'1'</code>s (land) and <code>'0'</code>s (water), return the total number of islands (connected horizontally/vertically).",
        examples: ["Input: [['1','1','0'],['1','1','0'],['0','0','1']] → Output: 2"],
        constraints: ["1 <= m, n <= 300"],
        hint: "Increment islands when seeing '1', then flood-fill connected '1's to '0'.",
        solutionExplain: "Each cell is sunk at most once, keeping total time O(R * C).",
        tests: [
          { args: [[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]], expected: 1, label: "One island" },
          { args: [[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]], expected: 3, label: "Three islands" },
          { args: [[["1","0","1"],["0","1","0"]]], expected: 3, label: "Diagonals separate", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 30, wing: "Graphs & Greedy Wing", topicKey: "graphs",
      name: "Network Routing Ops", topic: "Graph BFS Shortest Path",
      tip: "BFS explores distance 0, then 1, then 2—so the first visit to dst is guaranteed shortest!",
      logic: {
        id: "l-30", label: "Graph BFS", vizType: "graphBfs", title: "BFS Shortest Unweighted Path",
        intuition: "A FIFO queue processes nodes in concentric rings of edge distance from src.",
        bullets: ["Build undirected adjacency list from edges.", "Push [src, 0] and mark src visited immediately.", "On dequeue, return dist if node == dst; otherwise enqueue unvisited neighbors at dist + 1."],
        timeComplexity: "O(V + E)", spaceComplexity: "O(V + E)",
        pitfall: "Mark neighbors visited WHEN ENQUEUING to avoid duplicate queue entries.",
        quiz: { question: "Why can't DFS guarantee the shortest unweighted path on first discovery?", options: ["DFS dives deep along arbitrary paths before checking shorter neighbors", "DFS doesn't use edges", "DFS runs in O(1)"], correctIndex: 0, explanation: "Only level-order FIFO exploration guarantees minimum edge count." }
      },
      challenge: {
        id: "c-30", label: "Shortest Path", difficulty: "Medium", fnName: "shortestPath",
        description: "Given <code>n</code> nodes (<code>0..n-1</code>) and undirected <code>edges</code>, return the minimum edge count from <code>src</code> to <code>dst</code>, or <code>-1</code> if unreachable.",
        examples: ["Input: n=5, edges=[[0,1],[0,2],[1,3],[2,3],[3,4]], src=0, dst=4 → Output: 3"],
        constraints: ["1 <= n <= 1000", "Target O(V + E) BFS"],
        hint: "Handle src == dst -> 0. Build adjacency list, then BFS with a visited tracker.",
        solutionExplain: "Level-by-level BFS finds the shortest unweighted path on first arrival.",
        tests: [
          { args: [5, [[0,1],[0,2],[1,3],[2,3],[3,4]], 0, 4], expected: 3, label: "Diamond" },
          { args: [3, [[0,1]], 0, 2], expected: -1, label: "Disconnected" },
          { args: [4, [[0,1]], 2, 2], expected: 0, label: "Same node", hidden: true }
        ]
      }
    },

    // ---- WING 7: DYNAMIC PROGRAMMING & EXECUTIVE CAPSTONE (Floors 31-35) ----
    {
      dsaFloor: 31, wing: "Optimization Penthouse", topicKey: "dp",
      name: "Staircase DP Lab", topic: "1D DP — Climbing Stairs",
      tip: "Ways to reach step i = ways(i - 1) + ways(i - 2)!",
      logic: {
        id: "l-31", label: "Climb Stairs", vizType: "dpTable", title: "1D Dynamic Programming Foundations",
        intuition: "You can arrive at step i either by a 1-step from i-1 or a 2-step from i-2, so dp[i] = dp[i-1] + dp[i-2].",
        bullets: ["Base cases: 1 way for n=1, 2 ways for n=2.", "Loop from 3 to n updating curr = prev1 + prev2.", "O(n) time, O(1) space."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Check n <= 2 cleanly before starting the loop.",
        quiz: { question: "How many distinct ways can you climb 4 stairs taking 1 or 2 steps?", options: ["3", "5", "4"], correctIndex: 1, explanation: "dp[1]=1, dp[2]=2, dp[3]=3, dp[4]=5." }
      },
      challenge: {
        id: "c-31", label: "Climbing Stairs", difficulty: "Easy", fnName: "climbStairs",
        description: "You are climbing a staircase of <code>n</code> steps. Each time you can climb 1 or 2 steps. Return how many distinct ways you can reach the top.",
        examples: ["Input: n = 3 → Output: 3 (1+1+1, 1+2, 2+1)"],
        constraints: ["1 <= n <= 45", "O(n) time, O(1) space"],
        hint: "If n <= 2 return n; roll prev2 = 1, prev1 = 2 up to n.",
        solutionExplain: "Fibonacci recurrence counts all valid 1/2-step paths in O(n).",
        tests: [
          { args: [2], expected: 2, label: "n = 2" },
          { args: [3], expected: 3, label: "n = 3" },
          { args: [5], expected: 8, label: "n = 5", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 32, wing: "Optimization Penthouse", topicKey: "dp",
      name: "Cost Optimizer Studio", topic: "Min Cost Climbing Stairs",
      tip: "To reach step i cheaply, pick min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2])!",
      logic: {
        id: "l-32", label: "Min Cost Stairs", vizType: "dpTable", title: "Choice-Based 1D DP",
        intuition: "You can start at index 0 or 1 for free, and pay cost[k] when stepping off index k. Track minimum cost to reach step i.",
        bullets: ["prev2 = 0 (cost to reach step 0), prev1 = 0 (cost to reach step 1).", "For i = 2..n: curr = min(prev1 + cost[i-1], prev2 + cost[i-2]).", "Return prev1."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "The top of the stairs is index cost.length (one past the last element)!",
        quiz: { question: "Which two indices can you start from with 0 initial cost?", options: ["Index 0 or Index 1", "Only Index 0", "Index n-1"], correctIndex: 0, explanation: "The problem lets you start at step 0 or step 1." }
      },
      challenge: {
        id: "c-32", label: "Min Cost Stairs", difficulty: "Easy", fnName: "minCostClimbingStairs",
        description: "Given <code>cost[i]</code> to step off stair <code>i</code> (climbing 1 or 2 steps), and free start at index 0 or 1, return the minimum cost to reach the top (past the last index).",
        examples: ["Input: cost = [10, 15, 20] → Output: 15 (start at 1, climb 2)"],
        constraints: ["2 <= cost.length <= 1000", "Target O(n) time"],
        hint: "Start prev2 = 0, prev1 = 0 and loop i from 2 to cost.length.",
        solutionExplain: "Bottom-up DP tracks optimal cost to arrive at each step.",
        tests: [
          { args: [[10, 15, 20]], expected: 15, label: "Three steps" },
          { args: [[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]], expected: 6, label: "Skip 100s", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 33, wing: "Optimization Penthouse", topicKey: "dp",
      name: "Adjacency Strategy Room", topic: "House Robber 1D DP",
      tip: "At each house: skip it (prev1) OR take it plus the best from two doors back (prev2 + num)!",
      logic: {
        id: "l-33", label: "House Robber", vizType: "dpTable", title: "Take-or-Skip Non-Adjacent DP",
        intuition: "Adjacent items can't both be chosen, so taking index i pairs with best answer at i - 2.",
        bullets: ["prev2 = 0, prev1 = 0.", "curr = max(prev1, prev2 + num).", "Shift prev2 = prev1, prev1 = curr."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Don't greedily pick only odd or even indices—sometimes skipping two houses (like [2,1,1,2]) wins!",
        quiz: { question: "For [2, 1, 1, 2], what is the optimal total?", options: ["3", "4 (2 + 2)", "2"], correctIndex: 1, explanation: "Skipping both middle 1s yields 2 + 2 = 4." }
      },
      challenge: {
        id: "c-33", label: "House Robber", difficulty: "Medium", fnName: "rob",
        description: "Given integer array <code>nums</code> of house values, return the maximum total you can collect without taking from two adjacent houses.",
        examples: ["Input: [2, 7, 9, 3, 1] → Output: 12 (2 + 9 + 1)"],
        constraints: ["1 <= nums.length <= 100", "O(n) time, O(1) space"],
        hint: "Maintain prev2 and prev1; at each num compute max(prev1, prev2 + num).",
        solutionExplain: "Rolling two DP states solves House Robber in O(1) space.",
        tests: [
          { args: [[2, 7, 9, 3, 1]], expected: 12, label: "Classic" },
          { args: [[2, 1, 1, 2]], expected: 4, label: "Skip two" },
          { args: [[5]], expected: 5, label: "Single", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 34, wing: "Optimization Penthouse", topicKey: "dp",
      name: "Kadane Lab", topic: "Maximum Subarray (Kadane's DP)",
      tip: "If the previous subarray sum is negative, drop it and start fresh at nums[i]!",
      logic: {
        id: "l-34", label: "Kadane's DP", vizType: "kadane", title: "Kadane's Maximum Subarray",
        intuition: "The best subarray ending at index i is either nums[i] alone, or curr + nums[i].",
        bullets: ["curr = nums[0], best = nums[0].", "For i = 1..n-1: curr = max(nums[i], curr + nums[i]); best = max(best, curr).", "O(n) time, O(1) space."],
        timeComplexity: "O(n)", spaceComplexity: "O(1)",
        pitfall: "Initialize both curr and best to nums[0] (not 0) so all-negative arrays work.",
        quiz: { question: "When does Kadane's algorithm discard the running subarray and start fresh at nums[i]?", options: ["When curr + nums[i] < nums[i] (i.e. curr < 0)", "When nums[i] is even", "Every 3 steps"], correctIndex: 0, explanation: "A negative prefix can only hurt future sums." }
      },
      challenge: {
        id: "c-34", label: "Maximum Subarray", difficulty: "Medium", fnName: "maxSubArray",
        description: "Given an integer array <code>nums</code>, find the contiguous subarray with the largest sum and return its sum.",
        examples: ["Input: [-2,1,-3,4,-1,2,1,-5,4] → Output: 6 ([4,-1,2,1])"],
        constraints: ["1 <= nums.length <= 10^4", "O(n) time, O(1) space"],
        hint: "Start curr = best = nums[0]; update curr = max(nums[i], curr + nums[i]) and best = max(best, curr).",
        solutionExplain: "Kadane's DP decides at every index whether to extend or restart.",
        tests: [
          { args: [[-2,1,-3,4,-1,2,1,-5,4]], expected: 6, label: "Mixed signs" },
          { args: [[-5, -2, -9]], expected: -2, label: "All negatives" },
          { args: [[5, 4, -1, 7, 8]], expected: 23, label: "Mostly positive", hidden: true }
        ]
      }
    },
    {
      dsaFloor: 35, wing: "Optimization Penthouse", topicKey: "dp",
      name: "Penthouse Capstone", topic: "Unbounded DP — Coin Change",
      tip: "Tabulate dp[0..amount] upward; for each amount a, try every coin <= a!",
      logic: {
        id: "l-35", label: "Coin Change", vizType: "dpTable", title: "Unbounded Knapsack DP",
        intuition: "Greedy coin selection fails for coins like [1, 3, 4] and amount 6. Bottom-up DP finds the true minimum across all previous sub-amounts.",
        bullets: ["dp = array(amount + 1) filled with amount + 1; dp[0] = 0.", "For a = 1..amount, for coin in coins: if a >= coin, dp[a] = min(dp[a], 1 + dp[a - coin]).", "Return -1 if dp[amount] > amount."],
        timeComplexity: "O(amount * coins)", spaceComplexity: "O(amount)",
        pitfall: "Use amount + 1 as sentinel infinity in integer arrays so 1 + sentinel never overflows 32-bit int.",
        quiz: { question: "For coins = [1, 3, 4] and amount = 6, why does DP beat greedy?", options: ["DP discovers 3 + 3 (2 coins) instead of greedy 4 + 1 + 1 (3 coins)", "DP sorts coins", "Greedy returns 0"], correctIndex: 0, explanation: "Tabulation checks every coin transition." }
      },
      challenge: {
        id: "c-35", label: "Coin Change", difficulty: "Medium", fnName: "coinChange",
        description: "Given coin denominations <code>coins</code> and target <code>amount</code>, return the fewest coins needed to make <code>amount</code>, or <code>-1</code> if impossible.",
        examples: ["Input: coins = [1, 3, 4], amount = 6 → Output: 2 (3 + 3)"],
        constraints: ["0 <= amount <= 10^4", "Target O(amount * coins) DP"],
        hint: "Initialize dp[0] = 0 and others to amount + 1; fill dp[a] = min(dp[a], 1 + dp[a - c]).",
        solutionExplain: "Bottom-up DP guarantees global optimality across arbitrary coin sets.",
        tests: [
          { args: [[1, 3, 4], 6], expected: 2, label: "Non-greedy 3+3" },
          { args: [[1, 2, 5], 11], expected: 3, label: "Standard" },
          { args: [[2], 3], expected: -1, label: "Impossible" },
          { args: [[1], 0], expected: 0, label: "Zero amount", hidden: true }
        ]
      }
    }
  ];

  // Assemble all 42 playable levels: 35 DSA Floors + 7 Crimson Rapid Revision Promotion Chambers!
  const FLOORS = [];
  let levelId = 1;
  for (let i = 0; i < LESSONS.length; i++) {
    const lesson = LESSONS[i];
    const layout = OFFICE_LAYOUTS[i % OFFICE_LAYOUTS.length];
    const theme = WING_THEMES[Math.floor(i / 5) % WING_THEMES.length];

    FLOORS.push({
      id: levelId,
      dsaFloor: lesson.dsaFloor,
      badge: `FLOOR ${lesson.dsaFloor} / 35`,
      wing: lesson.wing,
      topicKey: lesson.topicKey,
      name: lesson.name,
      topic: lesson.topic,
      theme,
      spawn: { ...layout.spawn },
      npcs: [{ ...layout.npc, tip: lesson.tip }],
      walls: layout.walls.map((w) => ({ ...w })),
      decor: layout.decor.map((d) => ({ ...d })),
      carpetZones: layout.carpets.map((c) => ({ ...c })),
      stations: [
        { ...lesson.logic, kind: "logic", ...layout.logicPos },
        { ...lesson.challenge, kind: "challenge", ...layout.challengePos },
        { id: `elev-${levelId}`, kind: "elevator", label: "Elevator", ...layout.elevPos }
      ]
    });
    levelId++;

    // Insert Crimson Rapid Revision Promotion Chamber after every 5 DSA floors!
    if ((i + 1) % 5 === 0) {
      const examNum = (i + 1) / 5;
      const startFloor = lesson.dsaFloor - 4;
      const endFloor = lesson.dsaFloor;
      const isFinal = endFloor === 35;
      FLOORS.push({
        id: levelId,
        isPromotion: true,
        examNum,
        reviewRange: [startFloor, endFloor],
        badge: isFinal ? "FINAL PROMOTION EXAM" : `PROMOTION EXAM ${examNum}`,
        wing: "Crimson Executive Assessment",
        name: isFinal ? "Grand Penthouse Promotion Hall" : `Crimson Assessment Hall ${examNum}`,
        topic: `Rapid Revision Test (Floors ${startFloor}–${endFloor})`,
        theme: {
          floorBg: "#4c0519",
          tileLine: "rgba(253, 164, 175, 0.12)",
          carpet: "rgba(225, 29, 72, 0.28)",
          carpetBorder: "rgba(251, 191, 36, 0.85)",
          accent: "#fbbf24"
        },
        spawn: { x: 110, y: 475 },
        npcs: [
          {
            x: 245,
            y: 280,
            name: "Board Proctor",
            color: "#e11d48",
            tip: `You cleared Floors ${startFloor}–${endFloor}! Step onto the Golden Promotion Podium and score 4/5 on the Rapid Revision sprint to earn your promotion!`
          }
        ],
        walls: [
          { x: 180, y: 120, w: 10, h: 140, style: "glass", label: "PROMOTION BOARD" },
          { x: 180, y: 120, w: 140, h: 10, style: "glass" },
          { x: 640, y: 120, w: 140, h: 10, style: "glass" },
          { x: 770, y: 120, w: 10, h: 140, style: "glass", label: "REVIEW WING" }
        ],
        decor: [
          { type: "table", x: 56, y: 140, w: 92, h: 52 },
          { type: "bookshelf", x: 56, y: 66, w: 86, h: 24 },
          { type: "sofa", x: 56, y: 315, w: 94, h: 42 },
          { type: "table", x: 804, y: 295, w: 100, h: 54 },
          { type: "plant", x: 730, y: 54, w: 36, h: 42 },
          { type: "plant", x: 874, y: 492, w: 38, h: 44 }
        ],
        carpetZones: [{ x: 300, y: 170, w: 360, h: 230, label: `RAPID REVISION EXAM ${examNum}` }],
        stations: [
          { id: `promo-exam-${examNum}`, kind: "promotion", label: `Promotion Exam ${examNum}`, x: 385, y: 255, w: 190, h: 70 },
          { id: `promo-elev-${examNum}`, kind: "elevator", label: isFinal ? "Graduation Gate" : "Next Wing Lift", x: 825, y: 48, w: 78, h: 68 }
        ]
      });
      levelId++;
    }
  }

  const TOPICS = [
    { id: "arrays", label: "Arrays, Prefix & Sliding Window" },
    { id: "hashing", label: "Hashing, Sets & Frequency" },
    { id: "linear", label: "Stacks & Linked Lists" },
    { id: "trees", label: "Binary Search & Trees" },
    { id: "graphs", label: "Greedy & Graphs (BFS/DFS)" },
    { id: "dp", label: "Dynamic Programming & Intervals" }
  ];

  const REVISION_QUESTIONS = [
    { topic: "arrays", floor: 1, question: "Why start max-scan with best = nums[0] instead of 0?", options: ["Arrays may contain all negative values", "0 causes syntax errors", "Arrays always start at 1"], correctIndex: 0, explanation: "If all values are negative, 0 would exceed every element." },
    { topic: "arrays", floor: 2, question: "How does a prefix sum array help answer subarray sum queries?", options: ["prefix[r] - prefix[l-1] gives any range sum in O(1)", "It sorts the array", "It halves array size"], correctIndex: 0, explanation: "Cumulative totals eliminate repeated inner loops." },
    { topic: "arrays", floor: 3, question: "What is the extra space complexity of in-place two-pointer array reversal?", options: ["O(n)", "O(1)", "O(log n)"], correctIndex: 1, explanation: "Only two index pointers and one swap temp are needed." },
    { topic: "arrays", floor: 4, question: "In sorted Two Sum, if nums[left] + nums[right] > target, which pointer moves?", options: ["right--", "left++", "Both"], correctIndex: 0, explanation: "Moving right leftwards decreases the sum." },
    { topic: "arrays", floor: 5, question: "In fixed sliding window of size k, each step updates windowSum in:", options: ["O(k)", "O(1)", "O(n)"], correctIndex: 1, explanation: "Add one incoming item and subtract one outgoing item." },

    { topic: "hashing", floor: 6, question: "Checking palindrome symmetry with left/right indices takes what extra space?", options: ["O(1)", "O(n)", "O(log n)"], correctIndex: 0, explanation: "Comparing characters directly needs no string copy." },
    { topic: "hashing", floor: 7, question: "Which data structure checks duplicate membership in O(1) average time?", options: ["Hash Set", "Linked List", "Queue"], correctIndex: 0, explanation: "Sets hash elements for constant-time average lookup." },
    { topic: "hashing", floor: 8, question: "Why check seen.has(target - nums[i]) BEFORE inserting nums[i]?", options: ["Prevents pairing index i with itself", "Faster sorting", "Avoids negative numbers"], correctIndex: 0, explanation: "Guarantees matched partner is strictly from an earlier index." },
    { topic: "hashing", floor: 9, question: "Two strings are anagrams if and only if:", options: ["Every character has the exact same frequency in both", "They start with the same letter", "Both are palindromes"], correctIndex: 0, explanation: "Anagrams have identical character multisets." },
    { topic: "hashing", floor: 10, question: "To find the first unique character index, why scan the string again in Pass 2?", options: ["To guarantee the earliest index in original string order", "Maps are unsorted only", "Pass 1 deletes characters"], correctIndex: 0, explanation: "Scanning i = 0..n-1 finds the first character with freq == 1." },

    { topic: "linear", floor: 11, question: "In Move Zeroes, what does the slow write pointer track?", options: ["Next slot for a non-zero element", "Last index of array", "Count of swaps"], correctIndex: 0, explanation: "Everything before write holds non-zero values in order." },
    { topic: "linear", floor: 12, question: "In sorted Remove Duplicates, why compare nums[i] to nums[write - 1]?", options: ["Equal elements are adjacent in sorted arrays", "Arrays are reversed", "write starts at n"], correctIndex: 0, explanation: "Sorted order places duplicates next to each other." },
    { topic: "linear", floor: 13, question: "In Valid Brackets, what catches unclosed '((' at the end?", options: ["Checking stack is empty after the loop", "Checking string length > 2", "Using a Queue"], correctIndex: 0, explanation: "Unclosed opening brackets stay on the stack." },
    { topic: "linear", floor: 14, question: "Why does a Stack fit undo/'C' operations cleanly?", options: ["LIFO removes the most recent entry in O(1)", "FIFO removes oldest entry", "Binary search finds it"], correctIndex: 0, explanation: "Last-In, First-Out models undo history directly." },
    { topic: "linear", floor: 15, question: "In Daily Temperatures, what do we push onto the monotonic stack?", options: ["Day indices (to compute i - prevIdx)", "Only temperatures", "Differences"], correctIndex: 0, explanation: "Storing indices gives both temperatures[idx] and day gap." },

    { topic: "linear", floor: 16, question: "How do you safely traverse to the end of a singly linked list?", options: ["while (curr != null) curr = curr.next;", "curr[i++]", "curr.prev"], correctIndex: 0, explanation: "Follow .next pointers until null." },
    { topic: "linear", floor: 17, question: "In iterative reverseList, which pointer holds the new head when curr becomes null?", options: ["prev", "curr", "nextTemp"], correctIndex: 0, explanation: "prev points to the former tail (new head)." },
    { topic: "trees", floor: 18, question: "What is the time complexity of Binary Search on n sorted elements?", options: ["O(log n)", "O(n)", "O(1)"], correctIndex: 0, explanation: "Each comparison halves the remaining search interval." },
    { topic: "trees", floor: 19, question: "When closed-interval Binary Search ends without finding target, what is lo?", options: ["Sorted insertion index", "-1", "n - 1"], correctIndex: 0, explanation: "lo stops at the first index >= target." },
    { topic: "trees", floor: 20, question: "In Find Peak Element, if nums[mid] < nums[mid + 1], which side guarantees a peak?", options: ["Right half (lo = mid + 1)", "Left half", "Neither"], correctIndex: 0, explanation: "Stepping uphill must eventually reach a peak." },

    { topic: "trees", floor: 21, question: "Why does iterative Tribonacci outperform naive 3-branch recursion?", options: ["Computes each state once in O(n) instead of O(3^n)", "Uses floating point", "Skips base cases"], correctIndex: 0, explanation: "Avoids exponential redundant subproblem calls." },
    { topic: "trees", floor: 22, question: "What is the base case for recursive maxDepth(root)?", options: ["root == null returns 0", "root == null returns 1", "root.left == null returns 0"], correctIndex: 0, explanation: "An empty subtree has depth 0." },
    { topic: "trees", floor: 23, question: "Inverting a binary tree swaps:", options: ["Every node's left and right child pointers", "Root and leaf values only", "Even levels only"], correctIndex: 0, explanation: "Swapping children at every node mirrors the entire tree." },
    { topic: "trees", floor: 24, question: "In Path Sum, when should remaining == 0 return true?", options: ["Only at a true leaf (left == null && right == null)", "At any node", "At root only"], correctIndex: 0, explanation: "Paths must end at a leaf with no children." },
    { topic: "trees", floor: 25, question: "Why use INT_MIN (not 0) for null nodes in treeMax?", options: ["Tree values may all be negative", "0 causes recursion loops", "INT_MIN is faster"], correctIndex: 0, explanation: "INT_MIN is the safe identity for maximum." },

    { topic: "graphs", floor: 26, question: "In Best Time to Buy & Sell Stock, what do we track as we scan prices?", options: ["minPrice so far and maxProfit", "maxPrice only", "Average price"], correctIndex: 0, explanation: "Best sell today uses the lowest earlier buy price." },
    { topic: "graphs", floor: 27, question: "In Jump Game, what proves an index i is unreachable?", options: ["i > farthest reachable index so far", "nums[i] == 1", "i is odd"], correctIndex: 0, explanation: "No earlier jump could land on or past i." },
    { topic: "dp", floor: 28, question: "How do you merge overlapping intervals [1, 10] and [2, 5]?", options: ["[1, max(10, 5)] = [1, 10]", "[1, 5]", "[2, 10]"], correctIndex: 0, explanation: "Taking max preserves enclosing intervals." },
    { topic: "graphs", floor: 29, question: "In Number of Islands, why sink visited '1' cells to '0'?", options: ["Avoid recounting cells in the same island", "Shrink grid size", "Connect diagonals"], correctIndex: 0, explanation: "Each connected land component is counted once." },
    { topic: "graphs", floor: 30, question: "Why does BFS find shortest unweighted paths?", options: ["FIFO queue explores in increasing edge-distance rings", "Uses recursion stack", "Sorts edges"], correctIndex: 0, explanation: "First discovery in BFS has minimum edge count." },

    { topic: "dp", floor: 31, question: "What is the DP transition for Climbing Stairs?", options: ["dp[i] = dp[i-1] + dp[i-2]", "dp[i] = dp[i-1] * 2", "dp[i] = i"], correctIndex: 0, explanation: "You arrive from 1 step below or 2 steps below." },
    { topic: "dp", floor: 32, question: "In Min Cost Climbing Stairs, where is the 'top'?", options: ["Index cost.length (one past the last step)", "Index 0", "Index cost.length - 1"], correctIndex: 0, explanation: "You must step past the final stair." },
    { topic: "dp", floor: 33, question: "In House Robber, what does prev2 + num represent?", options: ["Robbing current house plus best non-adjacent total", "Skipping current house", "Average loot"], correctIndex: 0, explanation: "Adjacent houses cannot both be robbed." },
    { topic: "dp", floor: 34, question: "In Kadane's algorithm, when do we restart the subarray at nums[i]?", options: ["When curr + nums[i] < nums[i] (running sum is negative)", "When nums[i] == 0", "Every 2 indices"], correctIndex: 0, explanation: "A negative prefix reduces any future sum." },
    { topic: "dp", floor: 35, question: "For coins=[1,3,4], amount=6, why does DP beat greedy?", options: ["DP finds 3+3 (2 coins) vs greedy 4+1+1 (3 coins)", "Greedy returns -1", "DP sorts amount"], correctIndex: 0, explanation: "Coin Change requires evaluating all subproblem transitions." }
  ];

  const RANKS = [
    { minXp: 0, title: "Junior Intern" },
    { minXp: 500, title: "Software Engineer I" },
    { minXp: 1200, title: "Systems Engineer II" },
    { minXp: 2200, title: "Senior Algorithmist" },
    { minXp: 3500, title: "Staff Architect" },
    { minXp: 4800, title: "Principal DSA Architect" }
  ];

  root.curriculum = {
    BUILDINGS,
    WORLD,
    LESSONS,
    FLOORS,
    TOPICS,
    REVISION_QUESTIONS,
    RANKS
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = root.curriculum;
  }
})(typeof window !== "undefined" ? window : globalThis);
