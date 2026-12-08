import type { PoolConfig } from "pg";

/**
 * Turns a connection URL into pool options. A URL with `sslmode=verify-full`
 * connects over TLS and accepts only a server certificate signed by `ca` and
 * issued for the URL's host. A URL without `sslmode` connects as written, which
 * suits local databases. Other modes are refused because they would skip
 * certificate checks or, in later `pg` versions, change meaning.
 */
export function postgresPoolConfig(url: string, ca: string): PoolConfig {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    // Node's error keeps the input, which would print the password.
    throw new Error("The database URL is not a valid URL.");
  }
  const mode = parsed.searchParams.get("sslmode");
  if (mode === null) return { connectionString: url };
  if (mode !== "verify-full") {
    throw new Error("Unsupported sslmode in the database URL: use verify-full or leave it out.");
  }
  // pg would rebuild TLS options from the URL and drop the CA given here.
  parsed.searchParams.delete("sslmode");
  return { connectionString: parsed.href, ssl: { ca, rejectUnauthorized: true } };
}
