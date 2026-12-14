
# 🏛️ Adler Catalog
**The 137 works from the reading list in _How to Read a Book_, from Homer to Solzhenitsyn, organized so you can search and explore them.**

<img width="1280" height="668" alt="a" src="https://github.com/user-attachments/assets/8c056879-2ed5-4109-8327-3a554a5c3010" />


<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Astro](https://img.shields.io/badge/Astro-BC52EE?style=flat-square&logo=astro&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Drizzle](https://img.shields.io/badge/Drizzle-C5F74F?style=flat-square&logo=drizzle&logoColor=black)
![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white)
![AWS Amplify](https://img.shields.io/badge/AWS_Amplify-FF9900?style=flat-square&logo=awsamplify&logoColor=white)

   
· **[🌐 Open the catalog](https://adler-project.amplify.app)** · **[🧑‍💻 Run it locally](#-getting-started)** · **[📖 Docs](#-documentation)**
</div>

---

## ✨ What is this?

In the appendix of **_How to Read a Book_** (1972 revised edition), Mortimer J. Adler and Charles Van Doren put together a list of the authors and works they thought could reward a lifetime of reading: about three thousand years of books worth reading more than once.

The **Adler Catalog** turns that list into a public catalog you can search. It lets readers find, search and connect authors, works and recommendations while staying **faithful to the original source**.

## 🔍 What you can do

- 📜 **Browse all 137 entries** in their original historical order
- 🔎 **Search by author**, e.g. _Plato_, _Dante_, _Tolstoy_
- 🔤 **Sort alphabetically** without losing each entry's original number
- 🕰️ **Jump between historical periods**, from antiquity to the 20th century
- 📖 **Expand an entry** to see the full transcription, its authors with short biographies, and the recommended works
- 👤 **Learn who Adler was** and how he meant the list to be read

## 🧭 Product principles

1. **📌 Faithful to the source:** the original text, numbering and markers are kept as they are, separate from any added data.
2. **🧩 Discovery without losing context:** searching and sorting never change an entry's historical number.
3. **📚 A work is not an edition:** recommendations point to intellectual works, not to a particular commercial edition.
4. **🚶 Incremental delivery:** a usable public catalog comes first, before accounts, administration and community features.

## 🧐 Why this repository is worth a look

This project shows how I approach software **before writing code**: I start by understanding the domain, then write down the rules and make the trade-offs explicit.

- 🏷️ **Traceable requirements:** functional requirements (`RF-xxx`) and business rules (`RN-xxx`) have stable IDs. Items dropped from scope keep their IDs, so the history of decisions stays visible.
- ✅ **Acceptance criteria** written as _given / when / then_, ready to become tests.
- ⚖️ **Explicit trade-offs:** historical dates are stored as optional integers. An unknown date stays empty instead of being estimated, so the catalog never shows false precision.
- 🔒 **Recommendation integrity:** each recommendation points to exactly one target, either a work _or_ a group of works. The domain and the PostgreSQL schema both enforce this:
  ```sql
  CHECK (num_nonnulls(work_id, work_group_id) = 1)
  ```
- 🧱 **Relational model kept apart from the domain model:** nine tables as a starting point for persistence, without assuming nine domain classes. Aggregates come from real behavior and invariants.
- ❓ **Open questions are written down, not hidden**, such as how to choose the reference author for entries with several authors.

## 🗺️ Roadmap

| | Release | Milestone |
| :-: | --- | --- |
| ✅ | `v0.1.0` | Domain and application core with unit tests. No framework, HTTP or database |
| ✅ | `v0.2.0` | Infrastructure: PostgreSQL, migrations, adapters and import of the 1972 list |
| ✅ | `v0.3.0` | Web application integrated with the core |
| 🔜 | `v1.0.0` | Public catalog of the 1972 list, with search by author or work and alphabetical sorting |
| 💭 | `v1.1.0+` | The 1940 list, author pages, administration, personal library, community |

The full roadmap is in [`docs/releases.md`](docs/releases.md) and [`docs/product-vision.md`](docs/product-vision.md).

---

<div align="center">

### 🧑‍💻 For developers

_Everything below covers running, importing and deploying the project._

[Getting started](#-getting-started) · [Importing the 1972 collection](#-importing-the-1972-collection) · [Hosted preview](#%EF%B8%8F-hosted-preview) · [Architecture](#%EF%B8%8F-architecture) · [Documentation](#-documentation)

</div>

---

## 🚀 Getting started

**Requirements:** Node.js 24 (pinned in `.nvmrc`), npm, and PostgreSQL for the integration tests and the local preview.

```sh
npm ci
npm test
npm run typecheck
```

The unit tests run in memory.

<details>
<summary><b>🧪 Integration tests</b></summary>

<br/>

Set `TEST_DATABASE_URL` to a PostgreSQL connection URL for a role with `CREATEDB` and `CREATEROLE`, then run:

```sh
npm run test:integration
```

The suite creates a database with a unique name, applies the committed migrations and drops that database after the run. The migrations also create the cluster-wide `adler_catalog_reader` role, which remains after the run.

</details>

<details>
<summary><b>🗄️ Database schema & migrations</b></summary>

<br/>

The Drizzle schema lives in `src/infrastructure/postgres/schema.ts`. After changing the schema, run `npx drizzle-kit generate` and review the generated SQL. To apply the committed migrations to a development database, set `DATABASE_URL` and run `npx drizzle-kit migrate`.

</details>

### 💻 Local preview

With PostgreSQL running, set `DATABASE_URL` to the migration account and [import the collection](#-importing-the-1972-collection). Then set `CATALOG_DATABASE_URL` to the read-only account URL and run:

```sh
npm run dev
```

Open [localhost:4321](http://localhost:4321).

To check the Amplify SSR bundle on your machine, run `npm run build` and then `node .amplify/compute/default/index.js` with the same read-only variable. This serves SSR on port 3000. The build itself doesn't need PostgreSQL. Use `npm run dev` to check the page with all of its static assets.

## 📥 Importing the 1972 collection

Copy [`.env.example`](.env.example) to `.env` and set `DATABASE_URL` to the PostgreSQL database that should receive the collection. Then run:

```sh
npm run db:setup
```

This applies the committed migrations, imports [`docs/fontes/fonte.md`](docs/fontes/fonte.md) and prints a JSON report:

| Field | Meaning |
| --- | --- |
| `collectionId` | Identifies the collection |
| `inserted` | Number of new entries |
| `conflicts` | Differences between stored and incoming transcriptions or notes |

On a fresh database you should see **137 inserts**, and **0 inserts** when you rerun it with nothing changed. To run only the import, set `DATABASE_URL` in your shell and run `npm run import:1972`.

A conflict report lists the entry number and both versions. The command then exits with status `1` and leaves the entries untouched. Changes to structured data such as authorship, groups and markers go through editorial review.

## ☁️ Hosted preview

The preview runs on **Supabase Free** (database) and **AWS Amplify Gen 3 Basic** (SSR hosting).

<details>
<summary><b>Step-by-step deployment</b></summary>

<br/>

1. **Create the database.** Create a dedicated project in a Supabase Free organization. Turn off **Enable Data API** under **Integrations → Data API**, and copy the **Session pooler** address from the **Connect** dialog. Apply the migration and import the collection with `DATABASE_URL` set to the admin account. The first report should show 137 inserts and no conflicts. ([Data API](https://supabase.com/docs/guides/api/securing-your-api) · [PostgreSQL connection](https://supabase.com/docs/guides/database/connecting-to-postgres))

2. **Set up the read-only role.** Migration `0001_catalog_permissions` creates the `adler_catalog_reader` role without login. The role can only read the tables the catalog uses, and the migration turns on RLS for every table. On Supabase it also revokes all catalog table access from the `anon` and `authenticated` roles. Set the reader's password in the **SQL Editor**, outside the repository:

   ```sql
   ALTER ROLE adler_catalog_reader WITH LOGIN PASSWORD '<strong password>';
   ```

3. **Connect Amplify.** In the **Amplify Gen 3** console, on the **Basic** plan, choose **Create app → Deploy from GitHub**. Install the Amplify GitHub App for this repository only and select the `main` branch, which becomes the `production` environment. Other branches deploy to `preview`. Keep the root directory as `./` and the default IAM role. `amplify.jsonc` configures the SSR build. The preview is public: the catalog doesn't require an account (RF-001), the page asks search engines not to index it, and the database only allows reads through the site's role. ([Create and deploy an app](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-your-app-app.md) · [Git setup](https://docs.aws.amazon.com/amplify/latest/userguide/continuous-deployment.html))

4. **Add the secret.** Under **Environment variables → Add → Manual**, save `CATALOG_DATABASE_URL` as a **Secret** and choose **Redeploy**. Use the Session pooler host, port `5432`, user `adler_catalog_reader.<project-ref>`, a URL-encoded password and `?sslmode=verify-full`. With that parameter the connection uses TLS and only accepts a server signed by the Supabase CA in [`certs/supabase-ca.crt`](certs/supabase-ca.crt), which the build bundles. Also turn on **Enforce SSL on incoming connections** in the Supabase database settings. The admin account is used only for migrations and imports, with the same `sslmode`. ([Amplify secrets](https://docs.aws.amazon.com/amplify/latest/userguide/environment-secrets.html) · [Supabase SSL](https://supabase.com/docs/guides/platform/ssl-enforcement))

5. **Verify.** Open the environment URL after the deploy and check that the list has 137 entries. Keep an eye on limits and usage in both dashboards. When the Basic quota runs out, Amplify stops serving the site until the reset, with no automatic charges. Supabase Free may pause the database after a week of low activity. ([Amplify Basic quotas](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html) · [Supabase Free pausing](https://supabase.com/docs/guides/platform/free-project-pausing))

</details>

## 🏗️ Architecture

The project is **core-first**: documented requirements and rules → domain and application modeling → isolated unit tests → infrastructure → interface. DDD and Clean Architecture are used where they give clearer boundaries, invariants and tests, not by default. Important decisions will be recorded as ADRs.

```
src/
├── domain/            # Invariants and validations (no framework, no DB)
├── application/       # Use cases: list entries, details, authors, recommendations
├── infrastructure/
│   └── postgres/      # Drizzle schema, connection and read adapters
├── import-1972/       # Parser + CLI that imports the 1972 source list
├── components/        # Astro components (entries, recommendations, editorial)
├── pages/             # index.astro, the catalog page
├── scripts/           # Client-side search, sorting and navigation
└── styles/
drizzle/               # Committed SQL migrations
tests/                 # Unit tests (+ integration/ against PostgreSQL)
docs/                  # Product vision, requirements, diagrams, sources
```

### 🗃️ Data model

<img width="1213" alt="Adler Catalog data model: collections, entries, authors, works, work groups and recommendations" src="https://github.com/user-attachments/assets/b0ed2574-2295-4d69-b81f-d76e81cfef19" />

## 📖 Documentation

> 🇧🇷 The documentation is written in Brazilian Portuguese.

- 🎯 [`docs/product-vision.md`](docs/product-vision.md): purpose, principles, scope and roadmap
- 📋 [`docs/requirements/functional.md`](docs/requirements/functional.md): functional requirements and acceptance criteria
- 📐 [`docs/requirements/business-rules.md`](docs/requirements/business-rules.md): domain vocabulary, invariants and trade-offs
- ⚙️ [`docs/requirements/non-functional.md`](docs/requirements/non-functional.md): quality attributes and engineering constraints
- 🧬 [`docs/assets/diagrams/`](docs/assets/diagrams/): data model in DBML
- 📝 [`progress.md`](progress.md): incremental progress log and verification notes

## 📄 License

Distributed under the [MIT](LICENSE) license.

<div align="center">

<br/>

Made with ☕ and 📚 by [Sam](https://github.com/smkhb) · [samb.fyi](https://samb.fyi/en)

<sub><a href="#️-adler-catalog">⬆ Back to top</a></sub>

</div>
