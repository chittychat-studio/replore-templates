/*
  search.ts: the search dialog. Opens from any [data-search-open] link, from Ctrl K / Cmd K,
  and from "/" when you are not typing somewhere. The input is a combobox: arrow keys move
  through the results, Enter opens one, Escape closes the dialog and focus returns to where it
  was. Without script, every trigger is a link to /search/.
*/
import { hitHtml, loadIndex, query, terms, type IndexPage } from "./search-engine";

const dialog = document.querySelector<HTMLDialogElement>("[data-search-dialog]");

if (dialog && typeof dialog.showModal === "function") {
  const input = dialog.querySelector<HTMLInputElement>("[data-search-input]")!;
  const body = dialog.querySelector<HTMLElement>("[data-search-body]")!;
  const list = dialog.querySelector<HTMLUListElement>("[data-search-results]")!;
  const emptyTitle = dialog.querySelector<HTMLElement>("[data-search-empty-title]")!;
  const status = dialog.querySelector<HTMLElement>("[data-search-status]")!;
  const form = dialog.querySelector<HTMLFormElement>("[data-search-form]")!;
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  document.querySelectorAll<HTMLElement>("[data-search-keys]").forEach((k) => {
    k.textContent = isMac ? "⌘ K" : "Ctrl K";
  });

  let pages: IndexPage[] | null = null;
  let active = -1;
  let opener: HTMLElement | null = null;
  let seq = 0;

  const setState = (s: "idle" | "loading" | "empty" | "error" | "results") => {
    body.dataset.state = s;
    input.setAttribute("aria-expanded", s === "results" ? "true" : "false");
  };

  const options = () => Array.from(list.querySelectorAll<HTMLElement>("[role=option]"));

  const setActive = (i: number) => {
    const opts = options();
    if (!opts.length) { active = -1; input.removeAttribute("aria-activedescendant"); return; }
    active = (i + opts.length) % opts.length;
    opts.forEach((o, n) => o.setAttribute("aria-selected", n === active ? "true" : "false"));
    const el = opts[active]!;
    input.setAttribute("aria-activedescendant", el.id);
    el.scrollIntoView({ block: "nearest" });
  };

  const run = async () => {
    const q = input.value.trim();
    const mine = ++seq;
    if (!q) { list.innerHTML = ""; active = -1; setState("idle"); status.textContent = ""; return; }
    if (!pages) {
      setState("loading");
      try { pages = await loadIndex(); }
      catch { if (mine === seq) { setState("error"); status.textContent = "Search could not load."; } return; }
      if (mine !== seq) return;
    }
    const hits = query(pages, q);
    const words = terms(q);
    if (!hits.length) {
      list.innerHTML = "";
      emptyTitle.textContent = `Nothing matches "${q}".`;
      setState("empty");
      status.textContent = "No results.";
      return;
    }
    list.innerHTML = hits.map((h, i) => hitHtml(h, words, `search-opt-${i}`)).join("");
    setState("results");
    setActive(0);
    status.textContent = `${hits.length} ${hits.length === 1 ? "result" : "results"}.`;
  };

  let timer = 0;
  input.addEventListener("input", () => { window.clearTimeout(timer); timer = window.setTimeout(run, 60); });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
    else if (e.key === "Enter" && active >= 0) {
      const a = options()[active]?.querySelector("a");
      if (a) { e.preventDefault(); close(false); a.click(); }
    }
  });

  // Clicking a result closes the dialog first, so a same-page anchor scrolls into view.
  list.addEventListener("click", (e) => {
    if ((e.target as Element).closest("a")) close(false);
  });
  list.addEventListener("pointermove", (e) => {
    const li = (e.target as Element).closest<HTMLElement>("[role=option]");
    if (li) { const i = options().indexOf(li); if (i !== active) setActive(i); }
  });

  form.addEventListener("submit", (e) => {
    // Enter with no highlighted result goes to the full results page.
    if (active >= 0) e.preventDefault();
  });

  dialog.querySelector("[data-search-retry]")?.addEventListener("click", () => { run(); input.focus(); });
  dialog.querySelector("[data-search-close]")?.addEventListener("click", () => close());

  // A click on the backdrop (outside the panel) closes it.
  dialog.addEventListener("click", (e) => { if (e.target === dialog) close(); });
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("is-locked");
    opener?.focus({ preventScroll: true });
    opener = null;
  });

  function open(from?: HTMLElement | null) {
    if (dialog!.open) { input.select(); return; }
    opener = from ?? (document.activeElement as HTMLElement | null);
    dialog!.showModal();
    document.documentElement.classList.add("is-locked");
    input.focus();
    input.select();
    if (input.value.trim()) run();
    // Start fetching the index now, so the first results come quickly.
    loadIndex().then((p) => { pages = p; }).catch(() => {});
  }

  function close(returnFocus = true) {
    if (!returnFocus) opener = null;
    if (dialog!.open) dialog!.close();
  }

  document.addEventListener("click", (e) => {
    const t = (e.target as Element).closest<HTMLElement>("[data-search-open]");
    if (!t || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    open(t);
  });

  document.addEventListener("keydown", (e) => {
    const target = e.target as HTMLElement;
    const typing = target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
    if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); open(); }
    else if (e.key === "/" && !typing && !dialog.open) { e.preventDefault(); open(); }
  });
}
