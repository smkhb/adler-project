import { randomUUID } from "node:crypto";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import { afterAll, beforeAll, expect, it } from "vitest";
import { getCollectionEntryDetails } from "../../src/application/get-collection-entry-details.js";
import { createCollectionEntryDetailsRepository } from "../../src/infrastructure/postgres/collection-entry-details.js";

const adminUrl = process.env.TEST_DATABASE_URL;
if (!adminUrl) throw new Error("Set TEST_DATABASE_URL to a PostgreSQL database with permission to create test databases.");
const database = "adler_test_" + randomUUID().replaceAll("-", "");
const testUrl = new URL(adminUrl);
testUrl.pathname = "/" + database;
const admin = new Pool({ connectionString: adminUrl });
const pool = new Pool({ connectionString: testUrl.href });
const db = drizzle(pool);
const repository = createCollectionEntryDetailsRepository(db);
const transcription = "  **Zênon\r\n\t*Obra — seleções  \n";
let created = false;

beforeAll(async () => {
  await admin.query(`CREATE DATABASE "${database}" TEMPLATE template0`);
  created = true;
  await migrate(db, { migrationsFolder: "./drizzle" });
  await pool.query(`
    INSERT INTO collections (id, name) VALUES (1, '1972'), (2, '1940');
    INSERT INTO authors (id, name, biography, nationality, birth_year, birth_precision, death_year, death_precision)
      VALUES (1, 'Alfa', NULL, NULL, NULL, NULL, NULL, NULL),
             (2, 'Zênon', 'Biografia', 'Grega', -490, 'approximate', -430, 'exact');
    INSERT INTO works (id, title) VALUES (1, 'Obra');
    INSERT INTO work_groups (id, name) VALUES (2, 'Grupo');
    INSERT INTO work_authors VALUES (1, 1);
    INSERT INTO group_works VALUES (2, 1);
  `);
  await pool.query(
    "INSERT INTO collection_entries (id, collection_id, number, original_text) VALUES (11, 1, 10, $1), (22, 2, 10, 'Outra entrada')",
    [transcription],
  );
  await pool.query(`
    INSERT INTO collection_entry_authors (collection_entry_id, author_id, position, is_marked)
      VALUES (11, 1, 2, false), (11, 2, 1, true);
    INSERT INTO recommendations (id, collection_entry_id, work_id, work_group_id, position, qualifier, is_marked)
      VALUES (4, 11, 1, NULL, 2, NULL, false), (5, 11, NULL, 2, 1, 'seleções', true);
  `);
});

afterAll(async () => {
  await pool.end();
  try {
    if (created) await admin.query(`DROP DATABASE "${database}"`);
  } finally {
    await admin.end();
  }
});

it("reads entry #10 with its verbatim transcription and both lists in source order", async () => {
  expect(await getCollectionEntryDetails(repository, 1, 10)).toEqual({
    collectionId: 1, number: 10, originalText: transcription,
    authors: [
      { authorId: 2, name: "Zênon", biography: "Biografia", nationality: "Grega", isMarked: true,
        birthYear: { year: -490, precision: "approximate" }, deathYear: { year: -430, precision: "exact" } },
      { authorId: 1, name: "Alfa", biography: null, nationality: null, isMarked: false, birthYear: null, deathYear: null },
    ],
    recommendations: [
      { recommendationId: 5, displayName: "Grupo", target: { kind: "workGroup", id: 2 }, qualifier: "seleções", isMarked: true },
      { recommendationId: 4, displayName: "Obra", target: { kind: "work", id: 1 }, qualifier: null, isMarked: false },
    ],
  });
});

it("isolates the second #10 and distinguishes empty lists from a missing entry", async () => {
  expect(await getCollectionEntryDetails(repository, 2, 10)).toEqual({
    collectionId: 2, number: 10, originalText: "Outra entrada", authors: [], recommendations: [],
  });
  expect(await getCollectionEntryDetails(repository, 1, 99)).toBeNull();
});

it.each([
  ["duplicate historical key", "UPDATE collection_entries SET collection_id = 1 WHERE id = 22", "23505"],
  ["duplicate entry author", "INSERT INTO collection_entry_authors VALUES (11, 1, 3)", "23505"],
  ["duplicate work author", "INSERT INTO work_authors VALUES (1, 1)", "23505"],
  ["duplicate group membership", "INSERT INTO group_works VALUES (2, 1)", "23505"],
  ["duplicate author position", "UPDATE collection_entry_authors SET position = 1 WHERE author_id = 1", "23505"],
  ["duplicate recommendation position", "UPDATE recommendations SET position = 1 WHERE id = 4", "23505"],
  ["missing target", "UPDATE recommendations SET work_id = NULL WHERE id = 4", "23514"],
  ["two targets", "UPDATE recommendations SET work_group_id = 2 WHERE id = 4", "23514"],
  ["unknown target", "UPDATE recommendations SET work_id = 99 WHERE id = 4", "23503"],
  ["birth without precision", "UPDATE authors SET birth_precision = NULL WHERE id = 2", "23514"],
  ["death precision without year", "UPDATE authors SET death_year = NULL WHERE id = 2", "23514"],
])("rejects %s", async (_name, statement, code) => {
  await expect(pool.query(statement)).rejects.toMatchObject({ code });
});
