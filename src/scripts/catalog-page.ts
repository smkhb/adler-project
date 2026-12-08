import { matches, orderEntries, type ListEntry, type SearchScope, type SortDirection } from "./catalog-list.js";

// Top bar border and back-to-top button, both driven by the scroll position.
const topbar = document.getElementById("topbar");
const toTop = document.getElementById("to-top");
const onScroll = () => {
  topbar?.classList.toggle("scrolled", scrollY > 8);
  toTop?.classList.toggle("show", scrollY > 900);
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
toTop?.addEventListener("click", () => {
  scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
  document.querySelector<HTMLElement>(".brand")?.focus();
});

// Search and ordering run on the server-rendered list. Without JavaScript the toolbar stays
// hidden and the list keeps working with native <details>.
const toolbar = document.getElementById("toolbar");
const list = document.getElementById("entries");
if (toolbar && list) setUpCatalogList(toolbar, list);

interface DomEntry extends ListEntry {
  readonly node: HTMLLIElement;
}

interface PeriodHead {
  readonly node: HTMLLIElement;
  readonly first: number;
  readonly last: number;
}

const placeholders: Record<SearchScope, string> = {
  author: "Buscar autor… ex.: Platão",
  work: "Buscar obra… ex.: Odisseia",
};

function setUpCatalogList(toolbar: HTMLElement, list: HTMLElement) {
  const query = toolbar.querySelector<HTMLInputElement>("#q")!;
  const keep = toolbar.querySelector<HTMLInputElement>("#keep")!;
  const sort = toolbar.querySelector<HTMLSelectElement>("#sort")!;
  const sortHint = toolbar.querySelector<HTMLElement>("#sort-hint")!;
  const count = toolbar.querySelector<HTMLElement>("#count")!;
  const expandAll = toolbar.querySelector<HTMLButtonElement>("#expand-all")!;
  const scopeButtons = [...toolbar.querySelectorAll<HTMLButtonElement>("[data-scope]")];
  const empty = document.getElementById("empty")!;
  const otherScope = document.getElementById("other-scope")!;

  const entries: DomEntry[] = [...list.querySelectorAll<HTMLLIElement>(":scope > .entry")].map(node => ({
    node,
    number: Number(node.dataset.number),
    authors: node.dataset.authors ?? "",
    works: node.dataset.works ?? "",
    sortKey: node.dataset.sortKey ?? "",
  }));
  const heads: PeriodHead[] = [...list.querySelectorAll<HTMLLIElement>(":scope > .period-head")].map(node => ({
    node,
    first: Number(node.dataset.first),
    last: Number(node.dataset.last),
  }));
  let scope: SearchScope = "author";

  /** Period headings only make sense in the original order, above the entries they cover. */
  function withPeriodHeads(ordered: readonly DomEntry[], keepOriginal: boolean): HTMLLIElement[] {
    const nodes: HTMLLIElement[] = [];
    const placed = new Set<PeriodHead>();
    for (const entry of ordered) {
      const head = keepOriginal ? heads.find(item => item.first <= entry.number && entry.number <= item.last) : undefined;
      if (head && !placed.has(head)) {
        placed.add(head);
        head.node.hidden = !ordered.some(item => !item.node.hidden && head.first <= item.number && item.number <= head.last);
        nodes.push(head.node);
      }
      nodes.push(entry.node);
    }
    for (const head of heads) {
      if (!placed.has(head)) {
        head.node.hidden = true;
        nodes.push(head.node);
      }
    }
    return nodes;
  }

  function render() {
    let visible = 0;
    for (const entry of entries) {
      const found = matches(entry, scope, query.value);
      entry.node.hidden = !found;
      if (found) visible++;
    }
    // Moving nodes never touches their content: each entry keeps its historical number.
    const ordered = orderEntries(entries, keep.checked, sort.value as SortDirection);
    list.append(...withPeriodHeads(ordered, keep.checked));

    count.textContent = query.value.trim()
      ? `${visible} ${visible === 1 ? "encontrada" : "encontradas"}`
      : `${entries.length} de ${entries.length}`;
    list.hidden = visible === 0;
    empty.hidden = visible > 0;
    otherScope.textContent = scope === "author" ? "Obra" : "Autor";
  }

  for (const button of scopeButtons) {
    button.addEventListener("click", () => {
      scope = button.dataset.scope as SearchScope;
      for (const other of scopeButtons) other.setAttribute("aria-pressed", String(other === button));
      query.placeholder = placeholders[scope];
      render();
    });
  }

  // RF-021: sorting is disabled and explained while the original order is kept.
  function syncSortControls() {
    sort.disabled = keep.checked;
    sortHint.hidden = !keep.checked;
  }

  query.addEventListener("input", render);
  sort.addEventListener("change", render);
  keep.addEventListener("change", () => {
    syncSortControls();
    render();
  });

  document.getElementById("clear")?.addEventListener("click", () => {
    query.value = "";
    render();
    query.focus();
  });

  expandAll.addEventListener("click", () => {
    const open = expandAll.textContent === "Expandir tudo";
    for (const entry of entries) entry.node.querySelector(":scope > details")?.toggleAttribute("open", open);
    expandAll.textContent = open ? "Recolher tudo" : "Expandir tudo";
  });

  document.addEventListener("keydown", event => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("input, textarea, select, [contenteditable]")) return;
    event.preventDefault();
    query.focus();
  });

  // The browser may restore form state on reload, so derive everything from the controls.
  syncSortControls();
  toolbar.hidden = false;
  render();
}
