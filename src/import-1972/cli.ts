import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import { postgresPoolConfig } from "../infrastructure/postgres/connection-options.ts";
import { import1972 } from "./import.ts";

if (!process.env.DATABASE_URL) {
  console.error("Set DATABASE_URL before running db:setup or import:1972.");
  process.exit(1);
}

const ca = await readFile(new URL("../../certs/supabase-ca.crt", import.meta.url), "utf8");
const pool = new Pool({ ...postgresPoolConfig(process.env.DATABASE_URL, ca), connectionTimeoutMillis: 10_000 });
const db = drizzle(pool);
let stage = "migration";
try {
  if (process.argv.includes("--migrate")) {
    console.error("Applying PostgreSQL migrations…");
    await migrate(db, { migrationsFolder: fileURLToPath(new URL("../../drizzle/", import.meta.url)) });
    console.error("PostgreSQL migrations complete.");
  }

  stage = "1972 import";
  console.error("Importing the 1972 collection…");
  const source = await readFile(new URL("../../docs/fontes/fonte.md", import.meta.url), "utf8");
  const result = await import1972(db, source);
  console.log(JSON.stringify(result, null, 2));
  if (result.conflicts.length) process.exitCode = 1;
} catch (error) {
  // PostgreSQL and Drizzle errors can include connection details or query values.
  const cause = error instanceof Error ? error.cause ?? error : error;
  const code = cause && typeof cause === "object" && "code" in cause ? cause.code : undefined;
  const reason = typeof code === "string" && /^[A-Z0-9_]{1,32}$/.test(code) ? ` (${code})` : "";
  console.error(`Database setup failed during ${stage}${reason}.`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
