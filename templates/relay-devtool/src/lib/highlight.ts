/*
  highlight.ts: a small, dependency-free syntax colourer for the code samples, run at build time.
  It marks comments, strings, numbers, keywords and flags with <span class="tk-*"> and escapes
  everything else. Enough for short samples in bash, JavaScript, Python, JSON and HTTP; for a
  full docs site with many languages, swap in Shiki (Astro's <Code> component).
*/
import { escapeHtml } from "./inline";
import type { Lang } from "../content";

const KEYWORDS: Partial<Record<Lang, string[]>> = {
  js: ["import", "from", "const", "let", "await", "async", "new", "return", "export", "function", "if", "else", "true", "false", "null"],
  py: ["import", "from", "def", "return", "if", "else", "True", "False", "None", "as", "with"],
  bash: ["curl", "npm", "brew", "pip", "tern", "export"],
};

const RULES: Record<Lang, [string, RegExp][]> = {
  js: [["com", /\/\/[^\n]*/y], ["str", /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/y], ["num", /\b\d[\d_.]*\b/y], ["word", /[A-Za-z_$][\w$]*/y]],
  py: [["com", /#[^\n]*/y], ["str", /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/y], ["num", /\b\d[\d_.]*\b/y], ["word", /[A-Za-z_][\w]*/y]],
  bash: [["com", /(?<![\w$])#[^\n]*/y], ["str", /"(?:[^"\\\n]|\\.)*"|'[^'\n]*'/y], ["var", /\$[A-Za-z_]\w*/y], ["flag", /(?<=\s)--?[A-Za-z][\w.-]*/y], ["word", /[A-Za-z_][\w-]*/y]],
  json: [["key", /"(?:[^"\\\n]|\\.)*"(?=\s*:)/y], ["str", /"(?:[^"\\\n]|\\.)*"/y], ["num", /-?\b\d[\d.]*\b/y], ["word", /\b(?:true|false|null)\b/y]],
  http: [["kw", /^(?:GET|POST|PUT|PATCH|DELETE)\b/my], ["key", /^[a-z][\w-]*(?=:)/my], ["word", /[A-Za-z_][\w]*/y]],
  text: [],
};

/**
 * Colour a sample and wrap each line in <span class="ln">, so a line longer than its box wraps
 * under a hanging indent (see .ln in global.css) instead of scrolling sideways. Lines are
 * coloured one at a time: keep a string or comment on one line (the samples here all do).
 * Each line keeps its newline inside its span, so copying the code gives back the exact text.
 */
export function highlight(code: string, lang: Lang): string {
  const lines = code.split("\n");
  return lines
    .map((line, i) => `<span class="ln">${highlightLine(line, lang)}${i < lines.length - 1 ? "\n" : ""}</span>`)
    .join("");
}

function highlightLine(code: string, lang: Lang): string {
  const rules = RULES[lang] ?? [];
  const kw = new Set(KEYWORDS[lang] ?? []);
  let out = "";
  let plainRun = "";
  let i = 0;
  const flush = () => { out += escapeHtml(plainRun); plainRun = ""; };
  outer: while (i < code.length) {
    for (const [cls, re] of rules) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m.index === i && m[0].length) {
        const tok = m[0];
        if (cls === "word") {
          // Shell commands only count at the start of a word, not inside a host name.
          const atStart = lang !== "bash" || i === 0 || /\s/.test(code[i - 1] ?? "");
          if ((kw.has(tok) && atStart) || (lang === "json" && /^(true|false|null)$/.test(tok))) { flush(); out += `<span class="tk-kw">${escapeHtml(tok)}</span>`; }
          else plainRun += tok;
        } else { flush(); out += `<span class="tk-${cls}">${escapeHtml(tok)}</span>`; }
        i += tok.length;
        continue outer;
      }
    }
    plainRun += code[i];
    i++;
  }
  flush();
  return out;
}
