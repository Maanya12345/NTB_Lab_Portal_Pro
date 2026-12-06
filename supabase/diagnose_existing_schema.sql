-- NTB Lab Portal: READ-ONLY schema compatibility report
-- Safe to run. This script does not create, alter, grant, revoke, or delete anything.
-- Run in Supabase SQL Editor and share the complete Results output.

-- 1) Existing tables/views with names used by the portal, across non-system schemas.
SELECT
  n.nspname AS schema_name,
  c.relname AS object_name,
  CASE c.relkind WHEN 'r' THEN 'table' WHEN 'p' THEN 'partitioned table'
    WHEN 'v' THEN 'view' WHEN 'm' THEN 'materialized view'
    WHEN 'f' THEN 'foreign table' ELSE c.relkind::text END AS object_type
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname NOT IN ('pg_catalog','information_schema')
  AND c.relname IN (
    'laboratories','sections','personnel','master_data','samples',
    'test_requests','test_reports','series_trackers','clarification_queries',
    'sample_requests','user_manuals','audit_logs','profiles'
  )
ORDER BY n.nspname, c.relname;

-- 2) Exact columns and types for those objects.
SELECT
  table_schema, table_name, ordinal_position, column_name,
  data_type, udt_name, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema NOT IN ('pg_catalog','information_schema')
  AND table_name IN (
    'laboratories','sections','personnel','master_data','samples',
    'test_requests','test_reports','series_trackers','clarification_queries',
    'sample_requests','user_manuals','audit_logs','profiles'
  )
ORDER BY table_schema, table_name, ordinal_position;

-- 3) Constraints (primary keys, unique constraints, foreign keys, checks).
SELECT
  n.nspname AS schema_name, t.relname AS table_name,
  con.conname AS constraint_name, con.contype AS constraint_type,
  pg_get_constraintdef(con.oid) AS definition
FROM pg_constraint con
JOIN pg_class t ON t.oid = con.conrelid
JOIN pg_namespace n ON n.oid = t.relnamespace
WHERE n.nspname NOT IN ('pg_catalog','information_schema')
  AND t.relname IN (
    'laboratories','sections','personnel','master_data','samples',
    'test_requests','test_reports','series_trackers','clarification_queries',
    'sample_requests','user_manuals','audit_logs','profiles'
  )
ORDER BY n.nspname, t.relname, con.conname;

-- 4) Existing indexes on the portal's tables.
SELECT schemaname, tablename, indexname, indexdef
FROM pg_indexes
WHERE schemaname NOT IN ('pg_catalog','information_schema')
  AND tablename IN (
    'laboratories','sections','personnel','master_data','samples',
    'test_requests','test_reports','series_trackers','clarification_queries',
    'sample_requests','user_manuals','audit_logs','profiles'
  )
ORDER BY schemaname, tablename, indexname;

-- 5) Existing policies and RLS status.
SELECT
  n.nspname AS schema_name, c.relname AS table_name,
  c.relrowsecurity AS rls_enabled, c.relforcerowsecurity AS rls_forced,
  p.polname AS policy_name, p.polcmd AS command,
  p.polroles::regrole[] AS roles,
  pg_get_expr(p.polqual, p.polrelid) AS using_expression,
  pg_get_expr(p.polwithcheck, p.polrelid) AS check_expression
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
LEFT JOIN pg_policy p ON p.polrelid = c.oid
WHERE n.nspname NOT IN ('pg_catalog','information_schema')
  AND c.relname IN (
    'laboratories','sections','personnel','master_data','samples',
    'test_requests','test_reports','series_trackers','clarification_queries',
    'sample_requests','user_manuals','audit_logs','profiles'
  )
ORDER BY n.nspname, c.relname, p.polname;

-- 6) Existing triggers on the portal's tables.
SELECT
  n.nspname AS schema_name, c.relname AS table_name,
  tg.tgname AS trigger_name, pg_get_triggerdef(tg.oid) AS definition
FROM pg_trigger tg
JOIN pg_class c ON c.oid = tg.tgrelid
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE NOT tg.tgisinternal
  AND n.nspname NOT IN ('pg_catalog','information_schema')
  AND c.relname IN (
    'laboratories','sections','personnel','master_data','samples',
    'test_requests','test_reports','series_trackers','clarification_queries',
    'sample_requests','user_manuals','audit_logs','profiles'
  )
ORDER BY n.nspname, c.relname, tg.tgname;

-- 7) Existing functions with names used by the portal migration.
SELECT
  n.nspname AS schema_name, p.proname AS function_name,
  pg_get_function_identity_arguments(p.oid) AS arguments,
  pg_get_function_result(p.oid) AS result_type,
  pg_get_functiondef(p.oid) AS definition
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
WHERE n.nspname NOT IN ('pg_catalog','information_schema')
  AND p.proname IN ('update_timestamp_column','is_portal_user','is_portal_admin')
ORDER BY n.nspname, p.proname;
