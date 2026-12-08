import { randomUUID } from "node:crypto";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool, type PoolClient } from "pg";
import { afterAll, beforeAll, expect, it } from "vitest";

const adminUrl = process.env.TEST_DATABASE_URL;
if (!adminUrl) throw new Error("Set TEST_DATABASE_URL to a PostgreSQL database with permission to create test databases and roles.");
const database = "adler_test_" + randomUUID().replaceAll("-", "");
const testUrl = new URL(adminUrl);
testUrl.pathname = "/" + database;
const admin = new Pool({ connectionString: adminUrl });
const pool = new Pool({ connectionString: testUrl.href });
let created = false;

const readerTables = [
  "collections", "collection_entries", "authors", "collection_entry_authors",
  "recommendations", "works", "work_groups", "group_works",
];
const catalogTables = [...readerTables, "work_authors"];

async function asReader<T>(work: (client: PoolClient) => Promise<T>) {
  const client = await pool.connect();
  try {
    await client.query("SET ROLE adler_catalog_reader");
    return await work(client);
  } finally {
    await client.query("RESET ROLE");
    client.release();
  }
}

beforeAll(async () => {
  await admin.query(`CREATE DATABASE "${database}" TEMPLATE template0`);
  created = true;
  await migrate(drizzle(pool), { migrationsFolder: "./drizzle" });
  await pool.query(`
    INSERT INTO collections (id, name) VALUES (1, '1972');
    INSERT INTO authors (id, name) VALUES (1, 'Autor');
    INSERT INTO works (id, title) VALUES (1, 'Obra');
    INSERT INTO work_groups (id, name) VALUES (1, 'Grupo');
    INSERT INTO work_authors VALUES (1, 1);
    INSERT INTO group_works VALUES (1, 1);
    INSERT INTO collection_entries (id, collection_id, number, original_text) VALUES (1, 1, 1, 'Autor');
    INSERT INTO collection_entry_authors (collection_entry_id, author_id, position, is_marked) VALUES (1, 1, 1, false);
    INSERT INTO recommendations (id, collection_entry_id, work_id, position, is_marked) VALUES (1, 1, 1, 1, false);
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

it("catalog_reader can read every catalog table after migrations", async () => {
  const counts = await asReader(async client => {
    const result: Record<string, number> = {};
    for (const table of readerTables) {
      result[table] = (await client.query(`SELECT count(*)::int AS n FROM public.${table}`)).rows[0].n;
    }
    return result;
  });
  expect(counts).toEqual(Object.fromEntries(readerTables.map(table => [table, 1])));
});

it("catalog_reader cannot insert, update or delete catalog rows", async () => {
  const attempts = [
    "INSERT INTO collections (name) VALUES ('Intrusa')",
    "UPDATE collection_entries SET original_text = 'Alterado' WHERE id = 1",
    "DELETE FROM recommendations WHERE id = 1",
    "TRUNCATE collections CASCADE",
    "SELECT * FROM work_authors",
  ];
  for (const statement of attempts) {
    await expect(asReader(client => client.query(statement)), statement)
      .rejects.toMatchObject({ code: "42501" });
  }
  const { rows } = await pool.query("SELECT original_text FROM collection_entries WHERE id = 1");
  expect(rows).toEqual([{ original_text: "Autor" }]);
});

it("migrations apply on PostgreSQL without Supabase roles", async () => {
  const apiRoles = await pool.query("SELECT rolname FROM pg_roles WHERE rolname IN ('anon', 'authenticated')");
  expect(apiRoles.rows).toEqual([]);

  const applied = await pool.query("SELECT count(*)::int AS n FROM drizzle.__drizzle_migrations");
  expect(applied.rows[0].n).toBe(2);

  const security = await pool.query(
    "SELECT relname, relrowsecurity FROM pg_class WHERE relnamespace = 'public'::regnamespace AND relkind = 'r' ORDER BY relname",
  );
  expect(security.rows).toEqual([...catalogTables].sort().map(relname => ({ relname, relrowsecurity: true })));
});
