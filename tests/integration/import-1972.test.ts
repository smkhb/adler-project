import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { asc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import { afterAll, beforeAll, beforeEach, expect, it } from "vitest";
import { import1972 } from "../../src/import-1972/import.ts";
import { getCollectionEntryDetails } from "../../src/application/get-collection-entry-details.js";
import { createCollectionEntryDetailsRepository, readCatalog1972 } from "../../src/infrastructure/postgres/collection-entry-details.js";
import { authors, collections, entries, entryAuthors, groupWorks, workAuthors, works } from "../../src/infrastructure/postgres/schema.js";

const adminUrl = process.env.TEST_DATABASE_URL;
if (!adminUrl) throw new Error("Set TEST_DATABASE_URL to a PostgreSQL database with permission to create test databases.");
const database = "adler_test_" + randomUUID().replaceAll("-", "");
const testUrl = new URL(adminUrl);
testUrl.pathname = "/" + database;
const admin = new Pool({ connectionString: adminUrl });
const pool = new Pool({ connectionString: testUrl.href });
const db = drizzle(pool);
const repository = createCollectionEntryDetailsRepository(db);
let source: string;
let created = false;

beforeAll(async () => {
  source = await readFile(new URL("../../docs/fontes/fonte.md", import.meta.url), "utf8");
  await admin.query(`CREATE DATABASE "${database}" TEMPLATE template0`);
  created = true;
  await migrate(db, { migrationsFolder: "./drizzle" });
});

beforeEach(async () => {
  await pool.query("TRUNCATE collections, authors, works, work_groups CASCADE");
});

afterAll(async () => {
  await pool.end();
  try {
    if (created) await admin.query(`DROP DATABASE "${database}"`);
  } finally {
    await admin.end();
  }
});

it("imports the 1972 source and preserves existing data on a rerun", async () => {
  const report = await import1972(db, source);
  expect(report).toEqual({ collectionId: expect.any(Number), inserted: 137, conflicts: [] });
  const { collectionId } = report;
  expect(await db.select().from(collections)).toEqual([
    expect.objectContaining({ id: collectionId, name: "Como Ler Livros (1972)", year: 1972 }),
  ]);

  const stored = await db.select().from(entries).orderBy(asc(entries.number));
  expect(stored.map(entry => entry.number)).toEqual(Array.from({ length: 137 }, (_, index) => index + 1));
  const [transcription, note] = source.split(/\r?\n\r?\n---\r?\n/);
  expect(stored.map(entry => entry.originalText)).toEqual(transcription.split(/\r?\n\r?\n(?=\d+\. )/));
  expect(stored.filter(entry => entry.notes !== null)).toEqual([
    expect.objectContaining({ number: 114, notes: note }),
  ]);

  const catalog = await readCatalog1972(db);
  expect(catalog?.entries.map(entry => [entry.number, entry.originalText, entry.notes])).toEqual(
    stored.map(entry => [entry.number, entry.originalText, entry.notes]),
  );
  expect(catalog?.entries[1].authors).toEqual([]);
  expect(catalog?.entries[2].authors[0].birthYear).toEqual({ year: -525, precision: "approximate" });

  const federalist = await getCollectionEntryDetails(repository, collectionId, 84);
  expect(federalist?.authors.map(author => author.name)).toEqual(["John Jay", "James Madison", "Alexander Hamilton"]);
  const ibsen = await getCollectionEntryDetails(repository, collectionId, 113);
  expect(ibsen?.recommendations.map(recommendation => recommendation.displayName)).toEqual([
    "Peças", "Hedda Gabler", "Casa de Boneca", "O Pato Selvagem",
  ]);
  const ibsenGroup = ibsen?.recommendations[0].target;
  expect(ibsenGroup?.kind).toBe("workGroup");
  expect(catalog?.entries[83].authors).toEqual(federalist?.authors);
  expect(catalog?.entries[112].recommendations).toEqual(ibsen?.recommendations);
  const ibsenWorks = ibsen!.recommendations.slice(1).map(item => item.target.id);
  expect(catalog?.groupMembers.get(ibsenGroup!.id)).toEqual(expect.arrayContaining(ibsenWorks));
  const members = await db.select({ title: works.title }).from(groupWorks)
    .innerJoin(works, eq(groupWorks.workId, works.id)).where(eq(groupWorks.workGroupId, ibsenGroup!.id));
  expect(members.map(member => member.title).sort()).toEqual(["Casa de Boneca", "Hedda Gabler", "O Pato Selvagem"]);

  const einstein = await getCollectionEntryDetails(repository, collectionId, 131);
  expect(einstein?.authors).toEqual([expect.objectContaining({ name: "Albert Einstein", isMarked: true })]);
  const evolution = einstein?.recommendations.find(recommendation => recommendation.displayName === "A Evolução da Física");
  expect(evolution).toMatchObject({ qualifier: "com Leopold Infeld", target: { kind: "work" } });
  const coauthors = await db.select({ name: authors.name }).from(workAuthors)
    .innerJoin(authors, eq(workAuthors.authorId, authors.id)).where(eq(workAuthors.workId, evolution!.target.id));
  expect(coauthors.map(author => author.name).sort()).toEqual(["Albert Einstein", "Leopold Infeld"]);
  const homer = await getCollectionEntryDetails(repository, collectionId, 1);
  expect(homer?.recommendations.map(({ displayName, isMarked }) => [displayName, isMarked])).toEqual([
    ["Ilíada", true], ["Odisseia", true],
  ]);

  expect(catalog?.entries[0].recommendations).toEqual(homer?.recommendations);

  await db.update(entryAuthors).set({ isMarked: false }).where(eq(entryAuthors.authorId, einstein!.authors[0].authorId));
  expect(await import1972(db, source)).toEqual({ collectionId, inserted: 0, conflicts: [] });
  expect(await db.select().from(entries).orderBy(asc(entries.number))).toEqual(stored);
  const reviewed = await getCollectionEntryDetails(repository, collectionId, 131);
  expect(reviewed).toEqual({ ...einstein, authors: [{ ...einstein!.authors[0], isMarked: false }] });
});

it("reports both versions and leaves a partially populated collection intact on conflict", async () => {
  const [collection] = await db.insert(collections).values({ name: "Como Ler Livros (1972)", year: 1972 }).returning();
  const [reviewed] = await db.insert(entries).values({
    collectionId: collection.id, number: 114, originalText: "Transcrição revisada", notes: "Nota revisada",
  }).returning();
  const [transcription, incomingNotes] = source.split(/\r?\n\r?\n---\r?\n/);
  const incoming = transcription.split(/\r?\n\r?\n(?=\d+\. )/)[113];

  expect(await import1972(db, source)).toEqual({
    collectionId: collection.id, inserted: 0, conflicts: [{
      number: 114, stored: reviewed.originalText, incoming, storedNotes: reviewed.notes, incomingNotes,
    }],
  });
  expect(await db.select().from(entries)).toEqual([reviewed]);
  expect(await db.select().from(authors)).toEqual([]);
  expect(await db.select().from(works)).toEqual([]);
});

it("identifies the batch collection by both its name and its year", async () => {
  await db.insert(collections).values([
    { name: "Como Ler Livros (1972)", year: 1940 },
    { name: "Outra coleção", year: 1972 },
  ]);
  expect(await readCatalog1972(db)).toBeNull();

  await db.insert(collections).values([
    { name: "Como Ler Livros (1972)", year: 1972 },
    { name: "Como Ler Livros (1972)", year: 1972 },
  ]);
  await expect(readCatalog1972(db)).rejects.toThrow("Ambiguous 1972 catalog collection.");
});
