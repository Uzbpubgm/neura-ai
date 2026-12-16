# NEURA AI — Live Supabase migration and access audit (2026-12-16)

## Scope and method
Read-only inspection of the live Supabase project `azwijxdnquxepfycgzgb`, repository migration directory on `fix/history-clear-preview`, catalog metadata, grants, RLS policies, credit RPC definitions, and the `neura-media` bucket. No SQL writes, DDL, migration-ledger edits, data changes, or deployment actions were performed.

## Live project status
- Supabase project status: `ACTIVE_HEALTHY`.
- PostgreSQL: 17.12.
- Public tables inspected: `telegram_users`, `ai_usage`, `chat_messages`, `projects`.
- RLS is enabled on all four tables.
- No RLS policies are present on these four tables.
- Current table grants show `service_role` access; no `anon` or `authenticated` table grants were returned. This matches the server-side service-role access pattern currently used by the app.

## Migration ledger versus repository
Live Supabase migration ledger contains exactly these three records:
- `20261207103037 / initial_neura_ai_schema`
- `20261207175242 / project_management_flags`
- `20261208130326 / create_private_neura_media_bucket`

The inspected GitHub branch contains five SQL files:
- `202612070001_initial_schema.sql`
- `202612070002_projects.sql`
- `202612070003_research_citations.sql`
- `20261207180000_project_management.sql`
- `202612080001_private_media_bucket.sql`

These are not a one-to-one filename/version match. The live schema currently contains the expected end-state objects from the repository:
- `projects` table and project ownership foreign key
- `chat_messages.project_id` and `chat_messages.citations`
- project pin/archive flags and their composite index
- private `neura-media` bucket with a 20 MiB limit and configured MIME types

The schema evidence indicates that the main expected objects are present, but the migration ledger does not map one-to-one to the current repository filenames. The ledger's three names may represent bundled migrations. Without the exact historical SQL payloads that were applied, it is not safe to rewrite migration history or claim exact file-by-file equivalence.

## Credit RPC verification
Live `consume_telegram_credits` and `refund_telegram_credits` definitions match the previously reviewed implementation:
- consume uses a conditional `credits >= amount` update and writes a positive `ai_usage` row.
- refund unconditionally adds the amount and writes a negative `ai_usage` row.
- both are `SECURITY DEFINER`, owned by `postgres`, with `search_path=public`.
- EXECUTE is denied to `anon` and `authenticated`, and granted to `service_role`.

The refund function remains non-idempotent. Do not expose it to clients or call it repeatedly as a retry without a durable operation identifier and database-enforced one-time state transition.

## Additional security finding: default privileges
The live database has default privileges for both `postgres` and `supabase_admin` that grant broad table, function, and sequence privileges to `anon` and `authenticated` for future objects in `public`.

This does not mean the four existing application tables are currently granted to those roles: the live table-grant query showed only `service_role`. It does mean a future table/function/sequence created under those owners could inherit broader access unless the migration explicitly revokes it or default privileges are tightened.

Recommended remediation:
1. Inventory which migration/DDL owner roles are actually used (`postgres`, `supabase_admin`, or another role).
2. Review all existing public objects and app access paths.
3. Prepare least-privilege ALTER DEFAULT PRIVILEGES statements for the relevant owner roles.
4. Test in an isolated database or reviewed branch.
5. Apply only after confirming no app feature relies on inherited client-role grants, then re-query grants and run Supabase security checks.

Do not blindly revoke default privileges: doing so can break future intended access or existing migrations, and owner-specific defaults must be handled separately.

## Bucket verification
The live `neura-media` bucket is private, has a 20 MiB object limit, and allows PNG/JPEG/WebP and common audio MIME types. The current server storage code was previously found to permit PNG and MPEG audio only with a 15 MiB cap. This is a configuration/code mismatch, not proof of an exploitable path. Keep server-side MIME/size validation authoritative and decide on one consistent allowlist before enabling more upload types.

## Findings and decisions
| Area | Result | Decision |
|---|---|---|
| Live schema objects | Expected project/chat/citation/flag objects exist | No schema repair now |
| Migration ledger | Three bundled-looking entries; five repo SQL files | Preserve ledger; reconcile from historical evidence |
| RLS | Enabled, no policies | Keep server-only service-role model; do not add client policies without a designed auth model |
| Existing table grants | Service role only | Current state matches server-side access |
| Future default privileges | Client roles receive broad defaults for public objects | Security remediation required after owner/access review |
| Credit refund | Non-idempotent live RPC | Release blocker |
| Media bucket | Private, 20 MiB, broader MIME list than server | Align only after upload feature tests |

## Next safe steps
1. Inspect migration commit history and deployment source commit to identify how the three live ledger entries were assembled.
2. Design an idempotent credit-operation ledger and RPC interface on paper and in isolated tests before any live DDL.
3. Review default privileges by owner role and prepare a least-privilege change for a test environment.
4. Align storage limits/MIME validation and add upload tests before enabling PDF/DOCX or additional media types.
5. Keep Production and the live Supabase schema unchanged until a reviewed migration and rollback plan are ready.
