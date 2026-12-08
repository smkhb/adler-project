# 📚 Adler Catalog

A public bibliographic catalog for exploring the reading lists recommended in ***How to Read a Book*** by Mortimer J. Adler (1940 and 1972 editions), built to let readers discover, search and relate authors, works and recommendations while staying faithful to the historical sources.

> **Status: v0.2.0 PostgreSQL reads and 1972 import.**
> See [progress.md](progress.md) for scope and verification.

## Running the core locally

Use Node.js 26.14.0 (also recorded in `.nvmrc`) and npm. From the repository root run:

```sh
npm ci
npm test
npm run typecheck
```

The unit tests run in memory. To run the integration suite, set `TEST_DATABASE_URL` to a PostgreSQL connection URL for a role with `CREATEDB` permission, then run `npm run test:integration`. The suite creates a uniquely named database, applies the committed migration and drops the test database after the run.

The Drizzle schema is in `src/infrastructure/postgres/schema.ts`. Use `npx drizzle-kit generate` after a schema change and review the generated SQL. To apply committed migrations to a development database, set `DATABASE_URL` and run `npx drizzle-kit migrate`.

## Importing the 1972 collection

Set `DATABASE_URL` to the PostgreSQL database that should receive the 1972 collection. From the repository root run:

```sh
npx drizzle-kit migrate
npm run import:1972
```

The command reads [`docs/fontes/fonte.md`](docs/fontes/fonte.md) and prints a JSON report. `collectionId` identifies the collection, `inserted` counts new entries, and `conflicts` lists differences between stored and incoming transcriptions or notes. Expect 137 inserts on a fresh database and zero inserts on an unchanged rerun.

A conflict report includes the entry number and both versions. The command exits with status `1` and leaves the collection entries as they were. Changes to structured data such as authorship, groups, and markers are handled through editorial review.

<img width="1213" height="1104" alt="Adler Catalog data model: collections, entries, authors, works, work groups and recommendations" src="https://github.com/user-attachments/assets/b0ed2574-2295-4d69-b81f-d76e81cfef19" />

## 🧐 Why this repository is worth a look

This project shows how I approach software **before writing code**: understanding the domain, writing down the rules and making trade-offs explicit.

- **Traceable requirements:** functional requirements (`RF-xxx`) and business rules (`RN-xxx`) with stable IDs. Items removed from scope keep their IDs, so the history of decisions stays visible.
- **Acceptance criteria** in *given / when / then* format, ready to become tests.
- **Explicit trade-offs:** for example, historical dates are stored as optional integers, and an unknown date is left empty rather than estimated, to avoid presenting false precision.
- **Recommendation integrity:** a recommendation must point to exactly one target (a work *or* a group of works). The domain and PostgreSQL migration both enforce this rule:
  ```sql
  CHECK (num_nonnulls(work_id, work_group_id) = 1)
  ```
- **Relational model separated from the domain model:** nine tables as a starting point for persistence, without assuming nine domain classes. Aggregates will come from real behavior and invariants.
- **Open questions written down** instead of hidden, such as how to pick the reference author for entries with several authors.

## 🧭 Product principles

1. **Faithful to the source:** original text, numbering and markers are preserved and kept apart from enriched data.
2. **Discovery without losing context:** search and sorting never change an entry's historical number.
3. **A work is not an edition:** recommendations point to intellectual works, not to a specific commercial edition.
4. **Incremental delivery:** a usable public catalog comes before accounts, administration and community features.

## 🗺️ Planned releases

| Release | Milestone |
| --- | --- |
| `v0.1.0` | Domain and application core, with unit tests. No framework, HTTP or database |
| `v0.2.0` | Infrastructure: PostgreSQL, migrations, adapters and import of the 1972 list |
| `v0.3.0` | Web application integrated with the core |
| `v1.0.0` | Public catalog of the 1972 list, with search by author or work and alphabetical sorting |

Later milestones (the 1940 list, author pages, administration, personal library) are described in the product vision.

## 📖 Documentation

> The documentation is written in Brazilian Portuguese.

- [`docs/product-vision.md`](docs/product-vision.md): purpose, principles, scope and roadmap
- [`docs/requirements/functional.md`](docs/requirements/functional.md): functional requirements and acceptance criteria
- [`docs/requirements/business-rules.md`](docs/requirements/business-rules.md): domain vocabulary, invariants and trade-offs
- [`docs/requirements/non-functional.md`](docs/requirements/non-functional.md): quality attributes and engineering constraints
- [`docs/assets/diagrams/`](docs/assets/diagrams/): data model in DBML

## 🛠️ Engineering approach

Core-first: documented requirements and rules → domain and application modeling → isolated unit tests → infrastructure → interface. DDD and Clean Architecture are applied where they produce clearer boundaries, invariants and tests, not by default. Relevant decisions will be recorded as ADRs.

## 📄 License

Distributed under the [MIT](LICENSE) license.
