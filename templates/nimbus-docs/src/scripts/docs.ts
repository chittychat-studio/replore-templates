/*
  docs.ts: behaviour on docs pages (and the code blocks on the home page). Copy buttons, code
  tabs that remember your choice, the "On this page" marker, the phone sidebar panel and the
  feedback form. Every part checks that its markup exists first.
*/

/* Copy ------------------------------------------------------------------------------------ */

export function initCopy(root: ParentNode = document) {
  root.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
    if (btn.dataset.ready) return;
    btn.dataset.ready = "1";
    const label = btn.querySelector<HTMLElement>("[data-copy-label]");
    let timer = 0;
    btn.addEventListener("click", async () => {
      const block = btn.closest<HTMLElement>("[data-code]");
      const scope = block?.querySelector<HTMLElement>(".code-tabs__panel[data-active]") ?? block;
      const text = scope?.querySelector("pre code")?.textContent ?? "";
      let ok = false;
      try { await navigator.clipboard.writeText(text.replace(/\n$/, "")); ok = true; } catch { ok = false; }
      btn.toggleAttribute("data-copied", ok);
      if (label) label.textContent = ok ? "Copied" : "Press Ctrl C";
      if (!ok && scope) {
        // Clipboard blocked: select the code so a keyboard copy works.
        const pre = scope.querySelector("pre");
        if (pre) { const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r); }
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => { btn.removeAttribute("data-copied"); if (label) label.textContent = "Copy"; }, 2000);
    });
  });
}

/* Tabs ------------------------------------------------------------------------------------ */

const store = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

function selectTab(block: HTMLElement, label: string, focus = false) {
  const tabs = Array.from(block.querySelectorAll<HTMLButtonElement>("[role=tab]"));
  const tab = tabs.find((t) => t.dataset.tab === label);
  if (!tab) return false;
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(t.getAttribute("aria-controls") ?? "");
    panel?.toggleAttribute("data-active", on);
  }
  if (focus) tab.focus();
  return true;
}

export function initTabs(root: ParentNode = document) {
  const blocks = Array.from(root.querySelectorAll<HTMLElement>("[data-tabs]"));
  for (const block of blocks) {
    if (block.dataset.ready) continue;
    block.dataset.ready = "1";
    const group = block.dataset.tabGroup;
    const saved = group ? store.get(`nimbus-tab:${group}`) : null;
    if (saved) selectTab(block, saved);

    const tabs = () => Array.from(block.querySelectorAll<HTMLButtonElement>("[role=tab]"));
    block.addEventListener("click", (e) => {
      const tab = (e.target as Element).closest<HTMLButtonElement>("[role=tab]");
      if (!tab?.dataset.tab) return;
      choose(tab.dataset.tab, tab);
    });
    block.addEventListener("keydown", (e) => {
      const tab = (e.target as Element).closest<HTMLButtonElement>("[role=tab]");
      if (!tab) return;
      const list = tabs();
      const i = list.indexOf(tab);
      let n = -1;
      if (e.key === "ArrowRight") n = (i + 1) % list.length;
      else if (e.key === "ArrowLeft") n = (i - 1 + list.length) % list.length;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = list.length - 1;
      if (n < 0) return;
      e.preventDefault();
      const label = list[n]!.dataset.tab!;
      choose(label, list[n]!);
    });

    function choose(label: string, tab: HTMLButtonElement) {
      // Keep the clicked block still while others on the page switch with it.
      const before = tab.getBoundingClientRect().top;
      selectTab(block, label, true);
      if (group) {
        store.set(`nimbus-tab:${group}`, label);
        document.querySelectorAll<HTMLElement>(`[data-tabs][data-tab-group="${CSS.escape(group)}"]`).forEach((other) => {
          if (other !== block) selectTab(other, label);
        });
        const after = tab.getBoundingClientRect().top;
        if (Math.abs(after - before) > 1) window.scrollBy(0, after - before);
      }
    }
  }
}

/* On this page ---------------------------------------------------------------------------- */

function initToc() {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-toc-link]"));
  if (!links.length || !("IntersectionObserver" in window)) return;
  const heads = links
    .map((l) => document.getElementById(l.dataset.tocLink ?? ""))
    .filter((h): h is HTMLElement => !!h);
  const visible = new Set<HTMLElement>();
  const mark = () => {
    // The first heading in view, or else the last one scrolled past.
    let current: HTMLElement | undefined = heads.find((h) => visible.has(h));
    if (!current) {
      const offset = parseFloat(getComputedStyle(document.body).getPropertyValue("--header-h")) * 16 || 64;
      current = [...heads].reverse().find((h) => h.getBoundingClientRect().top < offset + 40) ?? heads[0];
    }
    for (const l of links) l.setAttribute("aria-current", String(l.dataset.tocLink === current?.id));
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) visible.add(e.target as HTMLElement);
      else visible.delete(e.target as HTMLElement);
    }
    mark();
  }, { rootMargin: "-72px 0px -55% 0px" });
  heads.forEach((h) => io.observe(h));
  mark();
}

/* Phone sidebar --------------------------------------------------------------------------- */

function initSidebar() {
  const button = document.querySelector<HTMLButtonElement>("[data-docs-menu]");
  const panel = document.querySelector<HTMLElement>("[data-docs-sidebar]");
  if (!button || !panel) return;
  const wide = window.matchMedia("(min-width: 64em)");
  const setOpen = (open: boolean, returnFocus = false) => {
    button.setAttribute("aria-expanded", String(open));
    panel.toggleAttribute("data-open", open);
    document.documentElement.classList.toggle("is-locked", open);
    if (open) (panel.querySelector<HTMLElement>("[aria-current=page]") ?? panel.querySelector<HTMLElement>("a"))?.focus({ preventScroll: true });
    else if (returnFocus) button.focus();
  };
  button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.hasAttribute("data-open")) setOpen(false, true);
  });
  panel.addEventListener("click", (e) => { if ((e.target as Element).closest("a")) setOpen(false); });
  wide.addEventListener("change", (e) => { if (e.matches) setOpen(false); });
  // Bring the current page into view in a long sidebar.
  panel.querySelector<HTMLElement>("[aria-current=page]")?.scrollIntoView({ block: "nearest" });
}

/* Feedback -------------------------------------------------------------------------------- */

function initFeedback() {
  const form = document.querySelector<HTMLFormElement>("[data-feedback]");
  if (!form) return;
  const status = form.querySelector<HTMLElement>("[data-feedback-status]")!;
  const comment = form.querySelector<HTMLTextAreaElement>("[data-feedback-comment]")!;
  const choices = Array.from(form.querySelectorAll<HTMLButtonElement>("[data-helpful]"));
  const simulateError = new URLSearchParams(location.search).get("simulate") === "feedback-error";
  let helpful: "yes" | "no" | null = null;

  const set = (state: string, msg = "") => { form.dataset.state = state; status.textContent = msg; };

  for (const c of choices) {
    c.addEventListener("click", () => {
      helpful = c.dataset.helpful as "yes" | "no";
      choices.forEach((o) => o.setAttribute("aria-pressed", String(o === c)));
      set("note");
      comment.focus({ preventScroll: true });
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!helpful || form.dataset.state === "sending") return;
    set("sending");
    const endpoint = form.dataset.endpoint;
    const body = JSON.stringify({ page: form.dataset.page || "index", helpful: helpful === "yes", comment: comment.value.trim() });
    try {
      if (simulateError) { await new Promise((r) => setTimeout(r, 700)); throw new Error("simulated"); }
      if (endpoint) {
        const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        await new Promise((r) => setTimeout(r, 600)); // demo mode: nothing is sent
      }
      set("sent", form.dataset.thanks ?? "");
    } catch {
      set("failed", form.dataset.failed ?? "");
    }
  });
}

initCopy();
initTabs();
initToc();
initSidebar();
initFeedback();
