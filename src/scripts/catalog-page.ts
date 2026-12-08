import { matches, orderEntries, type ListEntry, type SearchScope, type SortDirection } from "./catalog-list.js";

// Top bar border once the page scrolls.
const topbar = document.getElementById("topbar");
const onScroll = () => topbar?.classList.toggle("scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Search and ordering run on the server-rendered list. Without JavaScript the toolbar stays
// hidden and the list keeps working with native <details>.
const toolbar = document.getElementById("toolbar");
const list = document.getElementById("entries");
if (toolbar && list) setUpCatalogList(toolbar, list);

interface DomEntry extends ListEntry {
  readonly node: HTMLLIElement;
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
  let scope: SearchScope = "author";

  function render() {
    let visible = 0;
    for (const entry of entries) {
      const found = matches(entry, scope, query.value);
      entry.node.hidden = !found;
      if (found) visible++;
    }
    // Moving nodes never touches their content: each entry keeps its historical number.
    list.append(...orderEntries(entries, keep.checked, sort.value as SortDirection).map(entry => entry.node));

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
