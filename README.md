# 📚 Adler Catalog

A public bibliographic catalog for exploring the reading lists recommended in ***How to Read a Book*** by Mortimer J. Adler (1940 and 1972 editions), built to let readers discover, search and relate authors, works and recommendations while staying faithful to the historical sources.

> **Status: v0.3.0 local 1972 web catalog.**
> See [progress.md](progress.md) for scope and verification.

## Running the core locally

Use Node.js 24 (pinned in `.nvmrc`) and npm. From the repository root run:

```sh
npm ci
npm test
npm run typecheck
```

The unit tests run in memory. To run the integration suite, set `TEST_DATABASE_URL` to a PostgreSQL connection URL for a role with `CREATEDB` and `CREATEROLE` permissions, then run `npm run test:integration`. The suite creates a uniquely named database, applies the committed migrations and drops the test database after the run. The migrations also create the cluster-wide `adler_catalog_reader` role, which stays after the run.

The Drizzle schema is in `src/infrastructure/postgres/schema.ts`. Use `npx drizzle-kit generate` after a schema change and review the generated SQL. To apply committed migrations to a development database, set `DATABASE_URL` and run `npx drizzle-kit migrate`.

## Prévia local do catálogo de 1972

Com o PostgreSQL em execução, defina `DATABASE_URL` com o acesso de migração e siga os comandos de importação abaixo. Em seguida, defina `CATALOG_DATABASE_URL` com a URL da conta de leitura e execute:

```sh
npm run dev
```

Abra [localhost:4321](http://localhost:4321). Para conferir o pacote SSR do Amplify na sua máquina, use `npm run build` e inicie `node .amplify/compute/default/index.js` com a mesma variável de leitura. Esse comando atende o SSR na porta 3000. O build roda sem acesso ao PostgreSQL. Use `npm run dev` para conferir a página com todos os arquivos estáticos.

### Prévia hospedada

1. Crie um projeto dedicado numa organização **Supabase Free**. No painel, desligue **Enable Data API** em **Integrations → Data API**. Copie o endereço do **Session pooler** do diálogo **Connect**. Aplique a migração e importe a coleção usando `DATABASE_URL` com a conta administrativa. O relatório inicial deve indicar 137 inclusões e nenhum conflito. [Data API](https://supabase.com/docs/guides/api/securing-your-api) · [Conexão PostgreSQL](https://supabase.com/docs/guides/database/connecting-to-postgres)
2. A migração `0001_catalog_permissions` cria o papel `adler_catalog_reader` sem login, com leitura apenas nas tabelas usadas pelo catálogo, e liga o RLS em todas as tabelas. No Supabase, ela também retira dos papéis `anon` e `authenticated` todo acesso às tabelas do catálogo. Defina a senha do leitor no **SQL Editor**, fora do repositório:

   ```sql
   ALTER ROLE adler_catalog_reader WITH LOGIN PASSWORD '<senha forte>';
   ```

3. No console do **Amplify Gen 3**, com o plano **Basic**, escolha **Create app → Deploy from GitHub**. Instale o GitHub App do Amplify só para este repositório e escolha a branch `main`, que vira o ambiente `production`; as outras branches vão para o ambiente `preview`. Mantenha o **Root directory** `./` e o IAM role padrão. O arquivo `amplify.jsonc` configura o build SSR. A prévia é pública: o catálogo não exige conta (RF-001), a página pede `noindex` aos buscadores e o banco só aceita leitura pelo papel do site. [Criar e publicar um app](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-your-app-app.md) · [Configuração com Git](https://docs.aws.amazon.com/amplify/latest/userguide/continuous-deployment.html)
4. Em **Environment variables → Add → Manual**, salve `CATALOG_DATABASE_URL` como **Secret** e escolha **Redeploy**. Use o host do Session pooler, porta `5432`, usuário `adler_catalog_reader.<project-ref>`, senha codificada para URL e `?sslmode=verify-full`. Com esse parâmetro, a conexão usa TLS e só aceita o servidor assinado pela CA do Supabase em [`certs/supabase-ca.crt`](certs/supabase-ca.crt), que o build empacota no site. Ligue também **Enforce SSL on incoming connections** nas configurações de banco do Supabase. A conta administrativa fica reservada à migração e à importação e usa o mesmo `sslmode`. [Segredos no Amplify](https://docs.aws.amazon.com/amplify/latest/userguide/environment-secrets.html) · [SSL no Supabase](https://supabase.com/docs/guides/platform/ssl-enforcement)
5. Abra a URL do ambiente após o deploy e confirme que a lista tem 137 entradas. Confira os limites e o uso nos painéis dos dois serviços: ao atingir a cota do Basic, o Amplify para de servir o site até o reset, sem cobrança automática. O Supabase Free pode pausar o banco após uma semana de pouca atividade. [Cotas do Amplify Basic](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html) · [Pausa no Supabase Free](https://supabase.com/docs/guides/platform/free-project-pausing)

## Importing the 1972 collection

Use [`.env.example`](.env.example) as a template for `.env` and set `DATABASE_URL` to the PostgreSQL database that should receive the 1972 collection. From the repository root run:

```sh
npm run db:setup
```

The setup applies the committed migrations, then imports [`docs/fontes/fonte.md`](docs/fontes/fonte.md) and prints a JSON report. To run the import by itself, set `DATABASE_URL` in the shell and run `npm run import:1972`. `collectionId` identifies the collection, `inserted` counts new entries, and `conflicts` lists differences between stored and incoming transcriptions or notes. Expect 137 inserts on a fresh database and zero inserts on an unchanged rerun.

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
