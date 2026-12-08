import { readFile } from "node:fs/promises";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { import1972 } from "./import.ts";

if (!process.env.DATABASE_URL) throw new Error("Set DATABASE_URL before running import:1972.");
const source = await readFile(new URL("../../docs/fontes/fonte.md", import.meta.url), "utf8");
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
try {
  const result = await import1972(drizzle(pool), source);
  console.log(JSON.stringify(result, null, 2));
  if (result.conflicts.length) process.exitCode = 1;
} finally {
  await pool.end();
}
