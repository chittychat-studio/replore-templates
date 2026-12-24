/* studio.js: the studio page (people and process). */
(function () {
  "use strict";
  const A = window.Atrium, C = A.C, esc = A.esc, S = C.studio;
  const main = document.getElementById("main");

  const initials = (name) => {
    const parts = name.split(/\s+/).filter(Boolean);
    const first = parts[0] || "", last = parts.length > 1 ? parts[parts.length - 1] : "";
    return (Array.from(first)[0] || "") + (Array.from(last)[0] || "");
  };

  const people = S.team.map((p) =>
    '<article class="person" data-reveal><div class="person__portrait">' +
    (p.photo ? '<img src="' + esc(p.photo) + '" alt="Portrait of ' + esc(p.name) + '" width="800" height="1000" loading="lazy" decoding="async">' : '<span class="person__initials" aria-hidden="true">' + esc(initials(p.name)) + "</span>") +
    "</div><h3>" + esc(p.name) + "</h3><p>" + esc(p.role) + ", since " + p.since + "</p></article>"
  ).join("");

  const steps = S.process.map((s) =>
    '<li data-reveal><h3>' + esc(s.title) + '</h3><p class="process__time">' + esc(s.time) + "</p><p>" + esc(s.text) + "</p></li>"
  ).join("");

  main.innerHTML =
    '<div class="container container--xl page-head"><h1 data-split="lines">' + esc(S.title) + '</h1><p class="lead">' + esc(S.lead) + "</p></div>" +
    '<div class="container container--xl studio-intro">' + A.photoSlot(S.photo, null, { key: "studio/main" }) + '<p class="statement">' + esc(S.statement) + "</p></div>" +
    '<section class="section container container--xl" aria-labelledby="team-title"><div class="section-head"><h2 id="team-title" data-split="lines">' + esc(S.teamTitle) + "</h2><p>" + esc(S.teamLead) + '</p></div><div class="team" data-reveal-group>' + people + "</div></section>" +
    '<section class="section container container--xl" aria-labelledby="proc-title" style="padding-top:0"><div class="section-head"><h2 id="proc-title" data-split="lines">' + esc(S.processTitle) + "</h2><p>" + esc(S.processLead) + '</p></div><ol class="process" data-reveal-group>' + steps + "</ol></section>" +
    '<section class="container container--xl careers" aria-labelledby="car-title"><div><h2 id="car-title">' + esc(S.careers.title) + "</h2><p>" + esc(S.careers.text) + ' <a href="mailto:' + S.careers.email + '">' + esc(S.careers.email) + "</a>.</p></div></section>";
  main.removeAttribute("aria-busy");
})();
