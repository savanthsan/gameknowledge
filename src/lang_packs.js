(function (global) {
  "use strict";

  const root = (global.AlgoTower = global.AlgoTower || {});

  const CHALLENGE_CODE_BY_LANG = {
    "c-01": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int findMax(int[] nums) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int findMax(int[] nums) {\n    int best = nums[0];\n    for (int i = 1; i < nums.length; i++) {\n      if (nums[i] > best) best = nums[i];\n    }\n    return best;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def findMax(nums):\n    pass`,
        solutionCode: `def findMax(nums):\n    best = nums[0]\n    for x in nums:\n        if x > best:\n            best = x\n    return best`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int findMax(int* nums, int numsSize) {\n  return 0;\n}`,
        solutionCode: `int findMax(int* nums, int numsSize) {\n  int best = nums[0];\n  for (int i = 1; i < numsSize; i++) {\n    if (nums[i] > best) best = nums[i];\n  }\n  return best;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int findMax(vector<int>& nums) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int findMax(vector<int>& nums) {\n    int best = nums[0];\n    for (int x : nums) {\n      if (x > best) best = x;\n    }\n    return best;\n  }\n};`
      }
    },

    "c-02": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int[] runningSum(int[] nums) {\n    return new int[]{};\n  }\n}`,
        solutionCode: `class Solution {\n  public int[] runningSum(int[] nums) {\n    int[] res = new int[nums.length];\n    int sum = 0;\n    for (int i = 0; i < nums.length; i++) {\n      sum += nums[i];\n      res[i] = sum;\n    }\n    return res;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def runningSum(nums):\n    pass`,
        solutionCode: `def runningSum(nums):\n    res = []\n    total = 0\n    for x in nums:\n        total += x\n        res.append(total)\n    return res`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int* runningSum(int* nums, int numsSize, int* returnSize) {\n  *returnSize = 0;\n  return nums;\n}`,
        solutionCode: `int* runningSum(int* nums, int numsSize, int* returnSize) {\n  int* res = (int*)malloc(numsSize * sizeof(int));\n  int sum = 0;\n  for (int i = 0; i < numsSize; i++) {\n    sum += nums[i];\n    res[i] = sum;\n  }\n  *returnSize = numsSize;\n  return res;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  vector<int> runningSum(vector<int>& nums) {\n    return {};\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  vector<int> runningSum(vector<int>& nums) {\n    vector<int> res;\n    int sum = 0;\n    for (int x : nums) {\n      sum += x;\n      res.push_back(sum);\n    }\n    return res;\n  }\n};`
      }
    },

    "c-03": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int[] reverseArray(int[] nums) {\n    return nums;\n  }\n}`,
        solutionCode: `class Solution {\n  public int[] reverseArray(int[] nums) {\n    int left = 0, right = nums.length - 1;\n    while (left < right) {\n      int tmp = nums[left];\n      nums[left] = nums[right];\n      nums[right] = tmp;\n      left++;\n      right--;\n    }\n    return nums;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def reverseArray(nums):\n    pass`,
        solutionCode: `def reverseArray(nums):\n    left = 0\n    right = len(nums) - 1\n    while left < right:\n        tmp = nums[left]\n        nums[left] = nums[right]\n        nums[right] = tmp\n        left += 1\n        right -= 1\n    return nums`
      },
      c: {
        fileName: "solution.c",
        starterCode: `void reverseArray(int* nums, int numsSize) {\n}`,
        solutionCode: `void reverseArray(int* nums, int numsSize) {\n  int left = 0, right = numsSize - 1;\n  while (left < right) {\n    int tmp = nums[left];\n    nums[left] = nums[right];\n    nums[right] = tmp;\n    left++;\n    right--;\n  }\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  vector<int> reverseArray(vector<int>& nums) {\n    return nums;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  vector<int> reverseArray(vector<int>& nums) {\n    int left = 0, right = (int)nums.size() - 1;\n    while (left < right) {\n      int tmp = nums[left];\n      nums[left] = nums[right];\n      nums[right] = tmp;\n      left++;\n      right--;\n    }\n    return nums;\n  }\n};`
      }
    },

    "c-04": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int[] sortedTwoSum(int[] nums, int target) {\n    return new int[]{};\n  }\n}`,
        solutionCode: `class Solution {\n  public int[] sortedTwoSum(int[] nums, int target) {\n    int left = 0, right = nums.length - 1;\n    while (left < right) {\n      int sum = nums[left] + nums[right];\n      if (sum == target) return new int[]{left, right};\n      if (sum < target) left++;\n      else right--;\n    }\n    return new int[]{};\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def sortedTwoSum(nums, target):\n    pass`,
        solutionCode: `def sortedTwoSum(nums, target):\n    left = 0\n    right = len(nums) - 1\n    while left < right:\n        s = nums[left] + nums[right]\n        if s == target:\n            return [left, right]\n        if s < target:\n            left += 1\n        else:\n            right -= 1\n    return []`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int* sortedTwoSum(int* nums, int numsSize, int target, int* returnSize) {\n  int* res = (int*)malloc(2 * sizeof(int));\n  *returnSize = 0;\n  return res;\n}`,
        solutionCode: `int* sortedTwoSum(int* nums, int numsSize, int target, int* returnSize) {\n  int* res = (int*)malloc(2 * sizeof(int));\n  int left = 0, right = numsSize - 1;\n  while (left < right) {\n    int sum = nums[left] + nums[right];\n    if (sum == target) {\n      res[0] = left; res[1] = right; *returnSize = 2; return res;\n    }\n    if (sum < target) left++;\n    else right--;\n  }\n  *returnSize = 0;\n  return res;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  vector<int> sortedTwoSum(vector<int>& nums, int target) {\n    return {};\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  vector<int> sortedTwoSum(vector<int>& nums, int target) {\n    int left = 0, right = (int)nums.size() - 1;\n    while (left < right) {\n      int sum = nums[left] + nums[right];\n      if (sum == target) return {left, right};\n      if (sum < target) left++;\n      else right--;\n    }\n    return {};\n  }\n};`
      }
    },

    "c-05": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int maxSubarraySum(int[] nums, int k) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int maxSubarraySum(int[] nums, int k) {\n    int windowSum = 0, best = Integer.MIN_VALUE;\n    for (int i = 0; i < nums.length; i++) {\n      windowSum += nums[i];\n      if (i >= k - 1) {\n        best = Math.max(best, windowSum);\n        windowSum -= nums[i - k + 1];\n      }\n    }\n    return best;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def maxSubarraySum(nums, k):\n    pass`,
        solutionCode: `def maxSubarraySum(nums, k):\n    window_sum = 0\n    best = float('-inf')\n    for i in range(len(nums)):\n        window_sum += nums[i]\n        if i >= k - 1:\n            if window_sum > best:\n                best = window_sum\n            window_sum -= nums[i - k + 1]\n    return best`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int maxSubarraySum(int* nums, int numsSize, int k) {\n  return 0;\n}`,
        solutionCode: `int maxSubarraySum(int* nums, int numsSize, int k) {\n  int windowSum = 0, best = INT_MIN;\n  for (int i = 0; i < numsSize; i++) {\n    windowSum += nums[i];\n    if (i >= k - 1) {\n      if (windowSum > best) best = windowSum;\n      windowSum -= nums[i - k + 1];\n    }\n  }\n  return best;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int maxSubarraySum(vector<int>& nums, int k) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int maxSubarraySum(vector<int>& nums, int k) {\n    int windowSum = 0, best = INT_MIN;\n    for (int i = 0; i < (int)nums.size(); i++) {\n      windowSum += nums[i];\n      if (i >= k - 1) {\n        best = max(best, windowSum);\n        windowSum -= nums[i - k + 1];\n      }\n    }\n    return best;\n  }\n};`
      }
    },

    "c-06": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public boolean isPalindrome(String s) {\n    return false;\n  }\n}`,
        solutionCode: `class Solution {\n  public boolean isPalindrome(String s) {\n    int left = 0, right = s.length() - 1;\n    while (left < right) {\n      if (s.charAt(left) != s.charAt(right)) return false;\n      left++;\n      right--;\n    }\n    return true;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def isPalindrome(s):\n    pass`,
        solutionCode: `def isPalindrome(s):\n    left = 0\n    right = len(s) - 1\n    while left < right:\n        if s[left] != s[right]:\n            return False\n        left += 1\n        right -= 1\n    return True`
      },
      c: {
        fileName: "solution.c",
        starterCode: `bool isPalindrome(char* s) {\n  return false;\n}`,
        solutionCode: `bool isPalindrome(char* s) {\n  int left = 0, right = strlen(s) - 1;\n  while (left < right) {\n    if (s[left] != s[right]) return false;\n    left++;\n    right--;\n  }\n  return true;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  bool isPalindrome(string s) {\n    return false;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  bool isPalindrome(string s) {\n    int left = 0, right = (int)s.size() - 1;\n    while (left < right) {\n      if (s[left] != s[right]) return false;\n      left++;\n      right--;\n    }\n    return true;\n  }\n};`
      }
    },

    "c-07": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public boolean containsDuplicate(int[] nums) {\n    return false;\n  }\n}`,
        solutionCode: `class Solution {\n  public boolean containsDuplicate(int[] nums) {\n    Set<Integer> seen = new HashSet<>();\n    for (int x : nums) {\n      if (seen.contains(x)) return true;\n      seen.add(x);\n    }\n    return false;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def containsDuplicate(nums):\n    pass`,
        solutionCode: `def containsDuplicate(nums):\n    seen = set()\n    for x in nums:\n        if x in seen:\n            return True\n        seen.add(x)\n    return False`
      },
      c: {
        fileName: "solution.c",
        starterCode: `bool containsDuplicate(int* nums, int numsSize) {\n  return false;\n}`,
        solutionCode: `bool containsDuplicate(int* nums, int numsSize) {\n  for (int i = 0; i < numsSize; i++) {\n    for (int j = i + 1; j < numsSize; j++) {\n      if (nums[i] == nums[j]) return true;\n    }\n  }\n  return false;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  bool containsDuplicate(vector<int>& nums) {\n    return false;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  bool containsDuplicate(vector<int>& nums) {\n    unordered_set<int> seen;\n    for (int x : nums) {\n      if (seen.count(x)) return true;\n      seen.insert(x);\n    }\n    return false;\n  }\n};`
      }
    },

    "c-08": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int[] twoSum(int[] nums, int target) {\n    return new int[]{};\n  }\n}`,
        solutionCode: `class Solution {\n  public int[] twoSum(int[] nums, int target) {\n    Map<Integer, Integer> seen = new HashMap<>();\n    for (int i = 0; i < nums.length; i++) {\n      int need = target - nums[i];\n      if (seen.containsKey(need)) return new int[]{seen.get(need), i};\n      seen.put(nums[i], i);\n    }\n    return new int[]{};\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def twoSum(nums, target):\n    pass`,
        solutionCode: `def twoSum(nums, target):\n    seen = {}\n    for i in range(len(nums)):\n        need = target - nums[i]\n        if need in seen:\n            return [seen[need], i]\n        seen[nums[i]] = i\n    return []`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n  int* res = (int*)malloc(2 * sizeof(int));\n  *returnSize = 0;\n  return res;\n}`,
        solutionCode: `int* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n  int* res = (int*)malloc(2 * sizeof(int));\n  for (int i = 0; i < numsSize; i++) {\n    for (int j = i + 1; j < numsSize; j++) {\n      if (nums[i] + nums[j] == target) {\n        res[0] = i; res[1] = j; *returnSize = 2; return res;\n      }\n    }\n  }\n  *returnSize = 0;\n  return res;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  vector<int> twoSum(vector<int>& nums, int target) {\n    return {};\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  vector<int> twoSum(vector<int>& nums, int target) {\n    unordered_map<int, int> seen;\n    for (int i = 0; i < (int)nums.size(); i++) {\n      int need = target - nums[i];\n      if (seen.count(need)) return {seen[need], i};\n      seen[nums[i]] = i;\n    }\n    return {};\n  }\n};`
      }
    },

    "c-09": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public boolean isAnagram(String s, String t) {\n    return false;\n  }\n}`,
        solutionCode: `class Solution {\n  public boolean isAnagram(String s, String t) {\n    if (s.length() != t.length()) return false;\n    Map<Character, Integer> counts = new HashMap<>();\n    for (int i = 0; i < s.length(); i++) {\n      char ch = s.charAt(i);\n      counts.put(ch, counts.getOrDefault(ch, 0) + 1);\n    }\n    for (int i = 0; i < t.length(); i++) {\n      char ch = t.charAt(i);\n      int c = counts.getOrDefault(ch, 0);\n      if (c == 0) return false;\n      counts.put(ch, c - 1);\n    }\n    return true;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def isAnagram(s, t):\n    pass`,
        solutionCode: `def isAnagram(s, t):\n    if len(s) != len(t):\n        return False\n    counts = {}\n    for ch in s:\n        counts[ch] = counts.get(ch, 0) + 1\n    for ch in t:\n        if counts.get(ch, 0) == 0:\n            return False\n        counts[ch] -= 1\n    return True`
      },
      c: {
        fileName: "solution.c",
        starterCode: `bool isAnagram(char* s, char* t) {\n  return false;\n}`,
        solutionCode: `bool isAnagram(char* s, char* t) {\n  int n = strlen(s), m = strlen(t);\n  if (n != m) return false;\n  int freq[256] = {0};\n  for (int i = 0; i < n; i++) {\n    freq[(unsigned char)s[i]]++;\n    freq[(unsigned char)t[i]]--;\n  }\n  for (int i = 0; i < 256; i++) if (freq[i] != 0) return false;\n  return true;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  bool isAnagram(string s, string t) {\n    return false;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  bool isAnagram(string s, string t) {\n    if (s.size() != t.size()) return false;\n    unordered_map<char, int> counts;\n    for (char ch : s) counts[ch]++;\n    for (char ch : t) {\n      if (counts[ch] == 0) return false;\n      counts[ch]--;\n    }\n    return true;\n  }\n};`
      }
    },

    "c-10": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int firstUniqChar(String s) {\n    return -1;\n  }\n}`,
        solutionCode: `class Solution {\n  public int firstUniqChar(String s) {\n    Map<Character, Integer> freq = new HashMap<>();\n    for (int i = 0; i < s.length(); i++) {\n      char ch = s.charAt(i);\n      freq.put(ch, freq.getOrDefault(ch, 0) + 1);\n    }\n    for (int i = 0; i < s.length(); i++) {\n      if (freq.get(s.charAt(i)) == 1) return i;\n    }\n    return -1;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def firstUniqChar(s):\n    pass`,
        solutionCode: `def firstUniqChar(s):\n    freq = {}\n    for ch in s:\n        freq[ch] = freq.get(ch, 0) + 1\n    for i in range(len(s)):\n        if freq[s[i]] == 1:\n            return i\n    return -1`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int firstUniqChar(char* s) {\n  return -1;\n}`,
        solutionCode: `int firstUniqChar(char* s) {\n  int freq[256] = {0};\n  int n = strlen(s);\n  for (int i = 0; i < n; i++) freq[(unsigned char)s[i]]++;\n  for (int i = 0; i < n; i++) if (freq[(unsigned char)s[i]] == 1) return i;\n  return -1;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int firstUniqChar(string s) {\n    return -1;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int firstUniqChar(string s) {\n    unordered_map<char, int> freq;\n    for (char ch : s) freq[ch]++;\n    for (int i = 0; i < (int)s.size(); i++) {\n      if (freq[s[i]] == 1) return i;\n    }\n    return -1;\n  }\n};`
      }
    },

    "c-11": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int[] moveZeroes(int[] nums) {\n    return nums;\n  }\n}`,
        solutionCode: `class Solution {\n  public int[] moveZeroes(int[] nums) {\n    int write = 0;\n    for (int i = 0; i < nums.length; i++) {\n      if (nums[i] != 0) {\n        int tmp = nums[write];\n        nums[write] = nums[i];\n        nums[i] = tmp;\n        write++;\n      }\n    }\n    return nums;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def moveZeroes(nums):\n    pass`,
        solutionCode: `def moveZeroes(nums):\n    write = 0\n    for i in range(len(nums)):\n        if nums[i] != 0:\n            tmp = nums[write]\n            nums[write] = nums[i]\n            nums[i] = tmp\n            write += 1\n    return nums`
      },
      c: {
        fileName: "solution.c",
        starterCode: `void moveZeroes(int* nums, int numsSize) {\n}`,
        solutionCode: `void moveZeroes(int* nums, int numsSize) {\n  int write = 0;\n  for (int i = 0; i < numsSize; i++) {\n    if (nums[i] != 0) {\n      int tmp = nums[write];\n      nums[write] = nums[i];\n      nums[i] = tmp;\n      write++;\n    }\n  }\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  vector<int> moveZeroes(vector<int>& nums) {\n    return nums;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  vector<int> moveZeroes(vector<int>& nums) {\n    int write = 0;\n    for (int i = 0; i < (int)nums.size(); i++) {\n      if (nums[i] != 0) {\n        int tmp = nums[write];\n        nums[write] = nums[i];\n        nums[i] = tmp;\n        write++;\n      }\n    }\n    return nums;\n  }\n};`
      }
    },

    "c-12": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int removeDuplicates(int[] nums) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int removeDuplicates(int[] nums) {\n    if (nums.length == 0) return 0;\n    int write = 1;\n    for (int i = 1; i < nums.length; i++) {\n      if (nums[i] != nums[write - 1]) {\n        nums[write] = nums[i];\n        write++;\n      }\n    }\n    return write;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def removeDuplicates(nums):\n    pass`,
        solutionCode: `def removeDuplicates(nums):\n    if not nums:\n        return 0\n    write = 1\n    for i in range(1, len(nums)):\n        if nums[i] != nums[write - 1]:\n            nums[write] = nums[i]\n            write += 1\n    return write`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int removeDuplicates(int* nums, int numsSize) {\n  return 0;\n}`,
        solutionCode: `int removeDuplicates(int* nums, int numsSize) {\n  if (numsSize == 0) return 0;\n  int write = 1;\n  for (int i = 1; i < numsSize; i++) {\n    if (nums[i] != nums[write - 1]) {\n      nums[write] = nums[i];\n      write++;\n    }\n  }\n  return write;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int removeDuplicates(vector<int>& nums) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int removeDuplicates(vector<int>& nums) {\n    if (nums.empty()) return 0;\n    int write = 1;\n    for (int i = 1; i < (int)nums.size(); i++) {\n      if (nums[i] != nums[write - 1]) {\n        nums[write] = nums[i];\n        write++;\n      }\n    }\n    return write;\n  }\n};`
      }
    },

    "c-13": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public boolean isValidBrackets(String s) {\n    return false;\n  }\n}`,
        solutionCode: `class Solution {\n  public boolean isValidBrackets(String s) {\n    Stack<Character> stack = new Stack<>();\n    for (int i = 0; i < s.length(); i++) {\n      char ch = s.charAt(i);\n      if (ch == '(' || ch == '[' || ch == '{') stack.push(ch);\n      else {\n        if (stack.isEmpty()) return false;\n        char open = stack.pop();\n        if ((ch == ')' && open != '(') || (ch == ']' && open != '[') || (ch == '}' && open != '{')) return false;\n      }\n    }\n    return stack.isEmpty();\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def isValidBrackets(s):\n    pass`,
        solutionCode: `def isValidBrackets(s):\n    stack = []\n    match = {")": "(", "]": "[", "}": "{"}\n    for ch in s:\n        if ch == "(" or ch == "[" or ch == "{":\n            stack.append(ch)\n        else:\n            if not stack or stack.pop() != match[ch]:\n                return False\n    return len(stack) == 0`
      },
      c: {
        fileName: "solution.c",
        starterCode: `bool isValidBrackets(char* s) {\n  return false;\n}`,
        solutionCode: `bool isValidBrackets(char* s) {\n  int n = strlen(s);\n  char* stack = (char*)malloc((n + 1) * sizeof(char));\n  int top = 0;\n  for (int i = 0; i < n; i++) {\n    char ch = s[i];\n    if (ch == '(' || ch == '[' || ch == '{') stack[top++] = ch;\n    else {\n      if (top == 0) return false;\n      char open = stack[--top];\n      if ((ch == ')' && open != '(') || (ch == ']' && open != '[') || (ch == '}' && open != '{')) return false;\n    }\n  }\n  return top == 0;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  bool isValidBrackets(string s) {\n    return false;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  bool isValidBrackets(string s) {\n    stack<char> st;\n    for (char ch : s) {\n      if (ch == '(' || ch == '[' || ch == '{') st.push(ch);\n      else {\n        if (st.empty()) return false;\n        char open = st.top(); st.pop();\n        if ((ch == ')' && open != '(') || (ch == ']' && open != '[') || (ch == '}' && open != '{')) return false;\n      }\n    }\n    return st.empty();\n  }\n};`
      }
    },

    "c-14": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int calPoints(String[] ops) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int calPoints(String[] ops) {\n    List<Integer> st = new ArrayList<>();\n    for (String op : ops) {\n      if (op.equals("C")) st.remove(st.size() - 1);\n      else if (op.equals("D")) st.add(st.get(st.size() - 1) * 2);\n      else if (op.equals("+")) st.add(st.get(st.size() - 1) + st.get(st.size() - 2));\n      else st.add(Integer.parseInt(op));\n    }\n    int sum = 0;\n    for (int v : st) sum += v;\n    return sum;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def calPoints(ops):\n    pass`,
        solutionCode: `def calPoints(ops):\n    st = []\n    for op in ops:\n        if op == "C":\n            st.pop()\n        elif op == "D":\n            st.append(st[-1] * 2)\n        elif op == "+":\n            st.append(st[-1] + st[-2])\n        else:\n            st.append(int(op))\n    total = 0\n    for v in st:\n        total += v\n    return total`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int calPoints(char** ops, int opsSize) {\n  return 0;\n}`,
        solutionCode: `int calPoints(char** ops, int opsSize) {\n  int* st = (int*)malloc((opsSize + 1) * sizeof(int));\n  int top = 0;\n  for (int i = 0; i < opsSize; i++) {\n    if (strcmp(ops[i], "C") == 0) top--;\n    else if (strcmp(ops[i], "D") == 0) { st[top] = st[top - 1] * 2; top++; }\n    else if (strcmp(ops[i], "+") == 0) { st[top] = st[top - 1] + st[top - 2]; top++; }\n    else st[top++] = atoi(ops[i]);\n  }\n  int sum = 0;\n  for (int i = 0; i < top; i++) sum += st[i];\n  return sum;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int calPoints(vector<string>& ops) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int calPoints(vector<string>& ops) {\n    vector<int> st;\n    for (const string& op : ops) {\n      if (op == "C") st.pop_back();\n      else if (op == "D") st.push_back(st.back() * 2);\n      else if (op == "+") st.push_back(st[st.size() - 1] + st[st.size() - 2]);\n      else st.push_back(stoi(op));\n    }\n    int sum = 0;\n    for (int v : st) sum += v;\n    return sum;\n  }\n};`
      }
    },

    "c-15": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int[] dailyTemperatures(int[] temperatures) {\n    return new int[]{};\n  }\n}`,
        solutionCode: `class Solution {\n  public int[] dailyTemperatures(int[] temperatures) {\n    int n = temperatures.length;\n    int[] ans = new int[n];\n    Stack<Integer> st = new Stack<>();\n    for (int i = 0; i < n; i++) {\n      while (!st.isEmpty() && temperatures[i] > temperatures[st.peek()]) {\n        int idx = st.pop();\n        ans[idx] = i - idx;\n      }\n      st.push(i);\n    }\n    return ans;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def dailyTemperatures(temperatures):\n    pass`,
        solutionCode: `def dailyTemperatures(temperatures):\n    n = len(temperatures)\n    ans = [0] * n\n    st = []\n    for i in range(n):\n        while st and temperatures[i] > temperatures[st[-1]]:\n            idx = st.pop()\n            ans[idx] = i - idx\n        st.append(i)\n    return ans`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int* dailyTemperatures(int* temperatures, int temperaturesSize, int* returnSize) {\n  *returnSize = 0;\n  return temperatures;\n}`,
        solutionCode: `int* dailyTemperatures(int* temperatures, int temperaturesSize, int* returnSize) {\n  int* ans = (int*)malloc(temperaturesSize * sizeof(int));\n  int* st = (int*)malloc(temperaturesSize * sizeof(int));\n  for (int i = 0; i < temperaturesSize; i++) ans[i] = 0;\n  int top = 0;\n  for (int i = 0; i < temperaturesSize; i++) {\n    while (top > 0 && temperatures[i] > temperatures[st[top - 1]]) {\n      int idx = st[--top];\n      ans[idx] = i - idx;\n    }\n    st[top++] = i;\n  }\n  *returnSize = temperaturesSize;\n  return ans;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  vector<int> dailyTemperatures(vector<int>& temperatures) {\n    return {};\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  vector<int> dailyTemperatures(vector<int>& temperatures) {\n    int n = temperatures.size();\n    vector<int> ans(n, 0);\n    stack<int> st;\n    for (int i = 0; i < n; i++) {\n      while (!st.empty() && temperatures[i] > temperatures[st.top()]) {\n        int idx = st.top(); st.pop();\n        ans[idx] = i - idx;\n      }\n      st.push(i);\n    }\n    return ans;\n  }\n};`
      }
    },

    "c-16": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int listSum(ListNode head) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int listSum(ListNode head) {\n    int total = 0;\n    ListNode curr = head;\n    while (curr != null) {\n      total += curr.val;\n      curr = curr.next;\n    }\n    return total;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def listSum(head):\n    pass`,
        solutionCode: `def listSum(head):\n    total = 0\n    curr = head\n    while curr is not None:\n        total += curr.val\n        curr = curr.next\n    return total`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int listSum(struct ListNode* head) {\n  return 0;\n}`,
        solutionCode: `int listSum(struct ListNode* head) {\n  int total = 0;\n  struct ListNode* curr = head;\n  while (curr != NULL) {\n    total += curr->val;\n    curr = curr->next;\n  }\n  return total;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int listSum(ListNode* head) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int listSum(ListNode* head) {\n    int total = 0;\n    ListNode* curr = head;\n    while (curr != nullptr) {\n      total += curr->val;\n      curr = curr->next;\n    }\n    return total;\n  }\n};`
      }
    },

    "c-17": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public ListNode reverseList(ListNode head) {\n    return head;\n  }\n}`,
        solutionCode: `class Solution {\n  public ListNode reverseList(ListNode head) {\n    ListNode prev = null, curr = head;\n    while (curr != null) {\n      ListNode nextTemp = curr.next;\n      curr.next = prev;\n      prev = curr;\n      curr = nextTemp;\n    }\n    return prev;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def reverseList(head):\n    pass`,
        solutionCode: `def reverseList(head):\n    prev = None\n    curr = head\n    while curr is not None:\n        next_temp = curr.next\n        curr.next = prev\n        prev = curr\n        curr = next_temp\n    return prev`
      },
      c: {
        fileName: "solution.c",
        starterCode: `struct ListNode* reverseList(struct ListNode* head) {\n  return head;\n}`,
        solutionCode: `struct ListNode* reverseList(struct ListNode* head) {\n  struct ListNode* prev = NULL;\n  struct ListNode* curr = head;\n  while (curr != NULL) {\n    struct ListNode* nextTemp = curr->next;\n    curr->next = prev;\n    prev = curr;\n    curr = nextTemp;\n  }\n  return prev;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  ListNode* reverseList(ListNode* head) {\n    return head;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  ListNode* reverseList(ListNode* head) {\n    ListNode* prev = nullptr;\n    ListNode* curr = head;\n    while (curr != nullptr) {\n      ListNode* nextTemp = curr->next;\n      curr->next = prev;\n      prev = curr;\n      curr = nextTemp;\n    }\n    return prev;\n  }\n};`
      }
    },

    "c-18": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int binarySearch(int[] nums, int target) {\n    return -1;\n  }\n}`,
        solutionCode: `class Solution {\n  public int binarySearch(int[] nums, int target) {\n    int lo = 0, hi = nums.length - 1;\n    while (lo <= hi) {\n      int mid = lo + (hi - lo) / 2;\n      if (nums[mid] == target) return mid;\n      if (nums[mid] < target) lo = mid + 1;\n      else hi = mid - 1;\n    }\n    return -1;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def binarySearch(nums, target):\n    pass`,
        solutionCode: `def binarySearch(nums, target):\n    lo = 0\n    hi = len(nums) - 1\n    while lo <= hi:\n        mid = lo + (hi - lo) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int binarySearch(int* nums, int numsSize, int target) {\n  return -1;\n}`,
        solutionCode: `int binarySearch(int* nums, int numsSize, int target) {\n  int lo = 0, hi = numsSize - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (nums[mid] == target) return mid;\n    if (nums[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int binarySearch(vector<int>& nums, int target) {\n    return -1;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int binarySearch(vector<int>& nums, int target) {\n    int lo = 0, hi = (int)nums.size() - 1;\n    while (lo <= hi) {\n      int mid = lo + (hi - lo) / 2;\n      if (nums[mid] == target) return mid;\n      if (nums[mid] < target) lo = mid + 1;\n      else hi = mid - 1;\n    }\n    return -1;\n  }\n};`
      }
    },

    "c-19": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int searchInsert(int[] nums, int target) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int searchInsert(int[] nums, int target) {\n    int lo = 0, hi = nums.length - 1;\n    while (lo <= hi) {\n      int mid = lo + (hi - lo) / 2;\n      if (nums[mid] == target) return mid;\n      if (nums[mid] < target) lo = mid + 1;\n      else hi = mid - 1;\n    }\n    return lo;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def searchInsert(nums, target):\n    pass`,
        solutionCode: `def searchInsert(nums, target):\n    lo = 0\n    hi = len(nums) - 1\n    while lo <= hi:\n        mid = lo + (hi - lo) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return lo`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int searchInsert(int* nums, int numsSize, int target) {\n  return 0;\n}`,
        solutionCode: `int searchInsert(int* nums, int numsSize, int target) {\n  int lo = 0, hi = numsSize - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (nums[mid] == target) return mid;\n    if (nums[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return lo;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int searchInsert(vector<int>& nums, int target) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int searchInsert(vector<int>& nums, int target) {\n    int lo = 0, hi = (int)nums.size() - 1;\n    while (lo <= hi) {\n      int mid = lo + (hi - lo) / 2;\n      if (nums[mid] == target) return mid;\n      if (nums[mid] < target) lo = mid + 1;\n      else hi = mid - 1;\n    }\n    return lo;\n  }\n};`
      }
    },

    "c-20": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int findPeakElement(int[] nums) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int findPeakElement(int[] nums) {\n    int lo = 0, hi = nums.length - 1;\n    while (lo < hi) {\n      int mid = lo + (hi - lo) / 2;\n      if (nums[mid] < nums[mid + 1]) lo = mid + 1;\n      else hi = mid;\n    }\n    return lo;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def findPeakElement(nums):\n    pass`,
        solutionCode: `def findPeakElement(nums):\n    lo = 0\n    hi = len(nums) - 1\n    while lo < hi:\n        mid = lo + (hi - lo) // 2\n        if nums[mid] < nums[mid + 1]:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int findPeakElement(int* nums, int numsSize) {\n  return 0;\n}`,
        solutionCode: `int findPeakElement(int* nums, int numsSize) {\n  int lo = 0, hi = numsSize - 1;\n  while (lo < hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (nums[mid] < nums[mid + 1]) lo = mid + 1;\n    else hi = mid;\n  }\n  return lo;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int findPeakElement(vector<int>& nums) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int findPeakElement(vector<int>& nums) {\n    int lo = 0, hi = (int)nums.size() - 1;\n    while (lo < hi) {\n      int mid = lo + (hi - lo) / 2;\n      if (nums[mid] < nums[mid + 1]) lo = mid + 1;\n      else hi = mid;\n    }\n    return lo;\n  }\n};`
      }
    },

    "c-21": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int tribonacci(int n) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int tribonacci(int n) {\n    if (n == 0) return 0;\n    if (n <= 2) return 1;\n    int a = 0, b = 1, c = 1;\n    for (int i = 3; i <= n; i++) {\n      int next = a + b + c;\n      a = b; b = c; c = next;\n    }\n    return c;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def tribonacci(n):\n    pass`,
        solutionCode: `def tribonacci(n):\n    if n == 0:\n        return 0\n    if n <= 2:\n        return 1\n    a = 0\n    b = 1\n    c = 1\n    for i in range(3, n + 1):\n        nxt = a + b + c\n        a = b\n        b = c\n        c = nxt\n    return c`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int tribonacci(int n) {\n  return 0;\n}`,
        solutionCode: `int tribonacci(int n) {\n  if (n == 0) return 0;\n  if (n <= 2) return 1;\n  int a = 0, b = 1, c = 1;\n  for (int i = 3; i <= n; i++) {\n    int next = a + b + c;\n    a = b; b = c; c = next;\n  }\n  return c;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int tribonacci(int n) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int tribonacci(int n) {\n    if (n == 0) return 0;\n    if (n <= 2) return 1;\n    int a = 0, b = 1, c = 1;\n    for (int i = 3; i <= n; i++) {\n      int next = a + b + c;\n      a = b; b = c; c = next;\n    }\n    return c;\n  }\n};`
      }
    },

    "c-22": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int maxDepth(TreeNode root) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int maxDepth(TreeNode root) {\n    if (root == null) return 0;\n    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def maxDepth(root):\n    pass`,
        solutionCode: `def maxDepth(root):\n    if root is None:\n        return 0\n    return 1 + max(maxDepth(root.left), maxDepth(root.right))`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int maxDepth(struct TreeNode* root) {\n  return 0;\n}`,
        solutionCode: `int maxDepth(struct TreeNode* root) {\n  if (root == NULL) return 0;\n  int l = maxDepth(root->left);\n  int r = maxDepth(root->right);\n  return 1 + (l > r ? l : r);\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int maxDepth(TreeNode* root) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int maxDepth(TreeNode* root) {\n    if (root == nullptr) return 0;\n    return 1 + max(maxDepth(root->left), maxDepth(root->right));\n  }\n};`
      }
    },

    "c-23": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public TreeNode invertTree(TreeNode root) {\n    return root;\n  }\n}`,
        solutionCode: `class Solution {\n  public TreeNode invertTree(TreeNode root) {\n    if (root == null) return null;\n    TreeNode tmp = root.left;\n    root.left = root.right;\n    root.right = tmp;\n    invertTree(root.left);\n    invertTree(root.right);\n    return root;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def invertTree(root):\n    pass`,
        solutionCode: `def invertTree(root):\n    if root is None:\n        return None\n    tmp = root.left\n    root.left = root.right\n    root.right = tmp\n    invertTree(root.left)\n    invertTree(root.right)\n    return root`
      },
      c: {
        fileName: "solution.c",
        starterCode: `struct TreeNode* invertTree(struct TreeNode* root) {\n  return root;\n}`,
        solutionCode: `struct TreeNode* invertTree(struct TreeNode* root) {\n  if (root == NULL) return NULL;\n  struct TreeNode* tmp = root->left;\n  root->left = root->right;\n  root->right = tmp;\n  invertTree(root->left);\n  invertTree(root->right);\n  return root;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  TreeNode* invertTree(TreeNode* root) {\n    return root;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  TreeNode* invertTree(TreeNode* root) {\n    if (root == nullptr) return nullptr;\n    TreeNode* tmp = root->left;\n    root->left = root->right;\n    root->right = tmp;\n    invertTree(root->left);\n    invertTree(root->right);\n    return root;\n  }\n};`
      }
    },

    "c-24": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public boolean hasPathSum(TreeNode root, int targetSum) {\n    return false;\n  }\n}`,
        solutionCode: `class Solution {\n  public boolean hasPathSum(TreeNode root, int targetSum) {\n    if (root == null) return false;\n    if (root.left == null && root.right == null) return targetSum == root.val;\n    int rem = targetSum - root.val;\n    return hasPathSum(root.left, rem) || hasPathSum(root.right, rem);\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def hasPathSum(root, targetSum):\n    pass`,
        solutionCode: `def hasPathSum(root, targetSum):\n    if root is None:\n        return False\n    if root.left is None and root.right is None:\n        return targetSum == root.val\n    rem = targetSum - root.val\n    return hasPathSum(root.left, rem) or hasPathSum(root.right, rem)`
      },
      c: {
        fileName: "solution.c",
        starterCode: `bool hasPathSum(struct TreeNode* root, int targetSum) {\n  return false;\n}`,
        solutionCode: `bool hasPathSum(struct TreeNode* root, int targetSum) {\n  if (root == NULL) return false;\n  if (root->left == NULL && root->right == NULL) return targetSum == root->val;\n  int rem = targetSum - root->val;\n  return hasPathSum(root->left, rem) || hasPathSum(root->right, rem);\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  bool hasPathSum(TreeNode* root, int targetSum) {\n    return false;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  bool hasPathSum(TreeNode* root, int targetSum) {\n    if (root == nullptr) return false;\n    if (root->left == nullptr && root->right == nullptr) return targetSum == root->val;\n    int rem = targetSum - root->val;\n    return hasPathSum(root->left, rem) || hasPathSum(root->right, rem);\n  }\n};`
      }
    },

    "c-25": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int treeMax(TreeNode root) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int treeMax(TreeNode root) {\n    if (root == null) return Integer.MIN_VALUE;\n    int childMax = Math.max(treeMax(root.left), treeMax(root.right));\n    return Math.max(root.val, childMax);\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def treeMax(root):\n    pass`,
        solutionCode: `def treeMax(root):\n    if root is None:\n        return float('-inf')\n    return max(root.val, max(treeMax(root.left), treeMax(root.right)))`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int treeMax(struct TreeNode* root) {\n  return 0;\n}`,
        solutionCode: `int treeMax(struct TreeNode* root) {\n  if (root == NULL) return INT_MIN;\n  int l = treeMax(root->left);\n  int r = treeMax(root->right);\n  int best = l > r ? l : r;\n  return root->val > best ? root->val : best;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int treeMax(TreeNode* root) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int treeMax(TreeNode* root) {\n    if (root == nullptr) return INT_MIN;\n    return max(root->val, max(treeMax(root->left), treeMax(root->right)));\n  }\n};`
      }
    },

    "c-26": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int maxProfit(int[] prices) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int maxProfit(int[] prices) {\n    int minPrice = prices[0], best = 0;\n    for (int p : prices) {\n      best = Math.max(best, p - minPrice);\n      if (p < minPrice) minPrice = p;\n    }\n    return best;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def maxProfit(prices):\n    pass`,
        solutionCode: `def maxProfit(prices):\n    min_price = prices[0]\n    best = 0\n    for p in prices:\n        best = max(best, p - min_price)\n        if p < min_price:\n            min_price = p\n    return best`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int maxProfit(int* prices, int pricesSize) {\n  return 0;\n}`,
        solutionCode: `int maxProfit(int* prices, int pricesSize) {\n  int minPrice = prices[0], best = 0;\n  for (int i = 0; i < pricesSize; i++) {\n    if (prices[i] - minPrice > best) best = prices[i] - minPrice;\n    if (prices[i] < minPrice) minPrice = prices[i];\n  }\n  return best;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int maxProfit(vector<int>& prices) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int maxProfit(vector<int>& prices) {\n    int minPrice = prices[0], best = 0;\n    for (int p : prices) {\n      best = max(best, p - minPrice);\n      minPrice = min(minPrice, p);\n    }\n    return best;\n  }\n};`
      }
    },

    "c-27": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public boolean canJump(int[] nums) {\n    return false;\n  }\n}`,
        solutionCode: `class Solution {\n  public boolean canJump(int[] nums) {\n    int farthest = 0;\n    for (int i = 0; i < nums.length; i++) {\n      if (i > farthest) return false;\n      farthest = Math.max(farthest, i + nums[i]);\n    }\n    return true;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def canJump(nums):\n    pass`,
        solutionCode: `def canJump(nums):\n    farthest = 0\n    for i in range(len(nums)):\n        if i > farthest:\n            return False\n        farthest = max(farthest, i + nums[i])\n    return True`
      },
      c: {
        fileName: "solution.c",
        starterCode: `bool canJump(int* nums, int numsSize) {\n  return false;\n}`,
        solutionCode: `bool canJump(int* nums, int numsSize) {\n  int farthest = 0;\n  for (int i = 0; i < numsSize; i++) {\n    if (i > farthest) return false;\n    if (i + nums[i] > farthest) farthest = i + nums[i];\n  }\n  return true;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  bool canJump(vector<int>& nums) {\n    return false;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  bool canJump(vector<int>& nums) {\n    int farthest = 0;\n    for (int i = 0; i < (int)nums.size(); i++) {\n      if (i > farthest) return false;\n      farthest = max(farthest, i + nums[i]);\n    }\n    return true;\n  }\n};`
      }
    },

    "c-28": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int[][] mergeIntervals(int[][] intervals) {\n    return new int[][]{};\n  }\n}`,
        solutionCode: `class Solution {\n  public int[][] mergeIntervals(int[][] intervals) {\n    if (intervals.length == 0) return new int[][]{};\n    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);\n    List<int[]> res = new ArrayList<>();\n    res.add(new int[]{intervals[0][0], intervals[0][1]});\n    for (int i = 1; i < intervals.length; i++) {\n      int[] last = res.get(res.size() - 1);\n      if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);\n      else res.add(new int[]{intervals[i][0], intervals[i][1]});\n    }\n    return res.toArray(new int[0][]);\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def mergeIntervals(intervals):\n    pass`,
        solutionCode: `def mergeIntervals(intervals):\n    if not intervals:\n        return []\n    intervals.sort(key=lambda x: x[0])\n    res = [[intervals[0][0], intervals[0][1]]]\n    for i in range(1, len(intervals)):\n        last = res[-1]\n        if intervals[i][0] <= last[1]:\n            last[1] = max(last[1], intervals[i][1])\n        else:\n            res.append([intervals[i][0], intervals[i][1]])\n    return res`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int** mergeIntervals(int** intervals, int intervalsSize, int* returnSize) {\n  *returnSize = 0;\n  return intervals;\n}`,
        solutionCode: `int** mergeIntervals(int** intervals, int intervalsSize, int* returnSize) {\n  if (intervalsSize == 0) { *returnSize = 0; return intervals; }\n  for (int i = 0; i < intervalsSize; i++) {\n    for (int j = i + 1; j < intervalsSize; j++) {\n      if (intervals[j][0] < intervals[i][0]) {\n        int* tmp = intervals[i]; intervals[i] = intervals[j]; intervals[j] = tmp;\n      }\n    }\n  }\n  int idx = 0;\n  for (int i = 1; i < intervalsSize; i++) {\n    if (intervals[i][0] <= intervals[idx][1]) {\n      if (intervals[i][1] > intervals[idx][1]) intervals[idx][1] = intervals[i][1];\n    } else {\n      idx++; intervals[idx] = intervals[i];\n    }\n  }\n  *returnSize = idx + 1;\n  return intervals;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  vector<vector<int>> mergeIntervals(vector<vector<int>>& intervals) {\n    return {};\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  vector<vector<int>> mergeIntervals(vector<vector<int>>& intervals) {\n    if (intervals.empty()) return {};\n    sort(intervals.begin(), intervals.end());\n    vector<vector<int>> res = {intervals[0]};\n    for (int i = 1; i < (int)intervals.size(); i++) {\n      if (intervals[i][0] <= res.back()[1]) res.back()[1] = max(res.back()[1], intervals[i][1]);\n      else res.push_back(intervals[i]);\n    }\n    return res;\n  }\n};`
      }
    },

    "c-29": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int numIslands(char[][] grid) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  private void sink(char[][] grid, int r, int c) {\n    if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] != '1') return;\n    grid[r][c] = '0';\n    sink(grid, r + 1, c); sink(grid, r - 1, c);\n    sink(grid, r, c + 1); sink(grid, r, c - 1);\n  }\n  public int numIslands(char[][] grid) {\n    int islands = 0;\n    for (int r = 0; r < grid.length; r++) {\n      for (int c = 0; c < grid[0].length; c++) {\n        if (grid[r][c] == '1') { islands++; sink(grid, r, c); }\n      }\n    }\n    return islands;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def numIslands(grid):\n    pass`,
        solutionCode: `def numIslands(grid):\n    if not grid:\n        return 0\n    rows = len(grid)\n    cols = len(grid[0])\n    islands = 0\n    def sink(r, c):\n        if r < 0 or c < 0 or r >= rows or c >= cols or grid[r][c] != "1":\n            return\n        grid[r][c] = "0"\n        sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == "1":\n                islands += 1\n                sink(r, c)\n    return islands`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int numIslands(char** grid, int gridSize, int* gridColSize) {\n  return 0;\n}`,
        solutionCode: `void sinkIsland(char** grid, int rows, int cols, int r, int c) {\n  if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] != '1') return;\n  grid[r][c] = '0';\n  sinkIsland(grid, rows, cols, r + 1, c); sinkIsland(grid, rows, cols, r - 1, c);\n  sinkIsland(grid, rows, cols, r, c + 1); sinkIsland(grid, rows, cols, r, c - 1);\n}\nint numIslands(char** grid, int gridSize, int* gridColSize) {\n  if (gridSize == 0) return 0;\n  int cols = gridColSize[0], islands = 0;\n  for (int r = 0; r < gridSize; r++) {\n    for (int c = 0; c < cols; c++) {\n      if (grid[r][c] == '1') { islands++; sinkIsland(grid, gridSize, cols, r, c); }\n    }\n  }\n  return islands;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int numIslands(vector<vector<char>>& grid) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  void sink(vector<vector<char>>& grid, int r, int c) {\n    if (r < 0 || c < 0 || r >= (int)grid.size() || c >= (int)grid[0].size() || grid[r][c] != '1') return;\n    grid[r][c] = '0';\n    sink(grid, r + 1, c); sink(grid, r - 1, c);\n    sink(grid, r, c + 1); sink(grid, r, c - 1);\n  }\n  int numIslands(vector<vector<char>>& grid) {\n    int islands = 0;\n    for (int r = 0; r < (int)grid.size(); r++) {\n      for (int c = 0; c < (int)grid[0].size(); c++) {\n        if (grid[r][c] == '1') { islands++; sink(grid, r, c); }\n      }\n    }\n    return islands;\n  }\n};`
      }
    },

    "c-30": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int shortestPath(int n, int[][] edges, int src, int dst) {\n    return -1;\n  }\n}`,
        solutionCode: `class Solution {\n  public int shortestPath(int n, int[][] edges, int src, int dst) {\n    if (src == dst) return 0;\n    List<List<Integer>> adj = new ArrayList<>();\n    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n    for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }\n    Set<Integer> vis = new HashSet<>();\n    Queue<int[]> q = new ArrayDeque<>();\n    vis.add(src); q.offer(new int[]{src, 0});\n    while (!q.isEmpty()) {\n      int[] cur = q.poll();\n      if (cur[0] == dst) return cur[1];\n      for (int nei : adj.get(cur[0])) {\n        if (!vis.contains(nei)) { vis.add(nei); q.offer(new int[]{nei, cur[1] + 1}); }\n      }\n    }\n    return -1;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def shortestPath(n, edges, src, dst):\n    pass`,
        solutionCode: `def shortestPath(n, edges, src, dst):\n    if src == dst:\n        return 0\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    visited = {src}\n    queue = [(src, 0)]\n    head = 0\n    while head < len(queue):\n        node, dist = queue[head]\n        head += 1\n        if node == dst:\n            return dist\n        for nei in adj[node]:\n            if nei not in visited:\n                visited.add(nei)\n                queue.append((nei, dist + 1))\n    return -1`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int shortestPath(int n, int** edges, int edgesSize, int src, int dst) {\n  return -1;\n}`,
        solutionCode: `int shortestPath(int n, int** edges, int edgesSize, int src, int dst) {\n  if (src == dst) return 0;\n  int visited[1005] = {0};\n  int qNode[1005], qDist[1005];\n  int head = 0, tail = 0;\n  visited[src] = 1; qNode[tail] = src; qDist[tail] = 0; tail++;\n  while (head < tail) {\n    int node = qNode[head], dist = qDist[head]; head++;\n    if (node == dst) return dist;\n    for (int i = 0; i < edgesSize; i++) {\n      int nei = -1;\n      if (edges[i][0] == node) nei = edges[i][1];\n      else if (edges[i][1] == node) nei = edges[i][0];\n      if (nei != -1 && !visited[nei]) {\n        visited[nei] = 1; qNode[tail] = nei; qDist[tail] = dist + 1; tail++;\n      }\n    }\n  }\n  return -1;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int shortestPath(int n, vector<vector<int>>& edges, int src, int dst) {\n    return -1;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int shortestPath(int n, vector<vector<int>>& edges, int src, int dst) {\n    if (src == dst) return 0;\n    vector<vector<int>> adj(n);\n    for (auto& e : edges) { adj[e[0]].push_back(e[1]); adj[e[1]].push_back(e[0]); }\n    vector<bool> vis(n, false);\n    queue<pair<int, int>> q;\n    vis[src] = true; q.push({src, 0});\n    while (!q.empty()) {\n      auto [node, dist] = q.front(); q.pop();\n      if (node == dst) return dist;\n      for (int nei : adj[node]) {\n        if (!vis[nei]) { vis[nei] = true; q.push({nei, dist + 1}); }\n      }\n    }\n    return -1;\n  }\n};`
      }
    },

    "c-31": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int climbStairs(int n) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int climbStairs(int n) {\n    if (n <= 2) return n;\n    int prev2 = 1, prev1 = 2;\n    for (int i = 3; i <= n; i++) {\n      int curr = prev1 + prev2;\n      prev2 = prev1;\n      prev1 = curr;\n    }\n    return prev1;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def climbStairs(n):\n    pass`,
        solutionCode: `def climbStairs(n):\n    if n <= 2:\n        return n\n    prev2 = 1\n    prev1 = 2\n    for i in range(3, n + 1):\n        curr = prev1 + prev2\n        prev2 = prev1\n        prev1 = curr\n    return prev1`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int climbStairs(int n) {\n  return 0;\n}`,
        solutionCode: `int climbStairs(int n) {\n  if (n <= 2) return n;\n  int prev2 = 1, prev1 = 2;\n  for (int i = 3; i <= n; i++) {\n    int curr = prev1 + prev2;\n    prev2 = prev1;\n    prev1 = curr;\n  }\n  return prev1;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int climbStairs(int n) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int climbStairs(int n) {\n    if (n <= 2) return n;\n    int prev2 = 1, prev1 = 2;\n    for (int i = 3; i <= n; i++) {\n      int curr = prev1 + prev2;\n      prev2 = prev1;\n      prev1 = curr;\n    }\n    return prev1;\n  }\n};`
      }
    },

    "c-32": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int minCostClimbingStairs(int[] cost) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int minCostClimbingStairs(int[] cost) {\n    int prev2 = 0, prev1 = 0;\n    for (int i = 2; i <= cost.length; i++) {\n      int curr = Math.min(prev1 + cost[i - 1], prev2 + cost[i - 2]);\n      prev2 = prev1;\n      prev1 = curr;\n    }\n    return prev1;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def minCostClimbingStairs(cost):\n    pass`,
        solutionCode: `def minCostClimbingStairs(cost):\n    prev2 = 0\n    prev1 = 0\n    for i in range(2, len(cost) + 1):\n        curr = min(prev1 + cost[i - 1], prev2 + cost[i - 2])\n        prev2 = prev1\n        prev1 = curr\n    return prev1`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int minCostClimbingStairs(int* cost, int costSize) {\n  return 0;\n}`,
        solutionCode: `int minCostClimbingStairs(int* cost, int costSize) {\n  int prev2 = 0, prev1 = 0;\n  for (int i = 2; i <= costSize; i++) {\n    int a = prev1 + cost[i - 1];\n    int b = prev2 + cost[i - 2];\n    int curr = a < b ? a : b;\n    prev2 = prev1;\n    prev1 = curr;\n  }\n  return prev1;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int minCostClimbingStairs(vector<int>& cost) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int minCostClimbingStairs(vector<int>& cost) {\n    int prev2 = 0, prev1 = 0;\n    for (int i = 2; i <= (int)cost.size(); i++) {\n      int curr = min(prev1 + cost[i - 1], prev2 + cost[i - 2]);\n      prev2 = prev1;\n      prev1 = curr;\n    }\n    return prev1;\n  }\n};`
      }
    },

    "c-33": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int rob(int[] nums) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int rob(int[] nums) {\n    int prev2 = 0, prev1 = 0;\n    for (int num : nums) {\n      int curr = Math.max(prev1, prev2 + num);\n      prev2 = prev1;\n      prev1 = curr;\n    }\n    return prev1;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def rob(nums):\n    pass`,
        solutionCode: `def rob(nums):\n    prev2 = 0\n    prev1 = 0\n    for num in nums:\n        curr = max(prev1, prev2 + num)\n        prev2 = prev1\n        prev1 = curr\n    return prev1`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int rob(int* nums, int numsSize) {\n  return 0;\n}`,
        solutionCode: `int rob(int* nums, int numsSize) {\n  int prev2 = 0, prev1 = 0;\n  for (int i = 0; i < numsSize; i++) {\n    int take = prev2 + nums[i];\n    int curr = prev1 > take ? prev1 : take;\n    prev2 = prev1;\n    prev1 = curr;\n  }\n  return prev1;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int rob(vector<int>& nums) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int rob(vector<int>& nums) {\n    int prev2 = 0, prev1 = 0;\n    for (int num : nums) {\n      int curr = max(prev1, prev2 + num);\n      prev2 = prev1;\n      prev1 = curr;\n    }\n    return prev1;\n  }\n};`
      }
    },

    "c-34": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int maxSubArray(int[] nums) {\n    return 0;\n  }\n}`,
        solutionCode: `class Solution {\n  public int maxSubArray(int[] nums) {\n    int curr = nums[0], best = nums[0];\n    for (int i = 1; i < nums.length; i++) {\n      curr = Math.max(nums[i], curr + nums[i]);\n      best = Math.max(best, curr);\n    }\n    return best;\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def maxSubArray(nums):\n    pass`,
        solutionCode: `def maxSubArray(nums):\n    curr = nums[0]\n    best = nums[0]\n    for i in range(1, len(nums)):\n        curr = max(nums[i], curr + nums[i])\n        best = max(best, curr)\n    return best`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int maxSubArray(int* nums, int numsSize) {\n  return 0;\n}`,
        solutionCode: `int maxSubArray(int* nums, int numsSize) {\n  int curr = nums[0], best = nums[0];\n  for (int i = 1; i < numsSize; i++) {\n    curr = nums[i] > (curr + nums[i]) ? nums[i] : (curr + nums[i]);\n    if (curr > best) best = curr;\n  }\n  return best;\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int maxSubArray(vector<int>& nums) {\n    return 0;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int maxSubArray(vector<int>& nums) {\n    int curr = nums[0], best = nums[0];\n    for (int i = 1; i < (int)nums.size(); i++) {\n      curr = max(nums[i], curr + nums[i]);\n      best = max(best, curr);\n    }\n    return best;\n  }\n};`
      }
    },

    "c-35": {
      java: {
        fileName: "Solution.java",
        starterCode: `class Solution {\n  public int coinChange(int[] coins, int amount) {\n    return -1;\n  }\n}`,
        solutionCode: `class Solution {\n  public int coinChange(int[] coins, int amount) {\n    int[] dp = new int[amount + 1];\n    Arrays.fill(dp, amount + 1);\n    dp[0] = 0;\n    for (int a = 1; a <= amount; a++) {\n      for (int c : coins) {\n        if (a >= c) dp[a] = Math.min(dp[a], 1 + dp[a - c]);\n      }\n    }\n    return dp[amount] > amount ? -1 : dp[amount];\n  }\n}`
      },
      python: {
        fileName: "solution.py",
        starterCode: `def coinChange(coins, amount):\n    pass`,
        solutionCode: `def coinChange(coins, amount):\n    dp = [amount + 1] * (amount + 1)\n    dp[0] = 0\n    for a in range(1, amount + 1):\n        for c in coins:\n            if a >= c:\n                dp[a] = min(dp[a], 1 + dp[a - c])\n    return -1 if dp[amount] > amount else dp[amount]`
      },
      c: {
        fileName: "solution.c",
        starterCode: `int coinChange(int* coins, int coinsSize, int amount) {\n  return -1;\n}`,
        solutionCode: `int coinChange(int* coins, int coinsSize, int amount) {\n  int* dp = (int*)malloc((amount + 1) * sizeof(int));\n  for (int i = 0; i <= amount; i++) dp[i] = amount + 1;\n  dp[0] = 0;\n  for (int a = 1; a <= amount; a++) {\n    for (int i = 0; i < coinsSize; i++) {\n      if (a >= coins[i] && 1 + dp[a - coins[i]] < dp[a]) dp[a] = 1 + dp[a - coins[i]];\n    }\n  }\n  return dp[amount] > amount ? -1 : dp[amount];\n}`
      },
      cpp: {
        fileName: "solution.cpp",
        starterCode: `class Solution {\npublic:\n  int coinChange(vector<int>& coins, int amount) {\n    return -1;\n  }\n};`,
        solutionCode: `class Solution {\npublic:\n  int coinChange(vector<int>& coins, int amount) {\n    vector<int> dp(amount + 1, amount + 1);\n    dp[0] = 0;\n    for (int a = 1; a <= amount; a++) {\n      for (int c : coins) {\n        if (a >= c) dp[a] = min(dp[a], 1 + dp[a - c]);\n      }\n    }\n    return dp[amount] > amount ? -1 : dp[amount];\n  }\n};`
      }
    }
  };

  // Derive idiomatic Logic Blueprint snippets for all 35 logic stations from the verified language packs!
  const LOGIC_CODE_BY_LANG = {};
  if (root.curriculum && Array.isArray(root.curriculum.LESSONS)) {
    root.curriculum.LESSONS.forEach((lesson) => {
      const chPack = CHALLENGE_CODE_BY_LANG[lesson.challenge.id];
      if (!chPack) return;
      LOGIC_CODE_BY_LANG[lesson.logic.id] = {
        java: chPack.java.solutionCode,
        python: chPack.python.solutionCode,
        c: chPack.c.solutionCode,
        cpp: chPack.cpp.solutionCode
      };
    });
  }

  root.langPacks = {
    LOGIC_CODE_BY_LANG,
    CHALLENGE_CODE_BY_LANG
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = root.langPacks;
  }
})(typeof window !== "undefined" ? window : globalThis);
