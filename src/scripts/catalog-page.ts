import { matches, orderEntries, type ListEntry, type SearchScope, type SortDirection } from "./catalog-list.js";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const scrollBehavior = (): ScrollBehavior => (reducedMotion.matches ? "auto" : "smooth");

// Back-to-top button, shown once the reader is well into the page.
const toTop = document.getElementById("to-top");
const syncToTop = () => toTop?.classList.toggle("show", scrollY > 900);
addEventListener("scroll", syncToTop, { passive: true });
syncToTop();
toTop?.addEventListener("click", () => {
  scrollTo({ top: 0, behavior: scrollBehavior() });
  document.querySelector<HTMLElement>(".brand")?.focus({ preventScroll: true });
});

// Reading progress: CSS drives it with a scroll timeline; this covers browsers without one.
const progress = document.querySelector<HTMLElement>(".topbar .progress");
if (progress && !CSS.supports("animation-timeline: scroll()")) {
  const syncProgress = () => {
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${scrollable > 0 ? Math.min(scrollY / scrollable, 1) : 0})`;
  };
  addEventListener("scroll", syncProgress, { passive: true });
  addEventListener("resize", syncProgress, { passive: true });
  syncProgress();
}

setUpScrollSpy();

// Arriving at #entrada-N (on load or by link): open it, centre it and flash its row once.
function highlightHashEntry() {
  const entry = location.hash.startsWith("#entrada-") ? document.getElementById(location.hash.slice(1)) : null;
  if (!entry?.classList.contains("entry") || entry.hidden) return;
  entry.querySelector(":scope > details")?.setAttribute("open", "");
  entry.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
  entry.classList.remove("flash");
  void entry.offsetWidth; // restart the animation when the same entry is linked twice
  entry.classList.add("flash");
}
addEventListener("hashchange", highlightHashEntry);
highlightHashEntry();

/**
 * Highlights the top-bar link of the section being read: the last section whose top has passed
 * 40% of the viewport height. The observer only watches that line, so nothing runs on every
 * scroll event; each crossing re-reads the four section positions.
 */
function setUpScrollSpy() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>(".nav a[href^='#']")];
  const sections = links
    .map(link => document.getElementById(link.hash.slice(1)))
    .filter((section): section is HTMLElement => section !== null);
  if (sections.length === 0) return;

  const update = () => {
    const line = innerHeight * .4;
    const current = sections.filter(section => section.getBoundingClientRect().top < line).at(-1);
    for (const link of links) {
      const on = link.hash === `#${current?.id}`;
      link.classList.toggle("on", on);
      if (on) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  };
  // The root is the top 40% of the viewport: a section's top crossing its bottom edge fires.
  const observer = new IntersectionObserver(update, { rootMargin: "0px 0px -60% 0px" });
  for (const section of sections) observer.observe(section);
}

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

  /** Order changes slide the entries into place; typing a search never animates. */
  function renderSliding() {
    if (reducedMotion.matches || !document.startViewTransition) render();
    else document.startViewTransition(render);
  }

  query.addEventListener("input", render);
  sort.addEventListener("change", renderSliding);
  keep.addEventListener("change", () => {
    syncSortControls();
    renderSliding();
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

  // The top-bar button and the "/" key both bring the reader to the search field.
  const catalogSection = document.getElementById("catalogo");
  const goToSearch = () => {
    catalogSection?.scrollIntoView({ behavior: scrollBehavior() });
    query.focus({ preventScroll: true });
  };
  const navSearch = document.getElementById("nav-search");
  navSearch?.addEventListener("click", goToSearch);

  document.addEventListener("keydown", event => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    if (target instanceof Element && target.closest("input, textarea, select, [contenteditable]")) return;
    event.preventDefault();
    goToSearch();
  });

  // The browser may restore form state on reload, so derive everything from the controls.
  syncSortControls();
  toolbar.hidden = false;
  if (navSearch) navSearch.hidden = false;
  render();
}
