import { catalog1972 } from "../application/catalog-1972.ts";
import { catalog } from "./catalog.ts";

export function prepareCatalog(source: string) {
  const sections = source.split(/\r?\n\r?\n---\r?\n/);
  if (sections.length !== 2 || !sections[1].startsWith("¹ ")) {
    throw new Error("Expected the concluding note for Contos¹.");
  }
  const blocks = sections[0].split(/\r?\n\r?\n(?=\d+\. )/);
  if (blocks.length !== catalog1972.entryCount || catalog.length !== catalog1972.entryCount) {
    throw new Error(`Expected ${catalog1972.entryCount} entries.`);
  }
  const knownAuthors = new Set(catalog.flatMap(entry => entry.authors.map(author => author.name)));
  knownAuthors.add("Leopold Infeld"); // Named on the work in entry #131.
  return catalog.map((entry, index) => {
    const originalText = blocks[index];
    if (entry.number !== index + 1 || !originalText.startsWith(entry.number + ". ")) {
      throw new Error(`Unexpected entry at position ${index + 1}.`);
    }
    const groups = new Set<string>();
    for (const item of entry.recommendations) {
      if (item.group) groups.add(item.group);
      if (item.memberOf && !groups.has(item.memberOf)) throw new Error(`Unknown group in #${entry.number}.`);
      if (item.authors?.some(name => !knownAuthors.has(name))) throw new Error(`Unknown author in #${entry.number}.`);
    }
    const notes = entry.number === 114 ? sections[1] : null;
    if (notes && !originalText.includes("Contos¹")) throw new Error("Missing footnote reference in #114.");
    return { ...entry, originalText, notes };
  });
}
