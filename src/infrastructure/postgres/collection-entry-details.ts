import { and, eq, inArray, sql, type SQL } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { catalog1972, type Catalog1972Details } from "../../application/catalog-1972.js";
import type { CollectionEntryDetails, CollectionEntryDetailsRepository } from "../../application/get-collection-entry-details.js";
import type { CollectionEntryAuthor, HistoricalYear } from "../../application/get-collection-entry-authors.js";
import type { CollectionEntryRecommendation } from "../../application/get-collection-entry-recommendations.js";
import { createRecommendationTarget } from "../../domain/recommendation-target.js";
import { authors, collections, entries, entryAuthors, groupWorks, recommendations, workGroups, works } from "./schema.js";

const readOptions = { isolationLevel: "repeatable read", accessMode: "read only" } as const;

function historicalYear(year: number | null, precision: HistoricalYear["precision"] | null): HistoricalYear | null {
  return year !== null && precision !== null ? { year, precision } : null;
}

function groupById<Row, Value>(
  rows: readonly Row[], getId: (row: Row) => number, map: (row: Row) => Value,
): Map<number, Value[]> {
  const groups = new Map<number, Value[]>();
  for (const row of rows) {
    const id = getId(row);
    const item = map(row);
    const group = groups.get(id);
    if (group) group.push(item);
    else groups.set(id, [item]);
  }
  return groups;
}

async function readDetails(db: NodePgDatabase, entryFilter: SQL | undefined) {
  const entryRows = await db.select().from(entries).where(entryFilter).orderBy(entries.number);
  if (!entryRows.length) return [];
  const ids = entryRows.map(entry => entry.id);
  const authorRows = await db.select({ entryId: entryAuthors.entryId, author: authors, isMarked: entryAuthors.isMarked })
    .from(entryAuthors).innerJoin(authors, eq(authors.id, entryAuthors.authorId))
    .where(inArray(entryAuthors.entryId, ids)).orderBy(entryAuthors.position);
  const recommendationRows = await db.select({
    entryId: recommendations.entryId,
    recommendationId: recommendations.id,
    workId: recommendations.workId,
    workGroupId: recommendations.workGroupId,
    displayName: sql<string>`coalesce(${works.title}, ${workGroups.name})`,
    qualifier: recommendations.qualifier,
    isMarked: recommendations.isMarked,
  }).from(recommendations)
    .leftJoin(works, eq(works.id, recommendations.workId))
    .leftJoin(workGroups, eq(workGroups.id, recommendations.workGroupId))
    .where(inArray(recommendations.entryId, ids)).orderBy(recommendations.position);

  const authorsByEntry = groupById(authorRows, row => row.entryId, ({ author, isMarked }): CollectionEntryAuthor => ({
    authorId: author.id,
    name: author.name,
    biography: author.biography,
    nationality: author.nationality,
    birthYear: historicalYear(author.birthYear, author.birthPrecision),
    deathYear: historicalYear(author.deathYear, author.deathPrecision),
    isMarked,
  }));
  const recommendationsByEntry = groupById(
    recommendationRows, row => row.entryId,
    ({ entryId, workId, workGroupId, ...fields }): CollectionEntryRecommendation => ({
      ...fields, target: createRecommendationTarget({ workId, workGroupId }),
    }),
  );

  return entryRows.map(entry => ({
    notes: entry.notes,
    details: {
      collectionId: entry.collectionId,
      number: entry.number,
      originalText: entry.originalText,
      authors: authorsByEntry.get(entry.id) ?? [],
      recommendations: recommendationsByEntry.get(entry.id) ?? [],
    } satisfies CollectionEntryDetails,
  }));
}

export function createCollectionEntryDetailsRepository(db: NodePgDatabase): CollectionEntryDetailsRepository {
  return {
    findDetailsByEntry(collectionId, entryNumber) {
      return db.transaction(async tx => {
        const [entry] = await readDetails(tx, and(eq(entries.collectionId, collectionId), eq(entries.number, entryNumber)));
        return entry?.details ?? null;
      }, readOptions);
    },
  };
}

export function readCatalog1972(db: NodePgDatabase): Promise<Catalog1972Details | null> {
  return db.transaction(async tx => {
    const matches = await tx.select({ id: collections.id }).from(collections)
      .where(and(eq(collections.name, catalog1972.name), eq(collections.year, catalog1972.year)))
      .limit(2);
    if (!matches.length) return null;
    if (matches.length > 1) throw new Error("Ambiguous 1972 catalog collection.");

    const rows = await readDetails(tx, eq(entries.collectionId, matches[0].id));
    const groupIds = new Set<number>();
    for (const { details } of rows) {
      for (const { target } of details.recommendations) {
        if (target.kind === "workGroup") groupIds.add(target.id);
      }
    }
    const memberships = await tx.select().from(groupWorks).where(inArray(groupWorks.workGroupId, [...groupIds]));
    return {
      entries: rows.map(({ details, notes }) => ({ ...details, notes })),
      groupMembers: groupById(memberships, row => row.workGroupId, row => row.workId),
    };
  }, readOptions);
}
