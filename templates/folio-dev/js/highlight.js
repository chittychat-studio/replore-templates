/*
  highlight.js: a small syntax highlighter for the code blocks in posts.
  Languages: ts, js, json, css, html, bash. Anything else is shown as plain, escaped text.

    FolioHighlight.highlight(code, "ts")  ->  HTML string with <span class="tok-*"> tokens

  Token classes (coloured in css/folio.css from the theme's --code-* roles):
    tok-comment, tok-string, tok-keyword, tok-number, tok-fn, tok-prop, tok-tag, tok-attr, tok-punct

  It is a tokenizer, not a parser: one pass, one regular expression per language, first match
  wins. That is enough for short samples in a blog post and keeps the file tiny.
  A classic script (no import or export), so it also runs when the site is opened from disk.
  Original work for the Cardzo folio-dev template. MIT licence.
*/
(function () {
  "use strict";

  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }

  var JS_KEYWORDS = "abstract as async await break case catch class const continue debugger default delete do else enum export extends false finally for from function get if implements import in instanceof interface let new null of private protected public readonly return set static super switch this throw true try type typeof undefined var void while with yield";

  function words(list) { return "\\b(?:" + list.split(" ").join("|") + ")\\b"; }

  /* Each language: an ordered list of [className, pattern source]. null className = plain. */
  var LANGS = {
    js: [
      ["comment", "\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/"],
      ["string", "\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'|`(?:\\\\.|[^`\\\\])*`"],
      ["keyword", words(JS_KEYWORDS)],
      ["number", "\\b(?:0x[\\da-fA-F]+|\\d[\\d_]*(?:\\.\\d+)?(?:e[+-]?\\d+)?)\\b"],
      ["fn", "\\b[A-Za-z_$][\\w$]*(?=\\s*\\()"],
      ["prop", "(?<=\\.)[A-Za-z_$][\\w$]*"],
      ["punct", "[{}()\\[\\];,.:?<>=!+\\-*/%&|^~]+"]
    ],
    json: [
      ["prop", "\"(?:\\\\.|[^\"\\\\])*\"(?=\\s*:)"],
      ["string", "\"(?:\\\\.|[^\"\\\\])*\""],
      ["keyword", "\\b(?:true|false|null)\\b"],
      ["number", "-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],
      ["punct", "[{}\\[\\]:,]"]
    ],
    css: [
      ["comment", "\\/\\*[\\s\\S]*?\\*\\/"],
      ["string", "\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'"],
      ["keyword", "@[\\w-]+|!important"],
      ["prop", "(?<=[{;\\s])[\\w-]+(?=\\s*:[^:{]*[;}])"],
      ["number", "#[\\da-fA-F]{3,8}\\b|-?\\b\\d+(?:\\.\\d+)?(?:px|rem|em|ms|s|%|vh|vw|svh|deg|fr|ch)?\\b"],
      ["fn", "\\b[\\w-]+(?=\\()"],
      ["tag", "\\.[A-Za-z_][\\w-]*|\\[[^\\]\\n]*\\]|::?[\\w-]+"],
      ["punct", "[{}();,:>+~]"]
    ],
    html: [
      ["comment", "<!--[\\s\\S]*?-->"],
      ["tag", "<\\/?[A-Za-z][\\w-]*|\\/?>"],
      ["attr", "\\b[A-Za-z_:][\\w:.-]*(?==)"],
      ["string", "\"[^\"]*\"|'[^']*'"],
      ["punct", "="]
    ],
    bash: [
      ["comment", "(?:^|(?<=\\s))#[^\\n]*"],
      ["string", "\"(?:\\\\.|[^\"\\\\])*\"|'[^']*'"],
      ["keyword", "(?:^|(?<=[\\n;|&]\\s*))(?:npx|npm|node|git|cd|curl|python|pnpm|yarn|export|echo|sudo)\\b"],
      ["attr", "(?<=\\s)--?[A-Za-z][\\w-]*"],
      ["number", "\\$[A-Za-z_][\\w]*|\\$\\{[^}]*\\}"],
      ["punct", "[|&;<>]+"]
    ]
  };
  LANGS.ts = LANGS.js;
  LANGS.javascript = LANGS.js;
  LANGS.typescript = LANGS.js;
  LANGS.sh = LANGS.bash;
  LANGS.shell = LANGS.bash;

  var compiled = {};
  function compile(lang) {
    if (compiled[lang]) return compiled[lang];
    var rules = LANGS[lang];
    if (!rules) return null;
    var source = rules.map(function (r) { return "(" + r[1] + ")"; }).join("|");
    var re;
    try { re = new RegExp(source, "gm"); } catch (e) { re = null; } // very old engines without lookbehind
    compiled[lang] = re ? { re: re, names: rules.map(function (r) { return r[0]; }) } : null;
    return compiled[lang];
  }

  function highlight(code, lang) {
    var text = String(code == null ? "" : code);
    var spec = compile(String(lang || "").toLowerCase());
    if (!spec) return escapeHtml(text);
    var out = "";
    var last = 0;
    var re = spec.re;
    re.lastIndex = 0;
    var m;
    while ((m = re.exec(text))) {
      if (m[0] === "") { re.lastIndex++; continue; }
      if (m.index > last) out += escapeHtml(text.slice(last, m.index));
      var cls = null;
      for (var i = 1; i < m.length; i++) {
        if (m[i] !== undefined) { cls = spec.names[i - 1]; break; }
      }
      out += cls ? '<span class="tok-' + cls + '">' + escapeHtml(m[0]) + "</span>" : escapeHtml(m[0]);
      last = m.index + m[0].length;
    }
    if (last < text.length) out += escapeHtml(text.slice(last));
    return out;
  }

  var LABELS = { ts: "TypeScript", js: "JavaScript", json: "JSON", css: "CSS", html: "HTML", bash: "Shell", sh: "Shell" };

  window.FolioHighlight = {
    highlight: highlight,
    escapeHtml: escapeHtml,
    label: function (lang) { return LABELS[String(lang || "").toLowerCase()] || String(lang || "Text").toUpperCase(); }
  };
})();
