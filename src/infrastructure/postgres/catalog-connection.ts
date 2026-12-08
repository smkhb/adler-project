import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import supabaseCa from "../../../certs/supabase-ca.crt?raw";
import { postgresPoolConfig } from "./connection-options.ts";

let catalogDb: NodePgDatabase | undefined;

export function getCatalogDatabase() {
  if (catalogDb) return catalogDb;
  const connectionString = process.env.CATALOG_DATABASE_URL;
  if (!connectionString) throw new Error("Missing catalog database connection.");

  const pool = new Pool({
    ...postgresPoolConfig(connectionString, supabaseCa),
    max: 2,
    connectionTimeoutMillis: 3000,
    statement_timeout: 3000,
    query_timeout: 4000,
  });
  pool.on("error", () => console.error("An idle catalog database connection failed."));
  catalogDb = drizzle(pool);
  return catalogDb;
}
