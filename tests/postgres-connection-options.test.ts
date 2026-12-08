import { expect, it } from "vitest";
import { postgresPoolConfig } from "../src/infrastructure/postgres/connection-options.ts";

const ca = "-----BEGIN CERTIFICATE-----\nCA\n-----END CERTIFICATE-----\n";

it("connects as written when the URL has no sslmode", () => {
  const url = "postgresql://reader:secret@localhost:5432/catalog";
  expect(postgresPoolConfig(url, ca)).toEqual({ connectionString: url });
});

it("verifies the server against the CA when sslmode is verify-full", () => {
  const config = postgresPoolConfig(
    "postgresql://reader.ref:secret@aws-0-us-west-2.pooler.supabase.com:5432/postgres?sslmode=verify-full&application_name=catalog",
    ca,
  );
  expect(config).toEqual({
    connectionString: "postgresql://reader.ref:secret@aws-0-us-west-2.pooler.supabase.com:5432/postgres?application_name=catalog",
    ssl: { ca, rejectUnauthorized: true },
  });
});

it.each(["disable", "prefer", "require", "verify-ca", "no-verify"])("refuses sslmode=%s", mode => {
  expect(() => postgresPoolConfig(`postgresql://reader:secret@db.example.com/catalog?sslmode=${mode}`, ca))
    .toThrow("use verify-full or leave it out");
});

it("reports an invalid URL without repeating it", () => {
  let error: unknown;
  try {
    postgresPoolConfig("postgresql://reader:se cret@[bad/catalog", ca);
  } catch (caught) {
    error = caught;
  }
  expect(error).toBeInstanceOf(Error);
  expect(JSON.stringify(error, Object.getOwnPropertyNames(error))).not.toContain("se cret");
});
