# 📚 Adler Catalog

A public bibliographic catalog for exploring the reading lists recommended in ***How to Read a Book*** by Mortimer J. Adler (1940 and 1972 editions), built to let readers discover, search and relate authors, works and recommendations while staying faithful to the historical sources.

> ⏸️ **Status: product and domain design case study, paused on purpose.**
> The requirements, business rules and data model are documented. Implementation is paused while I focus on another project, and will start from the domain core (`v0.1.0`).

<img width="1213" height="1104" alt="Adler Catalog data model: collections, entries, authors, works, work groups and recommendations" src="https://github.com/user-attachments/assets/b0ed2574-2295-4d69-b81f-d76e81cfef19" />

## 🧐 Why this repository is worth a look

This project shows how I approach software **before writing code**: understanding the domain, writing down the rules and making trade-offs explicit.

- **Traceable requirements:** functional requirements (`RF-xxx`) and business rules (`RN-xxx`) with stable IDs. Items removed from scope keep their IDs, so the history of decisions stays visible.
- **Acceptance criteria** in *given / when / then* format, ready to become tests.
- **Explicit trade-offs:** for example, historical dates are stored as optional integers, and an unknown date is left empty rather than estimated, to avoid presenting false precision.
- **Invariants enforced in two layers:** a recommendation must point to exactly one target (a work *or* a group of works). The rule lives in the domain and in the database:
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
