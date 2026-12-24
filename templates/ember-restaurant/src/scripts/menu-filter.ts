/*
  menu-filter: dietary filters on the menu. Toggle buttons (aria-pressed), combined with AND:
  "Vegan" and "Gluten-free" shows dishes that are both. Sections with nothing left are hidden;
  if nothing at all is left, the empty message offers to clear. The change is instant: guests
  flip these often, so they get no animation (see the report on motion).
*/
export function initMenuFilter(): void {
  const root = document.querySelector<HTMLElement>("[data-menu-filter]");
  if (!root) return;
  root.hidden = false;
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-filter]"));
  const clears = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-filter-clear]"));
  const count = root.querySelector<HTMLElement>("[data-filter-count]");
  const empty = document.querySelector<HTMLElement>("[data-menu-empty]");
  const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-menu-section]"));
  const dishes = Array.from(document.querySelectorAll<HTMLElement>("[data-menu-section] [data-dish]"));
  const total = dishes.length;
  const printBtn = document.querySelector<HTMLButtonElement>("[data-print]");
  if (printBtn) {
    printBtn.hidden = false;
    printBtn.addEventListener("click", () => window.print());
  }

  const apply = () => {
    const active = buttons.filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => b.dataset.filter!);
    let shown = 0;
    for (const d of dishes) {
      const marks = (d.dataset.diet || "").split(" ");
      const ok = active.every((f) => marks.includes(f));
      d.hidden = !ok;
      if (ok) shown++;
    }
    for (const s of sections) {
      const any = s.querySelector("[data-dish]:not([hidden])");
      s.hidden = !any;
    }
    if (empty) empty.hidden = shown > 0;
    for (const c of clears) c.hidden = active.length === 0 && c.closest("[data-menu-filter]") !== null;
    if (count) {
      count.textContent = active.length === 0
        ? `Showing all ${total} dishes`
        : `Showing ${shown} of ${total} ${total === 1 ? "dish" : "dishes"}`;
    }
  };

  for (const b of buttons) {
    b.addEventListener("click", () => {
      b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true");
      apply();
    });
  }
  for (const c of clears) {
    c.addEventListener("click", () => {
      for (const b of buttons) b.setAttribute("aria-pressed", "false");
      apply();
      buttons[0]?.focus();
    });
  }
  apply();
}
