/*
  render.js: builds the lists from content.js (window.SITE) so the band's details live in one file.
    - [data-dates="6"] the next six shows; [data-dates="all"] every show, with the filter on tour.html
    - [data-past] past shows (tour.html)
    - [data-tracks] the tracklist: choosing a song re-cuts the sleeve and shows its first verse
    - [data-members] the band
    - [data-merch] the merch table and the sample bag
  Classic script (works from disk). The re-cut animation is added by enhance.js through window.CutUp.recut;
  without it the strips swap instantly.
  Original work for Cardzo. MIT licence.
*/
(function () {
  var S = window.SITE;
  if (!S) return;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var tears = ["torn-strip1", "torn-strip2", "torn-strip3", "torn-strip4"];
  var arrow = '<svg viewBox="0 0 40 24" aria-hidden="true"><path d="M3 20C10 8 22 4 34 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M28 1l7 5-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function statusHtml(d) {
    var where = d.venue + ", " + d.city + " on " + d.day + " " + d.date + " " + d.month;
    if (d.status === "sold-out") return '<span class="soldout">Sold out</span>';
    if (d.status === "few-left") return '<a class="tix tix--few" href="https://example.com/tickets" aria-label="Tickets, few left: ' + esc(where) + '">Few left</a>';
    return '<a class="tix" href="https://example.com/tickets" aria-label="Tickets: ' + esc(where) + '">Tickets</a>';
  }
  function dateHtml(d, i) {
    return '<li class="date ' + tears[i % 4] + '" data-status="' + d.status + '" data-kind="' + d.kind + '">' +
      '<p class="date__when"><span class="date__num">' + esc(d.date) + '</span><span class="date__mon">' + esc(d.month) + '</span><span class="date__day">' + esc(d.day) + '</span></p>' +
      '<p class="date__where"><span class="date__city">' + esc(d.city) + '</span></p>' +
      '<p class="date__note-wrap"><span class="date__venue">' + esc(d.venue) + '</span><span class="date__note">' + esc(d.note) + '</span></p>' +
      '<div class="date__status">' + statusHtml(d) + '</div></li>';
  }

  function renderDates() {
    document.querySelectorAll("[data-dates]").forEach(function (ol) {
      var n = ol.getAttribute("data-dates");
      var list = n === "all" ? S.tour : S.tour.slice(0, parseInt(n, 10) || 6);
      ol.innerHTML = list.map(dateHtml).join("");
    });
    var bar = document.querySelector("[data-tour-filter]");
    if (!bar) return;
    var ol = document.querySelector('[data-dates="all"]');
    var empty = document.querySelector("[data-tour-empty]");
    var count = document.querySelector("[data-tour-count]");
    function apply(f) {
      var shown = 0;
      ol.querySelectorAll(".date").forEach(function (li) {
        var ok = f === "all" || (f === "on-sale" && li.dataset.status !== "sold-out") || li.dataset.status === f || li.dataset.kind === f;
        li.hidden = !ok; if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
      if (count) count.textContent = shown === 1 ? "1 show" : shown + " shows";
      bar.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.filter === f ? "true" : "false"); });
    }
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-filter]");
      if (b) apply(b.dataset.filter);
    });
    apply("all");
  }

  function renderPast() {
    var ul = document.querySelector("[data-past]");
    if (!ul) return;
    ul.innerHTML = S.past.map(function (p, i) {
      return '<li class="pstub torn-all' + ((i % 3) + 1) + '"><span class="pstub__d">' + esc(p.date) + '</span><span class="pstub__c">' + esc(p.city) +
        '</span><span class="pstub__v">' + esc(p.venue) + '</span><span class="pstub__n">' + esc(p.note) + '</span></li>';
    }).join("");
  }

  // ---- the record ----
  function words(t) { return t.words.map(esc).join("<br>"); }
  function swapNow(fig, t) {
    fig.querySelectorAll("[data-strip]").forEach(function (img, i) { img.src = "assets/img/strip-" + t.strips[i] + ".webp"; });
  }
  function choose(i, btn) {
    var t = S.tracks[i];
    document.querySelectorAll("[data-tracks] .track").forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
    var fig = document.querySelector("[data-recut]");
    var lyric = document.querySelector("[data-lyric]");
    if (fig) {
      var cap = fig.querySelector("[data-recut-caption]");
      if (cap) cap.textContent = "The sleeve cut for " + t.title;
      if (window.CutUp && window.CutUp.recut) window.CutUp.recut(fig, t, lyric); else swapNow(fig, t);
    }
    if (lyric) {
      lyric.querySelector("[data-lyric-num]").textContent = "Side " + t.side + " / " + t.n;
      lyric.querySelector("[data-lyric-title]").textContent = t.title;
      lyric.querySelector("[data-lyric-words]").innerHTML = words(t);
    }
  }
  function renderTracks() {
    var ol = document.querySelector("[data-tracks]");
    if (!ol) return;
    ol.innerHTML = S.tracks.map(function (t, i) {
      return '<li><button class="track" type="button" aria-pressed="' + (i === 0 ? "true" : "false") + '" data-track="' + i + '">' +
        '<span class="track__n">' + esc(t.side + t.n.slice(1)) + '</span><span class="track__t">' + esc(t.title) + '</span><span class="track__time">' + esc(t.time) + '</span></button></li>';
    }).join("");
    ol.addEventListener("click", function (e) {
      var b = e.target.closest("[data-track]");
      if (b) choose(parseInt(b.dataset.track, 10), b);
    });
  }

  function renderMembers() {
    var ul = document.querySelector("[data-members]");
    if (!ul) return;
    ul.innerHTML = S.members.map(function (m, i) {
      return '<li class="member" data-reveal style="--reveal-i:' + i + '"><figure class="member__photo"><img class="' + (i === 1 ? "" : "torn-all" + ((i % 4) + 1)) + '" src="assets/img/' + m.img + '.webp" width="720" height="860" loading="lazy" alt="' + esc(m.role.split(",")[0]) + ', close up"></figure>' +
        '<p class="member__name">' + esc(m.name) + '</p><p class="member__role">' + esc(m.role) + '</p><p class="member__note">' + arrow + esc(m.note) + '</p></li>';
    }).join("");
  }

  // ---- merch ----
  function art(kind) {
    if (kind === "lp") {
      var t = S.tracks[2];
      return '<div class="lp"><svg class="lp__disc" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="99" fill="#151311"/>' +
        [92, 84, 77, 70, 62, 55].map(function (r) { return '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="#2C2824" stroke-width="1"/>'; }).join("") +
        '<circle cx="100" cy="100" r="34" fill="#FF5B1F"/><circle cx="100" cy="100" r="4" fill="#D2BE98"/></svg>' +
        '<figure class="sleeve" style="margin:0"><div class="sleeve__strips">' + t.strips.map(function (s, i) {
          return '<img class="sleeve__strip ' + tears[i] + '" style="--dx:' + [-6, 5, -3, 7][i] + 'px" src="assets/img/strip-' + s + '.webp" width="1040" height="280" alt="" loading="lazy">';
        }).join("") + '</div></figure></div>';
    }
    if (kind === "tape") return '<img class="torn-all2" src="assets/img/scrap-cassette.webp" width="760" height="470" alt="An orange cassette" loading="lazy">';
    if (kind === "tee") return '<svg viewBox="0 0 300 290" role="img" aria-label="Cream T-shirt with the band name and a sun printed on the front">' +
      '<path d="M98 14c14 14 32 20 52 20s38-6 52-20l70 30 26 66-48 18-14-30v178H64V98l-14 30-48-18 26-66z" fill="#F3ECDF" stroke="#141210" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M112 17c10 12 23 19 38 19s28-7 38-19" fill="none" stroke="#141210" stroke-width="2.5"/>' +
      '<circle cx="150" cy="118" r="30" fill="#FF5B1F"/><rect x="100" y="134" width="100" height="18" fill="#141210"/>' +
      '<text x="150" y="147.5" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="11" fill="#F3ECDF" style="font-stretch:125%">SALTMARSH</text>' +
      '<text x="150" y="172" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="15" fill="#141210" style="font-stretch:125%">RADIO</text>' +
      '<path d="M112 196h76M112 206h76M112 216h52" stroke="#141210" stroke-width="2" opacity=".55"/></svg>';
    return '<svg viewBox="0 0 260 300" role="img" aria-label="Green canvas tote printed with reeds">' +
      '<path d="M84 74c0-40 18-60 46-60s46 20 46 60" fill="none" stroke="#D9CDB4" stroke-width="10"/>' +
      '<path d="M84 74c0-40 18-60 46-60s46 20 46 60" fill="none" stroke="#141210" stroke-width="2" opacity=".25"/>' +
      '<rect x="22" y="70" width="216" height="222" fill="#0E6B5C"/>' +
      '<g stroke="#EEE7DA" stroke-width="3" stroke-linecap="round" fill="none">' +
      '<path d="M70 270c6-40 8-80 4-130"/><path d="M92 270c-2-50 6-90 22-128"/><path d="M118 270c4-44 2-84-8-116"/><path d="M146 270c0-60 10-96 28-124"/><path d="M174 270c-6-38-4-74 6-108"/><path d="M196 270c4-30 10-58 22-80"/>' +
      '<path d="M74 140c-6-14-6-26 0-36"/><path d="M114 142c4-16 12-26 22-30"/><path d="M174 146c8-12 18-18 28-18"/></g>' +
      '<text x="130" y="108" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="20" fill="#EEE7DA" style="font-stretch:125%">REED BED</text></svg>';
  }
  var bag = {};
  try { bag = JSON.parse(localStorage.getItem("cutup-bag") || "{}") || {}; } catch (e) { bag = {}; }
  function saveBag() { try { localStorage.setItem("cutup-bag", JSON.stringify(bag)); } catch (e) {} }
  function syncBag() {
    var ids = Object.keys(bag).filter(function (k) { return bag[k]; });
    var total = 0, names = [];
    S.merch.forEach(function (m) { if (bag[m.id]) { total += m.price; names.push(m.name); } });
    document.querySelectorAll("[data-bag-count]").forEach(function (el) { el.textContent = String(ids.length); });
    document.querySelectorAll("[data-bag-link]").forEach(function (el) { el.setAttribute("aria-label", "Bag, " + ids.length + (ids.length === 1 ? " item" : " items")); });
    var box = document.querySelector("[data-bag]");
    if (box) {
      box.hidden = ids.length === 0;
      box.querySelector("[data-bag-summary]").textContent = ids.length ? names.join(", ") + ": " + total + " EUR" : "Your bag is empty.";
    }
    document.querySelectorAll("[data-add]").forEach(function (b) {
      var on = !!bag[b.dataset.add];
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.textContent = on ? "In the bag" : "Add to bag";
    });
  }
  function renderMerch() {
    var ul = document.querySelector("[data-merch]");
    if (ul) {
      ul.innerHTML = S.merch.map(function (m, i) {
        return '<li class="item" data-reveal style="--reveal-i:' + i + '"><div class="item__art">' + art(m.kind) + '</div>' +
          '<div class="tag"><p class="tag__name">' + esc(m.name) + '</p><p class="tag__detail">' + esc(m.detail) + '</p>' +
          '<div class="tag__row"><span class="tag__price">' + m.price + ' EUR</span><button class="add" type="button" data-add="' + m.id + '" aria-pressed="false" aria-label="Add ' + esc(m.name) + ' to bag">Add to bag</button></div></div></li>';
      }).join("");
      ul.addEventListener("click", function (e) {
        var b = e.target.closest("[data-add]");
        if (!b) return;
        bag[b.dataset.add] = !bag[b.dataset.add];
        saveBag(); syncBag();
      });
    }
    var clear = document.querySelector("[data-bag-clear]");
    if (clear) clear.addEventListener("click", function () { bag = {}; saveBag(); syncBag(); });
    syncBag();
  }

  function run() { renderDates(); renderPast(); renderTracks(); renderMembers(); renderMerch(); document.documentElement.classList.add("rendered"); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
