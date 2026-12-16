# NEURA AI — Credit accounting review (2026-12-16)

## Scope
Read-only review of `api/chat.ts`, `server/database.ts`, and the checked-in initial credit migration on `fix/history-clear-preview`. No application code, live database, migration ledger, environment variable, or deployment was changed.

## What the code currently does
- Chat reserves 1 credit; Research reserves 2.
- Reservation calls `consume_telegram_credits`, which performs a conditional SQL update (`credits >= amount`) and writes a positive `ai_usage` row in the same function transaction.
- On a handled request failure, the API attempts `refund_telegram_credits`, which adds the reserved amount and writes a negative `ai_usage` row.
- For a completed response, the API sets its local reservation counter to zero, so it does not refund a successful request.
- For an interrupted stream that has partial output, the API attempts to persist the partial conversation and treats the reservation as consumed. If the partial save fails, the catch path attempts a refund.

## Important risks / missing guarantees
1. **Refund is not idempotent.** The refund RPC accepts the same user, amount, and action each time and unconditionally adds credits. A repeated refund call can add credits more than once.
2. **No durable operation identifier.** The reservation/refund ledger stores action and amount, but the API does not attach a unique request ID that ties a single reservation to at most one refund.
3. **Duplicate client submissions are not deduplicated server-side.** Two requests can each reserve credits and call the provider. A disabled button or frontend loading state is not a server-side idempotency guarantee.
4. **Refund failure is only logged.** The user-facing request fails, but no durable retry/reconciliation queue is visible in this implementation. The credit ledger may require manual investigation.
5. **Concurrency needs database-level tests.** The conditional update appears atomic for preventing negative balances, but the live function and schema must be verified against the current Supabase migration state before relying on this conclusion.

## Required tests before calling credits reliable
- Starting balance 10; reserve 1 => 9 and exactly one positive ledger entry.
- Starting balance 1; reserve 2 => insufficient credits, unchanged balance and no positive ledger entry.
- Parallel requests with balance 1 and cost 1 => exactly one succeeds; balance never becomes negative.
- A provider failure after a successful reservation => exactly one refund and net balance restored.
- Repeating the same refund operation => balance changes only once (currently not guaranteed).
- Duplicate chat submission with the same idempotency key => one reservation and one provider operation (currently not guaranteed).
- Provider success => one charge, no refund.
- Stream abort with persisted partial output => documented charge policy and one history record pair.
- Stream abort with failed persistence => exactly one refund.
- Refund RPC failure => visible operational alert and recoverable reconciliation record.
- Every test must assert both the `telegram_users.credits` balance and the matching `ai_usage` ledger rows.

## Safe implementation sequence
1. Reconcile repository migrations with the live Supabase migration ledger first. The project currently has documented migration drift; do not run DDL or edit the ledger as part of this review.
2. Design an operation table or equivalent unique operation key for credit reservations/refunds, with a database-enforced uniqueness rule and transaction-safe state transitions.
3. Make reserve/refund RPCs idempotent and ensure refund can only reverse a matching successful reservation once.
4. Add request idempotency to credit-bearing API calls; reuse the same operation ID across safe retries.
5. Add database integration tests against an isolated test database, including parallel requests and duplicate refunds.
6. Add operational visibility for failed refunds without logging prompts, tokens, or personal data.
7. Only then run a low-cost provider smoke test with approved quota and verify the live ledger.

## Decision
**Credit accounting is partially implemented, not release-verified.** The atomic conditional decrement is a good start, but refund idempotency and duplicate-request protection are release blockers. Do not label credits complete or change the live schema until migration reconciliation and reviewed implementation are ready.
