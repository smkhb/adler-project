import type { CollectionEntryDetails } from "./get-collection-entry-details.js";

export const catalog1972 = {
  name: "Como Ler Livros (1972)",
  year: 1972,
  entryCount: 137,
} as const;

export interface Catalog1972Entry extends CollectionEntryDetails {
  readonly notes: string | null;
}

export interface Catalog1972Details {
  readonly entries: readonly Catalog1972Entry[];
  readonly groupMembers: ReadonlyMap<number, readonly number[]>;
}
