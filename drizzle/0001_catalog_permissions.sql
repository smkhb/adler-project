-- Read-only login for the public catalog. The password is set by the operator
-- outside the repository (see README), so the role starts without one.
DO $$
BEGIN
  -- Roles are shared by every database in the cluster, so another migration
  -- may create this one between the check and the CREATE. Only the
  -- transaction that creates the role configures it.
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'adler_catalog_reader') THEN
    BEGIN
      CREATE ROLE adler_catalog_reader NOLOGIN;
      ALTER ROLE adler_catalog_reader SET default_transaction_read_only = on;
    EXCEPTION WHEN duplicate_object OR unique_violation THEN
      NULL;
    END;
  END IF;
  EXECUTE format('GRANT CONNECT ON DATABASE %I TO adler_catalog_reader', current_database());
END
$$;
--> statement-breakpoint
GRANT USAGE ON SCHEMA public TO adler_catalog_reader;
--> statement-breakpoint
GRANT SELECT ON public.collections, public.collection_entries, public.authors,
  public.collection_entry_authors, public.recommendations, public.works,
  public.work_groups, public.group_works TO adler_catalog_reader;
--> statement-breakpoint
-- Row Level Security on every catalog table. Only the reader gets a policy, so
-- any other non-owner role sees no rows even if it is granted privileges later.
DO $$
DECLARE
  catalog_table text;
BEGIN
  FOREACH catalog_table IN ARRAY ARRAY[
    'collections', 'collection_entries', 'authors', 'collection_entry_authors',
    'recommendations', 'works', 'work_groups', 'group_works', 'work_authors'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', catalog_table);
    IF catalog_table <> 'work_authors' THEN
      EXECUTE format(
        'CREATE POLICY catalog_reader_select ON public.%I FOR SELECT TO adler_catalog_reader USING (true)',
        catalog_table
      );
    END IF;
  END LOOP;
END
$$;
--> statement-breakpoint
-- Supabase grants its Data API roles full access to tables in public. The
-- catalog is not served through the Data API, so those roles lose every
-- privilege here and on tables created later by this role. Plain PostgreSQL
-- has no such roles, so the block does nothing there.
DO $$
DECLARE
  api_role text;
BEGIN
  FOREACH api_role IN ARRAY ARRAY['anon', 'authenticated'] LOOP
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = api_role) THEN
      EXECUTE format('REVOKE ALL ON ALL TABLES IN SCHEMA public FROM %I', api_role);
      EXECUTE format('REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM %I', api_role);
      EXECUTE format('ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM %I', api_role);
      EXECUTE format('ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON SEQUENCES FROM %I', api_role);
    END IF;
  END LOOP;
END
$$;
