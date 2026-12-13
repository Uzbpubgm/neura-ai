# Supabase Read-only Security and Migration Audit

Reviewed: 2026-12-13
Project: `azwijxdnquxepfycgzgb`
Mode: read-only inspection only. No SQL changes, migrations, or data mutations were performed.

## Executive summary

The current server-only access model is restrictive for the existing application tables: Row Level Security is enabled, there are no client-facing policies, and the inspected table grants show `service_role` as the only application role with table privileges. The private `neura-media` bucket is configured as non-public.

Two items need explicit follow-up before any future schema work:

1. The five SQL migration files in the repository do not map one-to-one to the three rows in the live Supabase migration ledger. The current live schema contains objects/columns represented by multiple repository migrations, but the ledger does not establish exactly how all of them were applied.
2. Default privileges for both `supabase_admin` and `postgres` currently grant broad privileges on future public-schema tables, sequences, and functions to `anon` and `authenticated`. This does not mean those roles currently have access to the four inspected application tables; it is a future-migration hazard that should be corrected in a reviewed migration before new public-schema objects are created.

No migration should be applied until the drift is reconciled.

## Live migration ledger

The live ledger contains these three records:

| Version | Name |
|---|---|
| `20261207103037` | `initial_neura_ai_schema` |
| `20261207175242` | `project_management_flags` |
| `20261208130326` | `create_private_neura_media_bucket` |

## Repository migration files

1. `202612070001_initial_schema.sql` — `telegram_users`, `ai_usage`, `chat_messages`, indexes, RLS enablement, client-role revokes, credit consume/refund functions and grants.
2. `202612070002_projects.sql` — `projects`, project ownership index, `chat_messages.project_id`, project message index.
3. `202612070003_research_citations.sql` — `chat_messages.citations` and array check.
4. `20261207180000_project_management.sql` — project pin/archive flags and compound index.
5. `202612080001_private_media_bucket.sql` — private `neura-media` storage bucket with 20 MiB limit and image/audio MIME allowlist.

## Reconciliation evidence from the live migration records

A direct read of `supabase_migrations.schema_migrations` exposed the stored `statements` arrays, so the ledger can now be compared with repository SQL rather than relying only on version/name labels.

| Repository file | Live ledger evidence | Finding |
|---|---|---|
| `202612070001_initial_schema.sql` | `20261207103037 / initial_neura_ai_schema` stores the initial `telegram_users`, `ai_usage`, `chat_messages`, indexes, RLS, and credit-function SQL | Statement content corresponds to the repository's initial schema migration. |
| `202612070002_projects.sql` | No matching row or stored statement | The live `projects` table, `chat_messages.project_id`, and associated index exist, but their creation is not represented in the current migration ledger. |
| `202612070003_research_citations.sql` | No matching row or stored statement | The live `chat_messages.citations` column and array check exist, but their creation is not represented in the current migration ledger. |
| `20261207180000_project_management.sql` | `20261207175242 / project_management_flags` stores the same project pin/archive column and index statements | Statement content corresponds to the repository's project-management migration. |
| `202612080001_private_media_bucket.sql` | `20261208130326 / create_private_neura_media_bucket` stores the same private bucket upsert statement | Statement content corresponds to the repository's private media bucket migration. |

Additional checks confirm the live project/citations columns, constraints, and expected indexes are present. The live credit function definitions also match the initial migration's function bodies and retain `search_path = public`.

### Timestamp alignment and safe repair proposal

The content matches above are not version matches. The current repository filenames use these versions:

- `202612070001_initial_schema.sql` (12 digits) versus live `20261207103037`.
- `20261207180000_project_management.sql` versus live `20261207175242`.
- `202612080001_private_media_bucket.sql` (12 digits) versus live `20261208130326`.

Supabase compares migration timestamps when determining local/remote migration status. Leaving these names unchanged would keep the histories out of sync even though the SQL content corresponds.

Proposed repository filename alignment, **not yet applied**:

| Proposed filename | Reason |
|---|---|
| `20261207103037_initial_schema.sql` | Match the existing initial-schema ledger version. |
| `20261207103038_projects.sql` | Place the already-present projects schema immediately after its prerequisite initial schema. |
| `20261207103039_research_citations.sql` | Place citations after chat_messages exists and before later project-management changes. |
| `20261207175242_project_management.sql` | Match the existing project-management ledger version. |
| `20261208130326_private_media_bucket.sql` | Match the existing private-bucket ledger version. |

After filename alignment, the supported Supabase workflow is to run `supabase migration list --remote`, confirm that only the projects and citations versions remain missing remotely, and then use `supabase migration repair --status applied` for those two versions. Supabase documents that this command updates migration tracking only; it does not execute the migration SQL. The remote list must be checked again afterwards. See the [Supabase migration deployment guide](https://supabase.com/docs/guides/deployment/database-migrations) and [CLI migration repair reference](https://supabase.com/docs/reference/cli/supabase-migration-list).

This is a proposal only. No files were renamed, no repair command was run, and no migration history or schema was changed. The current Supabase connector does not expose the CLI migration-repair operation, so do not replace it with hand-written INSERT/UPDATE statements against `supabase_migrations.schema_migrations`.


**What this proves:** three repository migrations have corresponding stored live migration statements; two repository migrations have no corresponding live ledger entries despite their schema objects being present.

**What this does not prove:** whether the two missing changes were applied manually through the SQL editor, by a different migration file/version, by an earlier branch, or through another administrative workflow. GitHub commit search did not return useful history for the two migration filenames, so it is not evidence of how they were applied.

The `supabase_migrations.schema_migrations` records include stored SQL statements, but no rollback statements or idempotency keys for these three records. Do not edit these records to manufacture missing history.

## What the live schema confirms

The live database currently has four public application tables:

- `telegram_users`: primary key `telegram_id`; FREE/PRO/ULTRA plan check; nonnegative credits.
- `ai_usage`: identity primary key; Telegram-user foreign key; usage history.
- `chat_messages`: identity primary key; Telegram-user and project foreign keys; role/content checks; `citations jsonb` array constraint.
- `projects`: UUID primary key; Telegram-user foreign key; name check; `is_pinned` and `is_archived` flags.

The live schema also has the expected supporting indexes, including the project archive/pin index. The `neura-media` bucket exists and is marked private.

This confirms that the corresponding structures exist now. It does **not** prove which historical SQL file created each object or whether the original migrations were edited after application.

## Current access controls

- RLS is enabled on all four inspected public application tables.
- `pg_policies` returns no policies for those four tables.
- The inspected `information_schema.role_table_grants` results show no table grants to `anon` or `authenticated`; `service_role` has the application table privileges.
- Public schema usage is granted to `anon` and `authenticated`, but schema CREATE is not granted to them.
- `neura-media` has `public = false`; no `storage.objects` policies were found in the inspection.
- Credit functions `consume_telegram_credits` and `refund_telegram_credits` are SECURITY DEFINER and executable by `postgres` and `service_role`, not `anon` or `authenticated`.
- The inspected functions qualify their table references. The two credit functions currently set `search_path = public`; consider hardening this to a controlled path such as `pg_catalog, public` in a separately reviewed change.

The Supabase no-policy lint findings for the four tables are informational in this server-only model. Do not add permissive client policies just to silence the linter.

## Default-privilege hazard

Read-only inspection of `pg_default_acl` found default privileges in schema `public` for owners `supabase_admin` and `postgres`:

- Future tables: broad privileges including SELECT/INSERT/UPDATE/DELETE and other table privileges for `anon`, `authenticated`, and `service_role`.
- Future sequences: usage/select/update privileges for `anon`, `authenticated`, and `service_role`.
- Future functions: EXECUTE for `anon`, `authenticated`, and `service_role`.

These are defaults for future objects, not evidence that current client roles can access the existing application tables. They should nevertheless be narrowed before future public-schema DDL.

### Proposed remediation (not executed)

In a reviewed migration, explicitly revoke client-role defaults for each actual object-creating owner:

```sql
alter default privileges for role supabase_admin in schema public
  revoke all on tables from anon, authenticated;
alter default privileges for role supabase_admin in schema public
  revoke all on sequences from anon, authenticated;
alter default privileges for role supabase_admin in schema public
  revoke execute on functions from anon, authenticated;

alter default privileges for role postgres in schema public
  revoke all on tables from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke all on sequences from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke execute on functions from anon, authenticated;
```

This proposal must be checked against the actual migration execution role and application requirements before applying. It does not revoke existing grants from existing objects. Every new table/function/sequence should also receive explicit grants only where required.

## Migration reconciliation plan

1. Preserve a read-only snapshot of the live ledger, table/column definitions, constraints, indexes, functions, storage bucket, RLS, policies, and grants.
2. Retrieve the exact SQL that was historically applied, if available from source control, Supabase migration artifacts, or backups. Do not infer it from the current local files.
3. Compare the applied SQL with the five current repository files and map each live ledger version to its actual content.
4. Determine whether projects, citations, and project-management flags were included in the historical initial migration, manually applied, or introduced by another untracked change.
5. Choose a baseline repair strategy that preserves the live database and does not replay already-applied DDL. Review it before any migration-table changes.
6. Add a forward-only security migration for default privileges and any agreed function hardening only after the baseline is reconciled.
7. Test the proposed migration on a disposable database or approved staging clone before production application.

## Decision

**No `db push`, no migration replay, no manual migration-ledger edits, and no DDL until steps 1–5 are complete and the proposed reconciliation is reviewed.**
