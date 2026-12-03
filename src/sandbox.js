(function (global) {
  "use strict";

  const root = (global.AlgoTower = global.AlgoTower || {});

  class ListNode {
    constructor(val = 0, next = null) {
      this.val = val;
      this.next = next;
    }
  }

  class TreeNode {
    constructor(val = 0, left = null, right = null) {
      this.val = val;
      this.left = left;
      this.right = right;
    }
  }

  function arrayToList(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    const dummy = new ListNode(0);
    let curr = dummy;
    for (const v of arr) {
      curr.next = new ListNode(v);
      curr = curr.next;
    }
    return dummy.next;
  }

  function listToArray(head, limit = 1000) {
    const out = [];
    let curr = head;
    let steps = 0;
    while (curr !== null && curr !== undefined) {
      if (steps++ > limit) {
        throw new Error("Cycle detected or list exceeded max length.");
      }
      out.push(curr.val);
      curr = curr.next;
    }
    return out;
  }

  function arrayToTree(arr) {
    if (!Array.isArray(arr) || arr.length === 0 || arr[0] === null) return null;
    const treeRoot = new TreeNode(arr[0]);
    const queue = [treeRoot];
    let i = 1;
    while (queue.length > 0 && i < arr.length) {
      const node = queue.shift();
      if (i < arr.length && arr[i] !== null && arr[i] !== undefined) {
        node.left = new TreeNode(arr[i]);
        queue.push(node.left);
      }
      i++;
      if (i < arr.length && arr[i] !== null && arr[i] !== undefined) {
        node.right = new TreeNode(arr[i]);
        queue.push(node.right);
      }
      i++;
    }
    return treeRoot;
  }

  function treeToArray(treeRoot) {
    if (!treeRoot) return [];
    const out = [];
    const queue = [treeRoot];
    while (queue.length > 0) {
      const node = queue.shift();
      if (node) {
        out.push(node.val);
        queue.push(node.left || null);
        queue.push(node.right || null);
      } else {
        out.push(null);
      }
    }
    while (out.length > 0 && out[out.length - 1] === null) out.pop();
    return out;
  }

  function deepClone(val) {
    if (Array.isArray(val)) return val.map(deepClone);
    if (val && typeof val === "object") {
      const copy = {};
      for (const k of Object.keys(val)) copy[k] = deepClone(val[k]);
      return copy;
    }
    return val;
  }

  function deepEqual(a, b) {
    if (Object.is(a, b)) return true;
    if (typeof a !== typeof b || a === null || b === null) return false;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (!deepEqual(a[i], b[i])) return false;
      }
      return true;
    }
    if (Array.isArray(a) || Array.isArray(b)) return false;
    if (typeof a === "object") {
      const ka = Object.keys(a);
      const kb = Object.keys(b);
      if (ka.length !== kb.length) return false;
      return ka.every((k) => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));
    }
    return false;
  }

  function formatVal(val) {
    try {
      return JSON.stringify(val);
    } catch {
      return String(val);
    }
  }

  // ==================== SHARED RUNTIME HELPERS ====================
  const RUNTIME_PRELUDE = `
    const Integer = { MIN_VALUE: -2147483648, MAX_VALUE: 2147483647, parseInt: (s) => parseInt(s, 10) };
    const INT_MIN = -2147483648;
    const INT_MAX = 2147483647;
    const NULL = null;
    const nullptr = null;
    const max = Math.max;
    const min = Math.min;
    const len = (x) => (x == null ? 0 : x.length !== undefined ? x.length : x.size !== undefined ? x.size : Object.keys(x).length);
    const strlen = (s) => (s ? s.length : 0);
    const strcmp = (a, b) => (a === b ? 0 : a < b ? -1 : 1);
    const atoi = (s) => parseInt(s, 10) || 0;
    const stoi = (s) => parseInt(s, 10) || 0;
    const __pyInt = (s) => parseInt(s, 10);
    const __pyBool = (x) => {
      if (!x) return false;
      if (Array.isArray(x) || typeof x === "string") return x.length > 0;
      if (x instanceof Set || x instanceof Map) return x.size > 0;
      if (typeof x === "object") return Object.keys(x).length > 0;
      return Boolean(x);
    };
    const malloc = (n) => new Array(Math.max(0, Math.min(20000, n || 0))).fill(0);
    const __pyRange = (a, b, step = 1) => {
      const start = b === undefined ? 0 : a;
      const stop = b === undefined ? a : b;
      const out = [];
      if (step > 0) for (let i = start; i < stop; i += step) out.push(i);
      else for (let i = start; i > stop; i += step) out.push(i);
      return out;
    };
    const __pyIn = (k, col) => {
      if (col instanceof Set || col instanceof Map) return col.has(k);
      if (Array.isArray(col) || typeof col === "string") return col.includes(k);
      return Object.prototype.hasOwnProperty.call(col, k);
    };
    const __pyGet = (obj, k, d = undefined) => (Object.prototype.hasOwnProperty.call(obj, k) ? obj[k] : d);
    const __pySort = (arr, keyFn) => arr.sort((a, b) => keyFn(a) - keyFn(b));
    const __pyMulArr = (val, n) => Array.from({ length: n }, () => (Array.isArray(val) ? val.slice() : val));
    class __JavaList extends Array {
      add(v) { this.push(v); return true; }
      get(i) { return this[i]; }
      remove(i) { return this.splice(i, 1)[0]; }
      size() { return this.length; }
      isEmpty() { return this.length === 0; }
      empty() { return this.length === 0; }
      contains(v) { return this.includes(v); }
      offer(v) { this.push(v); return true; }
      poll() { return this.shift(); }
      pop() { return Array.prototype.pop.call(this); }
      peek() { return this[this.length - 1]; }
      top() { return this[this.length - 1]; }
      front() { return this[0]; }
      back() { return this[this.length - 1]; }
      push_back(v) { this.push(v); }
      toArray() { return Array.from(this); }
    }
    const IntegerExt = { MIN_VALUE: -2147483648, MAX_VALUE: 2147483647, parseInt: (s) => parseInt(s, 10) };
    class __JavaMap extends Map {
      containsKey(k) { return this.has(k); }
      put(k, v) { this.set(k, v); }
      getOrDefault(k, d) { return this.has(k) ? this.get(k) : d; }
      size() { return this.size; }
    }
    class __JavaSet extends Set {
      contains(v) { return this.has(v); }
      insert(v) { return this.add(v); }
      count(v) { return this.has(v) ? 1 : 0; }
    }
    class __CppVec extends Array {
      size() { return this.length; }
      empty() { return this.length === 0; }
      push_back(v) { this.push(v); }
      back() { return this[this.length - 1]; }
      begin() { return 0; }
      end() { return this.length; }
    }
    class __CppQueue extends Array {
      empty() { return this.length === 0; }
      front() { return this[0]; }
      pop() { return this.shift(); }
    }
    class __CppStack extends Array {
      empty() { return this.length === 0; }
      top() { return this[this.length - 1]; }
    }
    const __cppSort = (v) => v.sort((a, b) => (Array.isArray(a) ? a[0] - b[0] : a - b));
    const __cppMap = () => new Proxy({}, {
      get(target, prop) {
        if (prop === "count") return (k) => Object.prototype.hasOwnProperty.call(target, k) ? 1 : 0;
        return Object.prototype.hasOwnProperty.call(target, prop) ? target[prop] : 0;
      }
    });
    const Arrays = {
      fill(arr, val) { arr.fill(val); },
      sort(arr, cmp) { arr.sort(cmp || ((a, b) => a - b)); }
    };
  `;

  // ==================== PYTHON TRANSPILER ====================
  function transpilePython(code) {
    const rawLines = code.replace(/\r\n/g, "\n").split("\n");
    const out = [];
    const indents = [0];
    const declaredVars = new Set();

    function convertExpr(expr) {
      let e = expr;
      // Strip inline comment outside quotes
      let inStr = null;
      let commentIdx = -1;
      for (let i = 0; i < e.length; i++) {
        const ch = e[i];
        if (inStr) {
          if (ch === "\\" && i + 1 < e.length) { i++; continue; }
          if (ch === inStr) inStr = null;
        } else {
          if (ch === '"' || ch === "'") inStr = ch;
          else if (ch === "#") { commentIdx = i; break; }
        }
      }
      if (commentIdx >= 0) e = e.slice(0, commentIdx);
      e = e.trim();
      if (!e) return "";

      e = e
        .replace(/\bTrue\b/g, "true")
        .replace(/\bFalse\b/g, "false")
        .replace(/\bNone\b/g, "null")
        .replace(/\bis\s+not\s+null\b/g, "!== null")
        .replace(/\bis\s+null\b/g, "=== null")
        .replace(/float\(\s*['"]-inf['"]\s*\)/g, "-Infinity")
        .replace(/float\(\s*['"]inf['"]\s*\)/g, "Infinity")
        .replace(/\bnot\s+in\b/g, "__NOT_IN__")
        .replace(/\band\b/g, "&&")
        .replace(/\bor\b/g, "||")
        .replace(/\bnot\s+/g, "!")
        .replace(/\.append\(/g, ".push(")
        .replace(/range\(/g, "__pyRange(");

      // Handle `[[] for _ in range(n)]` BEFORE `x in col`
      e = e.replace(/\[\[\]\s+for\s+\w+\s+in\s+__pyRange\(([^)]+)\)\]/g, "Array.from({length: $1}, () => [])");

      // Handle `x in col` / `x __NOT_IN__ col`
      e = e.replace(/(\w+)\s+__NOT_IN__\s+([A-Za-z0-9_.\[\]]+)/g, "!__pyIn($1, $2)");
      e = e.replace(/(\w+)\s+in\s+([A-Za-z0-9_.\[\]]+)/g, "__pyIn($1, $2)");

      // Handle integer division a // b or (hi - lo) // 2
      e = e.replace(
        /(\([^()]+\)|[A-Za-z0-9_.\[\]]+)\s*\/\/\s*(\([^()]+\)|[A-Za-z0-9_.\[\]]+)/g,
        "Math.floor(($1) / ($2))"
      );

      // Handle `.get(k, d)` on plain objects
      e = e.replace(/([A-Za-z_]\w*)\.get\(/g, "__pyGet($1, ");

      // Handle `arr[-1]` and `arr[-2]`
      e = e.replace(/([A-Za-z_]\w*)\[-1\]/g, "$1[$1.length - 1]");
      e = e.replace(/([A-Za-z_]\w*)\[-2\]/g, "$1[$1.length - 2]");
      e = e.replace(/\bint\(/g, "__pyInt(");
      e = e.replace(/^([A-Za-z_]\w*)\s+&&\s+/g, "__pyBool($1) && ");
      e = e.replace(/^!([A-Za-z_]\w*)$/g, "!__pyBool($1)");
      e = e.replace(/^!([A-Za-z_]\w*)(\s*(?:\|\||&&))/g, "!__pyBool($1)$2");
      e = e.replace(/^([A-Za-z_]\w*)$/g, (m) => m);

      // Handle `[expr] * size` (only list literals, never array indexing like `st[idx] * 2`)
      e = e.replace(/(?<![A-Za-z0-9_$\]])\[([^\[\]]+)\]\s*\*\s*\(([^()]+)\)/g, "__pyMulArr($1, ($2))");
      e = e.replace(/(?<![A-Za-z0-9_$\]])\[([^\[\]]+)\]\s*\*\s*([A-Za-z0-9_+\-\s]+)/g, "__pyMulArr($1, $2)");

      // Handle `.sort(key=lambda x: x[0])`
      e = e.replace(/([A-Za-z_]\w*)\.sort\(\s*key\s*=\s*lambda\s+(\w+)\s*:\s*([^)]+)\)/g, "__pySort($1, ($2) => $3)");

      // Handle ternary `A if COND else B`
      const tern = e.match(/^(.+?)\s+if\s+(.+?)\s+else\s+(.+)$/);
      if (tern) {
        e = `(${tern[2]}) ? (${tern[1]}) : (${tern[3]})`;
      }

      // Handle Python tuple literals `(a, b)` (not preceded by identifier/func name) -> `[a, b]`
      e = convertPyTuples(e);

      // Handle `{src}` set literal -> `new Set([src])` (when not dict `k: v`)
      e = e.replace(/^\s*\{([^}:]+)\}\s*$/, "new Set([$1])");
      e = e.replace(/\bset\(\)/g, "new Set()");

      return e;
    }

    function convertPyTuples(str) {
      let res = "";
      let i = 0;
      while (i < str.length) {
        if (str[i] === "(") {
          const prev = i > 0 ? str[i - 1] : " ";
          const isCall = /[A-Za-z0-9_.)\]]/.test(prev);
          if (!isCall) {
            // Find matching ')'
            let depth = 1;
            let j = i + 1;
            let hasTopComma = false;
            while (j < str.length && depth > 0) {
              if (str[j] === "(") depth++;
              else if (str[j] === ")") depth--;
              else if (str[j] === "," && depth === 1) hasTopComma = true;
              j++;
            }
            if (depth === 0 && hasTopComma) {
              const inner = convertPyTuples(str.slice(i + 1, j - 1));
              res += `[${inner}]`;
              i = j;
              continue;
            }
          }
        }
        res += str[i];
        i++;
      }
      return res;
    }

    for (let raw of rawLines) {
      const trimmed = raw.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;

      const indent = raw.match(/^\s*/)[0].length;
      while (indent < indents[indents.length - 1]) {
        indents.pop();
        out.push("}");
      }

      if (/^def\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*:/.test(trimmed)) {
        const m = trimmed.match(/^def\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*:/);
        const params = m[2].split(",").map((p) => p.trim()).filter(Boolean);
        params.forEach((p) => declaredVars.add(p));
        out.push(`function ${m[1]}(${params.join(", ")}) {`);
        indents.push(indent + 4);
        continue;
      }

      if (trimmed === "pass") {
        continue;
      }

      if (/^elif\s+(.+):$/.test(trimmed)) {
        const cond = convertExpr(trimmed.slice(5, -1));
        out.push(`else if (${cond}) {`);
        indents.push(indent + 4);
        continue;
      }

      if (trimmed === "else:") {
        out.push("else {");
        indents.push(indent + 4);
        continue;
      }

      if (/^if\s+(.+):$/.test(trimmed)) {
        const cond = convertExpr(trimmed.slice(3, -1));
        out.push(`if (${cond}) {`);
        indents.push(indent + 4);
        continue;
      }

      if (/^while\s+(.+):$/.test(trimmed)) {
        const cond = convertExpr(trimmed.slice(6, -1));
        out.push(`while (${cond}) {`);
        indents.push(indent + 4);
        continue;
      }

      if (/^for\s+(.+?)\s+in\s+(.+):$/.test(trimmed)) {
        const m = trimmed.match(/^for\s+(.+?)\s+in\s+(.+):$/);
        const target = m[1].trim();
        const iter = convertExpr(m[2]);
        const lhs = target.includes(",") ? `[${target}]` : target;
        out.push(`for (const ${lhs} of ${iter}) {`);
        indents.push(indent + 4);
        continue;
      }

      // Support semicolon-separated single-line Python statements like `sink(a); sink(b)`
      const stmts = trimmed.split(";").map((s) => s.trim()).filter(Boolean);
      for (const st of stmts) {
        if (st.startsWith("return ")) {
          out.push(`return ${convertExpr(st.slice(7))};`);
        } else if (st === "return") {
          out.push("return;");
        } else if (/^([A-Za-z_]\w*)\s*,\s*([A-Za-z_]\w*)\s*=\s*(.+)$/.test(st)) {
          const m = st.match(/^([A-Za-z_]\w*)\s*,\s*([A-Za-z_]\w*)\s*=\s*(.+)$/);
          const rhs = convertExpr(m[3]);
          if (rhs.startsWith("(") || rhs.startsWith("[")) {
            out.push(`var [${m[1]}, ${m[2]}] = ${rhs.replace(/^\((.+)\)$/, "[$1]")};`);
          } else {
            out.push(`var [${m[1]}, ${m[2]}] = ${rhs};`);
          }
          declaredVars.add(m[1]);
          declaredVars.add(m[2]);
        } else if (/^([A-Za-z_]\w*)\s*=\s*(.+)$/.test(st)) {
          const m = st.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/);
          const lhs = m[1];
          const rhs = convertExpr(m[2]);
          if (!declaredVars.has(lhs)) {
            declaredVars.add(lhs);
            out.push(`var ${lhs} = ${rhs};`);
          } else {
            out.push(`${lhs} = ${rhs};`);
          }
        } else {
          out.push(`${convertExpr(st)};`);
        }
      }
    }

    while (indents.length > 1) {
      indents.pop();
      out.push("}");
    }
    return out.join("\n");
  }

  // ==================== JAVA TRANSPILER ====================
  function transpileJava(code) {
    let s = code.replace(/\r\n/g, "\n");
    // Remove imports and outer class Solution wrapper
    s = s.replace(/^\s*import\s+[^;]+;\s*$/gm, "");
    s = s.replace(/^\s*(public\s+)?class\s+Solution\s*\{/, "");
    s = s.replace(/\}\s*$/, "");

    // Method declarations: (public|private|protected)? (static)? <ReturnType> name(params)
    s = s.replace(
      /(?:public|private|protected)?\s*(?:static\s+)?(?:[\w<>[\]]+\s+)+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*\{/g,
      (_, name, params) => {
        const cleanParams = params
          .split(",")
          .map((p) => p.trim())
          .filter(Boolean)
          .map((p) => p.split(/\s+/).pop().replace(/\[\]/g, ""))
          .join(", ");
        return `function ${name}(${cleanParams}) {`;
      }
    );

    // Enhanced for-loops: for (Type var : col)
    s = s.replace(/for\s*\(\s*[\w<>[\]]+\s+(\w+)\s*:\s*([^)]+)\)/g, "for (const $1 of $2)");

    // Collections & Array creations
    s = s
      .replace(/new\s+(?:HashMap|Map)<[^>]*>\s*\(\)/g, "new __JavaMap()")
      .replace(/new\s+(?:HashSet|Set)<[^>]*>\s*\(\)/g, "new __JavaSet()")
      .replace(/new\s+(?:ArrayList|List|Stack|ArrayDeque|LinkedList)<[^>]*>\s*\(\)/g, "new __JavaList()")
      .replace(/\.toArray\(new\s+int\[0\]\[\]\)/g, ".toArray()")
      .replace(/new\s+int\[\]\s*\{([^}]*)\}/g, "[$1]")
      .replace(/new\s+int\[\]\[\]\s*\{\s*\}/g, "[]")
      .replace(/new\s+int\[([^\]]+)\]/g, "new Array($1).fill(0)")
      .replace(/\.toCharArray\(\)/g, ".split('')")
      .replace(/\.length\(\)/g, ".length");

    // String `.equals(x)` -> `=== x`
    s = s.replace(/([A-Za-z_]\w*)\.equals\(([^)]+)\)/g, "($1 === $2)");
    // Java variable declarations (Map<..> x = ..., int[] x = ..., int x = 0, y = 1;)
    s = s.replace(
      /\b(?:Map|HashMap|Set|HashSet|List|ArrayList|Stack|Queue|Deque|ArrayDeque)<[^>]+(?:<[^>]+>)*>\s+/g,
      "let "
    );
    s = s.replace(/\b(?:int|long|double|float|boolean|char|String|ListNode|TreeNode)(?:\[\])*\s+(?=[A-Za-z_])/g, "let ");

    // Java lambda arrows `(a, b) -> expr` -> `(a, b) => expr`
    s = s.replace(/\s*->\s*/g, " => ");

    // Character literals `'1'` -> `"1"` are already valid JS strings
    // Integer division `(hi - lo) / 2` -> `Math.trunc((hi - lo) / 2)` for `mid`
    s = s.replace(/lo \+ \(hi - lo\) \/ 2/g, "lo + Math.floor((hi - lo) / 2)");
    s = s.replace(/\(\s*lo \+ hi\s*\)\s*\/\s*2/g, "Math.floor((lo + hi) / 2)");

    return s;
  }

  // ==================== C TRANSPILER ====================
  function transpileC(code) {
    let s = code.replace(/\r\n/g, "\n");
    s = s.replace(/^\s*#include\s+[^\n]+$/gm, "");
    s = s.replace(/->/g, ".");
    s = s.replace(/\(unsigned char\)/g, "");
    s = s.replace(/\(\s*(?:int\*|char\*|int\*\*|char\*\*|void\*)\s*\)/g, "");
    s = s.replace(/\*sizeof\([^)]+\)/g, "");
    s = s.replace(/sizeof\([^)]+\)/g, "1");

    // Function definitions: [struct] RetType[*]* fnName(params) {
    s = s.replace(
      /(?:^|\n)\s*(?:struct\s+\w+\s*\*+|int\*+|char\*+|bool|void|int|long)\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*\{/g,
      (_, name, params) => {
        const cleanParams = params
          .split(",")
          .map((p) => p.trim())
          .filter(Boolean)
          .map((p) => p.replace(/\*/g, " ").trim().split(/\s+/).pop())
          .join(", ");
        return `\nfunction ${name}(${cleanParams}) {`;
      }
    );

    // Fixed array declarations: `int freq[256] = {0};` -> `let freq = new Array(256).fill(0);`
    s = s.replace(
      /\b(?:int|char|bool)\s+([A-Za-z_]\w*)\[(\d+)\](?:\[\d+\])?\s*=\s*\{0\}\s*;/g,
      "let $1 = new Array($2).fill(0);"
    );
    s = s.replace(
      /\b(?:int|char)\s+([A-Za-z_]\w*)\[(\d+)\]\s*,\s*([A-Za-z_]\w*)\[(\d+)\]\s*;/g,
      "let $1 = new Array($2).fill(0), $3 = new Array($4).fill(0);"
    );

    // `*returnSize = expr;` -> `returnSize.value = expr;`
    s = s.replace(/\*returnSize\s*=/g, "returnSize.value =");

    // `s[i]` string char comparisons work in JS (`charCodeAt` only needed when indexing `freq[...]`)
    s = s.replace(
      /\bfreq\[((?:[^\[\]]+|\[[^\[\]]+\])+)\]/g,
      "freq[(typeof ($1) === 'string' ? ($1).charCodeAt(0) : ($1))]"
    );

    // Variable declarations
    s = s.replace(/\bstruct\s+(?:ListNode|TreeNode)\s*\*+\s*/g, "let ");
    s = s.replace(/\b(?:const\s+)?(?:int|char|bool|long|size_t)\s*\*+\s*/g, "let ");
    s = s.replace(/\b(?:int|char|bool|long)\s+(?=[A-Za-z_])/g, "let ");

    // Midpoint division
    s = s.replace(/lo \+ \(hi - lo\) \/ 2/g, "lo + Math.floor((hi - lo) / 2)");

    return s;
  }

  // ==================== C++ TRANSPILER ====================
  function transpileCpp(code) {
    let s = code.replace(/\r\n/g, "\n");
    s = s.replace(/^\s*#include\s+[^\n]+$/gm, "");
    s = s.replace(/^\s*using\s+namespace\s+std\s*;\s*$/gm, "");
    s = s.replace(/^\s*class\s+Solution\s*\{\s*(?:public\s*:)?/, "");
    s = s.replace(/\};\s*$/, "");
    s = s.replace(/->/g, ".");
    s = s.replace(/\(int\)/g, "");

    // Methods
    s = s.replace(
      /(?:^|\n)\s*(?:vector<[^>]+(?:<[^>]+>)*>|ListNode\*|TreeNode\*|string|bool|void|int|long)\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*\{/g,
      (_, name, params) => {
        const cleanParams = params
          .split(",")
          .map((p) => p.trim())
          .filter(Boolean)
          .map((p) => p.replace(/[&*]/g, " ").trim().split(/\s+/).pop())
          .join(", ");
        return `\nfunction ${name}(${cleanParams}) {`;
      }
    );

    // Range-based for: `for (auto& e : edges)` / `for (const string& op : ops)`
    s = s.replace(/for\s*\(\s*(?:const\s+)?(?:auto|int|char|string)[&\s]+(\w+)\s*:\s*([^)]+)\)/g, "for (const $1 of $2)");

    // `auto [node, dist] = q.front();`
    s = s.replace(/auto\s*\[([^\]]+)\]\s*=/g, "const [$1] =");

    // STL container declarations & initializers (handles nested <...> templates)
    s = s.replace(/unordered_map<(?:[^<>]|<[^>]*>)+>\s+(\w+)\s*;/g, "let $1 = __cppMap();");
    s = s.replace(/unordered_set<(?:[^<>]|<[^>]*>)+>\s+(\w+)\s*;/g, "let $1 = new __JavaSet();");
    s = s.replace(/stack<(?:[^<>]|<[^>]*>)+>\s+(\w+)\s*;/g, "let $1 = new __CppStack();");
    s = s.replace(/queue<(?:[^<>]|<[^>]*>)+>\s+(\w+)\s*;/g, "let $1 = new __CppQueue();");
    s = s.replace(/const\s+string&\s+/g, "");
    s = s.replace(
      /vector<vector<int>>\s+(\w+)\s*\(([^)]+)\)\s*;/g,
      "let $1 = Array.from({length: $2}, () => []);"
    );
    s = s.replace(
      /vector<(?:int|bool)>\s+(\w+)\s*\(\s*([^,)]+)\s*,\s*([^)]+)\s*\)\s*;/g,
      "let $1 = new __CppVec($2).fill($3);"
    );
    s = s.replace(/vector<vector<int>>\s+(\w+)\s*=\s*\{([^;]+)\}\s*;/g, "let $1 = new __CppVec($2);");
    s = s.replace(/vector<(?:[^<>]|<[^>]*>)+>\s+(\w+)\s*;/g, "let $1 = [];");
    s = s.replace(/vector<(?:[^<>]|<[^>]*>)+>\s+/g, "let ");

    // Standard array/string STL methods mapped cleanly for plain JS arguments too
    s = s.replace(/\.size\(\)/g, ".length");
    s = s.replace(/\.empty\(\)/g, ".length === 0");
    s = s.replace(/!\s*([A-Za-z_]\w*)\.length === 0/g, "($1.length !== 0)");
    s = s.replace(/\.push_back\(/g, ".push(");
    s = s.replace(/\.pop_back\(\)/g, ".pop()");
    s = s.replace(/([A-Za-z_]\w*)\.back\(\)/g, "$1[$1.length - 1]");

    // `q.push({src, 0})` -> `q.push([src, 0])` and `return {a, b}` -> `return [a, b]`
    s = s.replace(/\.push\(\{([^}]+)\}\)/g, ".push([$1])");
    s = s.replace(/return\s*\{\s*\}/g, "return []");
    s = s.replace(/return\s*\{([^;{}]+)\}\s*;/g, "return [$1];");

    // `sort(v.begin(), v.end())`
    s = s.replace(/sort\(\s*(\w+)\.begin\(\)\s*,\s*\1\.end\(\)\s*\)/g, "__cppSort($1)");

    // Other variable declarations
    s = s.replace(/\b(?:ListNode|TreeNode)\s*\*+\s*/g, "let ");
    s = s.replace(/\b(?:int|char|bool|long|string|auto)\s+(?=[A-Za-z_])/g, "let ");
    s = s.replace(/lo \+ \(hi - lo\) \/ 2/g, "lo + Math.floor((hi - lo) / 2)");

    return s;
  }

  function transpileByLanguage(lang, code) {
    switch (lang) {
      case "python":
        return transpilePython(code);
      case "java":
        return transpileJava(code);
      case "c":
        return transpileC(code);
      case "cpp":
        return transpileCpp(code);
      default:
        return code;
    }
  }

  function evaluateSolution(challenge, code, lang = "js") {
    const jsBody = transpileByLanguage(lang, code);
    let userFn = null;

    try {
      const factory = new Function(
        "ListNode",
        "TreeNode",
        `"use strict";\n${RUNTIME_PRELUDE}\n${jsBody}\n; return typeof ${challenge.fnName} === "function" ? ${challenge.fnName} : null;`
      );
      userFn = factory(ListNode, TreeNode);
    } catch (err) {
      return {
        compiled: false,
        allPassed: false,
        error: `${lang.toUpperCase()} Compile/Syntax Error: ${err.message}`,
        results: []
      };
    }

    if (typeof userFn !== "function") {
      return {
        compiled: false,
        allPassed: false,
        error: `Function "${challenge.fnName}" not found in your ${lang.toUpperCase()} code.`,
        results: []
      };
    }

    const results = [];
    let passedCount = 0;

    for (let i = 0; i < challenge.tests.length; i++) {
      const test = challenge.tests[i];
      const rawArgs = deepClone(test.args);
      const execArgs = rawArgs.map((arg, idx) => {
        if (idx === 0 && challenge.inputType === "list") return arrayToList(arg);
        if (idx === 0 && challenge.inputType === "tree") return arrayToTree(arg);
        return arg;
      });

      const t0 = performance.now();
      try {
        let actual;
        if (lang === "c") {
          actual = invokeCAdapter(challenge.fnName, userFn, execArgs);
        } else {
          actual = userFn(...execArgs);
        }

        if (challenge.outputType === "list") {
          actual = listToArray(actual);
        } else if (challenge.outputType === "tree") {
          actual = treeToArray(actual);
        } else if (actual && typeof actual.toArray === "function") {
          actual = actual.toArray();
        } else if (Array.isArray(actual) && actual.constructor && actual.constructor.name === "__CppVec") {
          actual = Array.from(actual);
        }

        const elapsedMs = (performance.now() - t0).toFixed(2);
        const passed = deepEqual(actual, test.expected);
        if (passed) passedCount++;
        results.push({
          index: i + 1,
          label: test.label || `Case ${i + 1}`,
          hidden: Boolean(test.hidden),
          passed,
          elapsedMs,
          inputStr: test.hidden ? "(Hidden edge case)" : rawArgs.map(formatVal).join(", "),
          expectedStr: test.hidden && !passed ? "(Hidden)" : formatVal(test.expected),
          actualStr: formatVal(actual),
          error: null
        });
      } catch (err) {
        results.push({
          index: i + 1,
          label: test.label || `Case ${i + 1}`,
          hidden: Boolean(test.hidden),
          passed: false,
          elapsedMs: (performance.now() - t0).toFixed(2),
          inputStr: test.hidden ? "(Hidden edge case)" : rawArgs.map(formatVal).join(", "),
          expectedStr: formatVal(test.expected),
          actualStr: "Runtime Error",
          error: err.message
        });
      }
    }

    return {
      compiled: true,
      allPassed: passedCount === challenge.tests.length,
      passedCount,
      totalCount: challenge.tests.length,
      error: null,
      results
    };
  }

  function invokeCAdapter(fnName, fn, args) {
    const retSize = { value: 0 };
    switch (fnName) {
      case "runningSum":
      case "dailyTemperatures": {
        const res = fn(args[0], args[0].length, retSize);
        return Array.isArray(res) ? res.slice(0, retSize.value) : [];
      }
      case "sortedTwoSum":
      case "twoSum": {
        const res = fn(args[0], args[0].length, args[1], retSize);
        return Array.isArray(res) ? res.slice(0, retSize.value) : [];
      }
      case "reverseArray":
      case "moveZeroes":
        fn(args[0], args[0].length);
        return args[0];
      case "findMax":
      case "removeDuplicates":
      case "findPeakElement":
      case "maxProfit":
      case "minCostClimbingStairs":
      case "rob":
      case "maxSubArray":
      case "calPoints":
        return fn(args[0], args[0].length);
      case "containsDuplicate":
      case "canJump":
        return Boolean(fn(args[0], args[0].length));
      case "maxSubarraySum":
      case "binarySearch":
      case "searchInsert":
      case "coinChange":
        return fn(args[0], args[0].length, args[1]);
      case "isPalindrome":
      case "isAnagram":
      case "isValidBrackets":
        return Boolean(fn(...args));
      case "firstUniqChar":
      case "listSum":
      case "reverseList":
      case "tribonacci":
      case "maxDepth":
      case "invertTree":
      case "treeMax":
      case "climbStairs":
        return fn(args[0]);
      case "hasPathSum":
        return Boolean(fn(args[0], args[1]));
      case "numIslands": {
        const grid = args[0];
        const colSizes = grid.map((r) => r.length);
        return fn(grid, grid.length, colSizes);
      }
      case "shortestPath":
        return fn(args[0], args[1], args[1].length, args[2], args[3]);
      case "mergeIntervals": {
        const res = fn(args[0], args[0].length, retSize);
        return Array.isArray(res) ? res.slice(0, retSize.value) : [];
      }
      default:
        return fn(...args);
    }
  }

  root.sandbox = {
    ListNode,
    TreeNode,
    arrayToList,
    listToArray,
    arrayToTree,
    deepEqual,
    transpileByLanguage,
    evaluateSolution
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = root.sandbox;
  }
})(typeof window !== "undefined" ? window : globalThis);
