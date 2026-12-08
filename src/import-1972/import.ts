import { eq, sql } from "drizzle-orm";
import { catalog1972 } from "../application/catalog-1972.ts";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { authors, collections, entries, entryAuthors, groupWorks, recommendations, workAuthors, workGroups, works } from "../infrastructure/postgres/schema.ts";
import { prepareCatalog } from "./source.ts";
import type { CatalogAuthor } from "./types.ts";

export async function import1972(db: NodePgDatabase, source: string) {
  const catalog = prepareCatalog(source);
  return db.transaction(async tx => {
    // Serialize concurrent operators even before the collection exists.
    await tx.execute(sql`select pg_advisory_xact_lock(1972, 137)`);
    const matches = await tx.select().from(collections).where(eq(collections.name, catalog1972.name));
    if (matches.length > 1 || (matches[0] && matches[0].year !== catalog1972.year)) {
      throw new Error("Ambiguous collection identity for the 1972 import.");
    }
    const collection = matches[0] ?? (await tx.insert(collections).values({
      name: catalog1972.name, year: catalog1972.year, source: "Como Ler Livros, Apêndice A",
    }).returning())[0];
    const stored = await tx.select().from(entries).where(eq(entries.collectionId, collection.id)).for("update");
    const byNumber = new Map(stored.map(row => [row.number, row]));
    const conflicts = catalog.flatMap(entry => {
      const row = byNumber.get(entry.number);
      if (!row || (row.originalText === entry.originalText && row.notes === entry.notes)) return [];
      return [{
        number: entry.number, stored: row.originalText, incoming: entry.originalText,
        storedNotes: row.notes, incomingNotes: entry.notes,
      }];
    });
    let inserted = 0;
    const report = () => ({ collectionId: collection.id, inserted, conflicts });
    if (conflicts.length) return report();

    for (const entry of catalog) {
      if (byNumber.has(entry.number)) continue;
      const [row] = await tx.insert(entries).values({
        collectionId: collection.id, number: entry.number, originalText: entry.originalText, notes: entry.notes,
      }).returning({ id: entries.id });
      const authorIds = new Map<string, number>();
      async function insertAuthor(author: CatalogAuthor) {
        const [record] = await tx.insert(authors).values({
          name: author.name, birthYear: author.birth?.[0], birthPrecision: author.birth?.[1],
          deathYear: author.death?.[0], deathPrecision: author.death?.[1],
        }).returning({ id: authors.id });
        authorIds.set(author.name, record.id);
        return record.id;
      }
      for (const [index, author] of entry.authors.entries()) {
        const authorId = await insertAuthor(author);
        await tx.insert(entryAuthors).values({ entryId: row.id, authorId, position: index + 1, isMarked: author.marked });
      }
      const groupIds = new Map<string, number>();
      for (const [index, item] of entry.recommendations.entries()) {
        let workId: number | undefined;
        let workGroupId: number | undefined;
        if (item.group !== undefined) {
          const [group] = await tx.insert(workGroups).values({ name: item.group }).returning({ id: workGroups.id });
          workGroupId = group.id;
          groupIds.set(item.group, group.id);
        } else {
          const [work] = await tx.insert(works).values({ title: item.work }).returning({ id: works.id });
          workId = work.id;
          for (const name of item.authors ?? entry.authors.map(author => author.name)) {
            const authorId = authorIds.get(name) ?? await insertAuthor({ name });
            await tx.insert(workAuthors).values({ workId, authorId });
          }
          if (item.memberOf) {
            await tx.insert(groupWorks).values({ workId, workGroupId: groupIds.get(item.memberOf)! });
          }
        }
        await tx.insert(recommendations).values({
          entryId: row.id, position: index + 1, workId, workGroupId, isMarked: item.marked, qualifier: item.qualifier,
        });
      }
      inserted++;
    }
    return report();
  });
}
