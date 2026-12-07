import { sql } from "drizzle-orm";
import { boolean, check, integer, pgEnum, pgTable, primaryKey, text, unique, varchar } from "drizzle-orm/pg-core";

const id = () => integer("id").primaryKey().generatedByDefaultAsIdentity();
export const yearPrecision = pgEnum("year_precision", ["exact", "approximate"]);

export const collections = pgTable("collections", {
  id: id(),
  name: varchar("name", { length: 255 }).notNull(),
  year: integer("year"),
  description: text("description"),
  source: text("source"),
});

export const entries = pgTable("collection_entries", {
  id: id(),
  collectionId: integer("collection_id").notNull().references(() => collections.id),
  number: integer("number").notNull(),
  originalText: text("original_text").notNull(),
  notes: text("notes"),
}, t => [unique().on(t.collectionId, t.number)]);

export const authors = pgTable("authors", {
  id: id(),
  name: varchar("name", { length: 255 }).notNull(),
  biography: text("biography"),
  nationality: varchar("nationality", { length: 100 }),
  birthYear: integer("birth_year"),
  birthPrecision: yearPrecision("birth_precision"),
  deathYear: integer("death_year"),
  deathPrecision: yearPrecision("death_precision"),
}, t => [
  check("birth_year_and_precision", sql`(${t.birthYear} IS NULL) = (${t.birthPrecision} IS NULL)`),
  check("death_year_and_precision", sql`(${t.deathYear} IS NULL) = (${t.deathPrecision} IS NULL)`),
]);

export const entryAuthors = pgTable("collection_entry_authors", {
  entryId: integer("collection_entry_id").notNull().references(() => entries.id),
  authorId: integer("author_id").notNull().references(() => authors.id),
  position: integer("position").notNull(),
  isMarked: boolean("is_marked").notNull().default(false),
}, t => [primaryKey({ columns: [t.entryId, t.authorId] }), unique().on(t.entryId, t.position)]);

export const works = pgTable("works", {
  id: id(),
  title: varchar("title", { length: 255 }).notNull(),
  originalTitle: varchar("original_title", { length: 255 }),
  description: text("description"),
  contentType: varchar("content_type", { length: 50 }),
  originalYear: integer("original_year"),
  originalLanguage: varchar("original_language", { length: 100 }),
});

export const workAuthors = pgTable("work_authors", {
  workId: integer("work_id").notNull().references(() => works.id),
  authorId: integer("author_id").notNull().references(() => authors.id),
}, t => [primaryKey({ columns: [t.workId, t.authorId] })]);

export const workGroups = pgTable("work_groups", {
  id: id(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
});

export const groupWorks = pgTable("group_works", {
  workGroupId: integer("work_group_id").notNull().references(() => workGroups.id),
  workId: integer("work_id").notNull().references(() => works.id),
}, t => [primaryKey({ columns: [t.workGroupId, t.workId] })]);

export const recommendations = pgTable("recommendations", {
  id: id(),
  entryId: integer("collection_entry_id").notNull().references(() => entries.id),
  workId: integer("work_id").references(() => works.id),
  workGroupId: integer("work_group_id").references(() => workGroups.id),
  position: integer("position").notNull(),
  qualifier: varchar("qualifier", { length: 100 }),
  isMarked: boolean("is_marked").notNull().default(false),
}, t => [
  unique().on(t.entryId, t.position),
  check("exactly_one_target", sql`num_nonnulls(${t.workId}, ${t.workGroupId}) = 1`),
]);
