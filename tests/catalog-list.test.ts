import { describe, expect, it } from "vitest";
import { matches, normalize, orderEntries, type ListEntry } from "../src/scripts/catalog-list.js";

const entry = (number: number, authors: string[], works: string[]): ListEntry => ({
  number,
  authors: authors.join("\n"),
  works: works.join("\n"),
  sortKey: authors[0] ?? works[0],
});

const homero = entry(1, ["Homero"], ["Ilíada", "Odisseia"]);
const platao = entry(10, ["Platão"], ["Diálogos"]);
const aristoteles = entry(11, ["Aristóteles"], ["Obras"]);
const shakespeare = entry(48, ["William Shakespeare"], ["Peças", "Hamlet", "Rei Lear"]);
const zola = entry(80, ["Émile Zola"], ["Germinal"]);
const coauthors = entry(92, ["Alexander Hamilton", "James Madison", "John Jay"], ["O Federalista"]);
const historical = [homero, platao, aristoteles, shakespeare, zola, coauthors];

const numbers = (entries: readonly ListEntry[]) => entries.map(item => item.number);

describe("catalog list: search and order (RF-010 to RF-022)", () => {
  it("RF-013/RF-019: com preservação ativa, os resultados da busca seguem a numeração histórica", () => {
    const found = [zola, platao, coauthors].filter(item => matches(item, "author", "a"));
    expect(numbers(orderEntries(found, true, "az"))).toEqual([10, 80, 92]);
    expect(numbers(orderEntries(found, true, "za"))).toEqual([10, 80, 92]);
  });

  it("RF-014: A–Z ordena por autor sem alterar o número histórico (#80 antes de #10 continua #80 e #10)", () => {
    const ordered = orderEntries([platao, zola], false, "az");
    expect(ordered).toEqual([zola, platao]);
    expect(numbers(ordered)).toEqual([80, 10]);
  });

  it("RF-015: Z–A inverte a ordem alfabética", () => {
    expect(numbers(orderEntries(historical, false, "az"))).toEqual([92, 11, 80, 1, 10, 48]);
    expect(numbers(orderEntries(historical, false, "za"))).toEqual([48, 10, 1, 80, 11, 92]);
  });

  it("RF-022: reativar a preservação restaura a sequência original", () => {
    const sorted = orderEntries(historical, false, "za");
    expect(numbers(orderEntries(sorted, true, "za"))).toEqual([1, 10, 11, 48, 80, 92]);
  });

  it("RF-011: escopo Autor busca nomes; escopo Obra busca títulos, inclusive obras dentro de grupos", () => {
    expect(matches(shakespeare, "author", "shakespeare")).toBe(true);
    expect(matches(shakespeare, "work", "shakespeare")).toBe(false);
    expect(matches(shakespeare, "work", "hamlet")).toBe(true);
    expect(matches(shakespeare, "author", "hamlet")).toBe(false);
  });

  it("busca ignora acentos e maiúsculas (\"platao\" encontra \"Platão\")", () => {
    expect(matches(platao, "author", "platao")).toBe(true);
    expect(matches(platao, "author", "PLATÃO")).toBe(true);
    expect(matches(homero, "work", "iliada")).toBe(true);
    expect(normalize("  Émile ZOLA ")).toBe("emile zola");
  });

  it("busca vazia mantém todas as entradas", () => {
    expect(historical.every(item => matches(item, "author", "   "))).toBe(true);
  });

  it("coautoria usa o primeiro autor da fonte como chave (TODO)", () => {
    expect(matches(coauthors, "author", "madison")).toBe(true);
    const ordered = orderEntries([coauthors, aristoteles], false, "az");
    expect(numbers(ordered)).toEqual([92, 11]);
  });
});
