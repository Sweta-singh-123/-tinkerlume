/* A tiny runner for the beginner Java used in lessons. It never uses eval.
   Handles: int/String/boolean, int[]/String[], maths, comparisons, if/else, for, while,
   static methods with return, System.out.println/print, .length and .toUpperCase().
   JavaMini.run(lines) -> { steps: [{line, vars, out}], output, error, errorLine } */
(function (root) {
  const TYPES = ["int", "String", "boolean", "void", "ArrayList"];
  const PREC = [["||"], ["&&"], ["==", "!="], ["<", ">", "<=", ">="], ["+", "-"], ["*", "/", "%"]];

  function lex(lines) {
    const out = [];
    lines.forEach((text, line) => {
      const re = /\s*(\/\/.*|"[^"]*"|\d+|[A-Za-z_]\w*|\+\+|--|\+=|-=|\*=|\/=|==|!=|<=|>=|&&|\|\||\S)/g;
      let m;
      while ((m = re.exec(text))) if (!m[1].startsWith("//")) out.push({ t: m[1], line });
    });
    return out;
  }

  function parse(tokens) {
    let i = 0;
    const methods = {};
    const peek = (k = 0) => (tokens[i + k] ? tokens[i + k].t : undefined);
    const lineNow = () => (tokens[i] || tokens[tokens.length - 1] || { line: 0 }).line;
    const fail = (msg) => { const e = new Error(msg); e.line = (tokens[i - 1] || tokens[i] || { line: 0 }).line; throw e; };
    const next = () => (i < tokens.length ? tokens[i++].t : fail("the code stops too early"));
    const eat = (t) => (peek() === t ? (i++, true) : false);
    const need = (t) => { if (!eat(t)) fail(`missing ${t}`); };
    const name = () => { const t = next(); if (!/^[A-Za-z_]\w*$/.test(t)) fail(`expected a name, found ${t}`); return t; };
    const list = (close) => { const a = []; if (!eat(close)) { do a.push(expr()); while (eat(",")); need(close); } return a; };

    function expr() {
      const a = binary(0);
      if (!eat("?")) return a;
      const yes = expr(); need(":");
      return { k: "pick", a, yes, no: expr() };
    }
    function binary(level) {
      if (level === PREC.length) return unary();
      let a = binary(level + 1);
      while (PREC[level].includes(peek())) { const op = next(); a = { k: "bin", op, a, b: binary(level + 1) }; }
      return a;
    }
    const generics = () => { if (eat("<")) while (next() !== ">"); };
    const brackets = () => { while (eat("[")) need("]"); };
    function unary() {
      if (eat("!")) return { k: "not", a: unary() };
      if (eat("-")) return { k: "neg", a: unary() };
      let a = primary();
      for (;;) {
        if (eat("[")) { a = { k: "at", a, i: expr() }; need("]"); }
        else if (eat(".")) { const prop = name(); a = { k: "prop", a, prop, args: eat("(") ? list(")") : [] }; }
        else return a;
      }
    }
    function primary() {
      const t = next();
      if (t[0] === '"') return { k: "lit", v: t.slice(1, -1) };
      if (/^\d+$/.test(t)) return { k: "lit", v: Number(t) };
      if (t === "true" || t === "false") return { k: "lit", v: t === "true" };
      if (t === "(") { const e = expr(); need(")"); return e; }
      if (t === "{") return { k: "array", items: list("}") };
      if (t === "new") { if (name() !== "ArrayList") fail("only ArrayList can be built here"); generics(); need("("); need(")"); return { k: "list" }; }
      if (!/^[A-Za-z_]\w*$/.test(t)) fail(`unexpected ${t}`);
      if (eat("(")) return { k: "call", name: t, args: list(")") };
      return { k: "var", name: t };
    }
    function simple() { // a statement without its ;
      const line = lineNow();
      if (peek() === "System") {
        next(); need("."); need("out"); need(".");
        const fn = name(); if (fn !== "println" && fn !== "print") fail(`unknown ${fn}`);
        need("(");
        const value = peek() === ")" ? null : expr();
        need(")");
        return { k: "print", value, newline: fn === "println", line };
      }
      if (TYPES.includes(peek())) {
        next(); generics(); brackets();
        const n = name();
        return { k: "set", declare: true, name: n, value: eat("=") ? expr() : null, line };
      }
      const n = name();
      if (eat("(")) return { k: "do", value: { k: "call", name: n, args: list(")") }, line };
      if (eat(".")) { const prop = name(); need("("); return { k: "do", value: { k: "prop", a: { k: "var", name: n }, prop, args: list(")") }, line }; }
      let index = null;
      if (eat("[")) { index = expr(); need("]"); }
      const op = next();
      if (op === "++" || op === "--") return { k: "set", name: n, index, op: op[0], value: { k: "lit", v: 1 }, line };
      if (!["=", "+=", "-=", "*=", "/="].includes(op)) fail("this line isn't complete");
      return { k: "set", name: n, index, op: op === "=" ? null : op[0], value: expr(), line };
    }
    function statement() {
      const line = lineNow();
      if (eat("{")) { const body = []; while (!eat("}")) body.push(statement()); return { k: "block", body, line }; }
      if (eat("if")) {
        need("("); const test = expr(); need(")");
        const then = statement();
        return { k: "if", test, then, other: eat("else") ? statement() : null, line };
      }
      if (eat("while")) { need("("); const test = expr(); need(")"); return { k: "loop", test, body: statement(), line }; }
      if (eat("break")) { need(";"); return { k: "jump", jump: "break", line }; }
      if (eat("continue")) { need(";"); return { k: "jump", jump: "continue", line }; }
      if (eat("for")) {
        need("(");
        const at = i; next(); brackets();
        if (peek(1) === ":") { const n = name(); need(":"); const over = expr(); need(")"); return { k: "each", name: n, over, body: statement(), line }; }
        i = at;
        const init = simple(); need(";"); const test = expr(); need(";"); const step = simple(); need(")");
        return { k: "loop", init, test, step, body: statement(), line };
      }
      if (eat("return")) { const value = peek() === ";" ? null : expr(); need(";"); return { k: "return", value, line }; }
      const s = simple(); need(";"); return s;
    }
    const main = [];
    while (i < tokens.length) {
      if (eat("static")) {
        next(); const n = name(); need("(");
        const params = [];
        if (!eat(")")) { do { next(); if (eat("[")) need("]"); params.push(name()); } while (eat(",")); need(")"); }
        methods[n] = { params, body: statement() };
      } else main.push(statement());
    }
    return { main, methods };
  }

  function run(lines) {
    const steps = [];
    let output = "", line = 0, count = 0;
    const fail = (msg) => { const e = new Error(msg); e.line = line; throw e; };
    try {
      const { main, methods } = parse(lex(lines));
      const show = (v) => (Array.isArray(v) ? (v.isList ? `[${v.join(", ")}]` : "[array]") : String(v));
      const trace = (vars) => {
        if (++count > 200) fail("the loop never stops");
        const snap = {};
        for (const [k, v] of Object.entries(vars)) snap[k] = Array.isArray(v) ? `{ ${v.join(", ")} }` : typeof v === "string" ? `"${v}"` : String(v);
        steps.push({ line, vars: snap, out: output });
      };
      const has = (vars, n) => Object.prototype.hasOwnProperty.call(vars, n);
      function value(e, vars) {
        if (e.k === "lit") return e.v;
        if (e.k === "var") return has(vars, e.name) ? vars[e.name] : fail(`${e.name} has no box yet`);
        if (e.k === "array") return e.items.map((x) => value(x, vars));
        if (e.k === "not") return !value(e.a, vars);
        if (e.k === "neg") return -value(e.a, vars);
        if (e.k === "at") {
          const a = value(e.a, vars), k = value(e.i, vars);
          return k >= 0 && k < a.length ? a[k] : fail(`there is no position ${k}`);
        }
        if (e.k === "list") { const a = []; a.isList = true; return a; }
        if (e.k === "pick") return value(e.a, vars) ? value(e.yes, vars) : value(e.no, vars);
        if (e.k === "prop") {
          const x = e.args.map((arg) => value(arg, vars));
          const a = value(e.a, vars), p = e.prop;
          const inside = (k) => (k >= 0 && k < a.length ? k : fail(`there is no position ${k}`));
          if (p === "length") return a.length;
          if (Array.isArray(a)) {
            if (p === "size") return a.length;
            if (p === "add") { x.length > 1 ? a.splice(x[0], 0, x[1]) : a.push(x[0]); return true; }
            if (p === "get") return a[inside(x[0])];
            if (p === "set") { a[inside(x[0])] = x[1]; return x[1]; }
            if (p === "remove") return a.splice(inside(x[0]), 1)[0];
            if (p === "contains") return a.includes(x[0]);
          } else {
            if (p === "toUpperCase") return String(a).toUpperCase();
            if (p === "toLowerCase") return String(a).toLowerCase();
            if (p === "charAt") return a[inside(x[0])];
            if (p === "substring") return a.substring(x[0], x[1]);
            if (p === "indexOf") return a.indexOf(x[0]);
            if (p === "contains") return a.includes(x[0]);
            if (p === "equals") return a === x[0];
          }
          return fail(`unknown ${p}`);
        }
        if (e.k === "call") {
          const m = Object.prototype.hasOwnProperty.call(methods, e.name) ? methods[e.name] : fail(`there is no method ${e.name}`);
          const local = {};
          m.params.forEach((p, k) => (local[p] = value(e.args[k], vars)));
          const back = line, result = exec(m.body, local);
          line = back;
          return result ? result.value : undefined;
        }
        const a = value(e.a, vars);
        if (e.op === "&&") return a && value(e.b, vars);
        if (e.op === "||") return a || value(e.b, vars);
        const b = value(e.b, vars);
        if ((e.op === "/" || e.op === "%") && b === 0) fail("you can't divide by zero");
        return calc(e.op, a, b);
      }
      const calc = (op, a, b) => ({ "+": () => a + b, "-": () => a - b, "*": () => a * b, "/": () => Math.trunc(a / b), "%": () => a % b,
        "==": () => a === b, "!=": () => a !== b, "<": () => a < b, ">": () => a > b, "<=": () => a <= b, ">=": () => a >= b }[op]());
      function exec(s, vars) { // returns {value} once a return is reached
        line = s.line;
        if (s.k === "block") { for (const x of s.body) { const r = exec(x, vars); if (r) return r; } return null; }
        if (s.k === "jump") { trace(vars); return { jump: s.jump }; }
        if (s.k === "each") {
          for (const item of value(s.over, vars)) {
            line = s.line; vars[s.name] = item; trace(vars);
            const r = exec(s.body, vars);
            if (r && r.jump === "break") break;
            if (r && !r.jump) return r;
          }
          delete vars[s.name];
          return null;
        }
        if (s.k === "if") {
          const ok = value(s.test, vars); trace(vars);
          return ok ? exec(s.then, vars) : s.other ? exec(s.other, vars) : null;
        }
        if (s.k === "loop") {
          if (s.init) exec(s.init, vars);
          for (;;) {
            line = s.line;
            const ok = value(s.test, vars); trace(vars);
            if (!ok) break;
            const r = exec(s.body, vars);
            if (r && r.jump === "break") break;
            if (r && !r.jump) return r;
            if (s.step) exec(s.step, vars);
          }
          if (s.init && s.init.declare) delete vars[s.init.name];
          return null;
        }
        if (s.k === "return") { const v = s.value ? value(s.value, vars) : undefined; trace(vars); return { value: v }; }
        if (s.k === "print") {
          output += (s.value ? show(value(s.value, vars)) : "") + (s.newline ? "\n" : "");
          line = s.line;
        } else if (s.k === "do") value(s.value, vars);
        else {
          if (!s.declare && !has(vars, s.name)) fail(`${s.name} has no box yet`);
          let v = s.value ? value(s.value, vars) : 0;
          line = s.line;
          if (s.index) {
            const k = value(s.index, vars), a = vars[s.name];
            if (!(k >= 0 && k < a.length)) fail(`there is no position ${k}`);
            a[k] = s.op ? calc(s.op, a[k], v) : v;
          } else vars[s.name] = s.op ? calc(s.op, vars[s.name], v) : v;
        }
        trace(vars);
        return null;
      }
      const vars = {};
      for (const s of main) if (exec(s, vars)) break;
      return { steps, output: output.replace(/\n$/, ""), error: null };
    } catch (e) {
      return { steps, output: null, error: e.message, errorLine: e.line ?? line };
    }
  }

  root.JavaMini = { run };
})(typeof window === "undefined" ? module.exports : window);
