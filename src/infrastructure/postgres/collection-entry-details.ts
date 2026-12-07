import { and, eq, sql } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import type { CollectionEntryDetailsRepository } from "../../application/get-collection-entry-details.js";
import type { HistoricalYear } from "../../application/get-collection-entry-authors.js";
import { createRecommendationTarget } from "../../domain/recommendation-target.js";
import { authors, entries, entryAuthors, recommendations, workGroups, works } from "./schema.js";

function historicalYear(year: number | null, precision: HistoricalYear["precision"] | null): HistoricalYear | null {
  return year !== null && precision !== null ? { year, precision } : null;
}

export function createCollectionEntryDetailsRepository(db: NodePgDatabase): CollectionEntryDetailsRepository {
  return {
    findDetailsByEntry(collectionId, entryNumber) {
      return db.transaction(async tx => {
        const [entry] = await tx.select().from(entries)
          .where(and(eq(entries.collectionId, collectionId), eq(entries.number, entryNumber)));
        if (!entry) return null;

        const authorRows = await tx.select({ author: authors, isMarked: entryAuthors.isMarked })
          .from(entryAuthors).innerJoin(authors, eq(authors.id, entryAuthors.authorId))
          .where(eq(entryAuthors.entryId, entry.id)).orderBy(entryAuthors.position);

        const recommendationRows = await tx.select({
          recommendationId: recommendations.id,
          workId: recommendations.workId,
          workGroupId: recommendations.workGroupId,
          displayName: sql<string>`coalesce(${works.title}, ${workGroups.name})`,
          qualifier: recommendations.qualifier,
          isMarked: recommendations.isMarked,
        }).from(recommendations)
          .leftJoin(works, eq(works.id, recommendations.workId))
          .leftJoin(workGroups, eq(workGroups.id, recommendations.workGroupId))
          .where(eq(recommendations.entryId, entry.id)).orderBy(recommendations.position);

        return {
          collectionId: entry.collectionId,
          number: entry.number,
          originalText: entry.originalText,
          authors: authorRows.map(({ author, isMarked }) => ({
            authorId: author.id,
            name: author.name,
            biography: author.biography,
            nationality: author.nationality,
            birthYear: historicalYear(author.birthYear, author.birthPrecision),
            deathYear: historicalYear(author.deathYear, author.deathPrecision),
            isMarked,
          })),
          recommendations: recommendationRows.map(({ workId, workGroupId, ...fields }) => ({
            ...fields, target: createRecommendationTarget({ workId, workGroupId }),
          })),
        };
      }, { isolationLevel: "repeatable read", accessMode: "read only" });
    },
  };
}
