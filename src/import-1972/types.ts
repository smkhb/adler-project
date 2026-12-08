type Year = [number, "exact" | "approximate"];

export interface CatalogAuthor {
  name: string;
  marked?: boolean;
  birth?: Year;
  death?: Year;
}

type Recommendation = ({ work: string; group?: never } | { group: string; work?: never }) & {
  marked?: boolean;
  qualifier?: string;
  memberOf?: string;
  authors?: string[];
};

export interface CatalogEntry {
  number: number;
  authors: CatalogAuthor[];
  recommendations: Recommendation[];
}
