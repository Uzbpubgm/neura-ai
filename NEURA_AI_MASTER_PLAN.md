# NEURA AI — Master Execution Plan

Last reviewed: 2026-12-13
Working branch: `fix/history-clear-preview`
Release policy: Preview first; Production only after every release gate passes.

This is the canonical execution checklist for the complete NEURA AI product. A feature is **verified** only when its relevant automated and end-to-end checks have passed on the exact commit. Code presence or a READY deployment alone is not proof that a user flow works.

## Product objective

Build NEURA AI as a dependable, mobile-first Telegram Mini App AI workspace with Uzbek, English, and Russian support, useful learning tools, transparent credits, secure user data, and a maintainable provider architecture.

## Non-negotiable scope and safety decisions

- AI image generation and AI video generation are paused by the owner. Do not enable, develop, advertise, or spend provider credits on them until the owner explicitly changes scope. Existing image code must not be presented as an active product promise.
- No paid provider plan, paid API usage, Vercel/Supabase upgrade, new paid resource, or billing change without explicit approval of the cost.
- Never ask for, print, commit, or expose API keys, bot tokens, service-role keys, webhook secrets, or other credentials. Audit variable names/presence only.
- Do not apply Supabase DDL, run db push, replay migrations, or rewrite migration history until repository migrations are reconciled with the live migration ledger and schema.
- Do not deploy to Production until the exact release commit passes all gates and a rollback plan is ready.
- Never label a feature complete based only on a mockup, code presence, or successful frontend build.
- Keep IELTS/SAT learning content original. IELTS score feedback must be an estimate, never an official score. Placement diagnostics are guidance, not official test results.
- Keep the application age-appropriate, privacy-preserving, and transparent about AI limitations and data retention.

## Evidence snapshot (2026-12-13)

### Repository and deployment
- Repository: `Uzbpubgm/neura-ai`.
- Working branch: `fix/history-clear-preview`.
- Previous feature implementation base: `078658aa976367c2c77fafaba85874c4bbc0fead` (Academy diagnostic status documentation).
- Documentation/CI alignment commit: `3727d42fceba883b86f7726998aa9d043bac964b`.
- Vercel Preview for the documentation/CI commit: `dpl_13eVA1xgvY6qB8S9CPyGTDgyTBfz`, state **READY**, URL `neura-p5tgodmmt-neura-ai3.vercel.app` (re-checked 2026-12-13).
- The previous Preview for the feature implementation base was also READY.
- READY confirms deployment completion; it does not prove Telegram Android, provider requests, or every feature passed end-to-end QA.
- Production has not been changed by this work.

### CI and tests
- `package.json` defines `npm test` as `node --experimental-strip-types --test tests/*.test.ts`.
- CI runs lint, `npm test`, and TypeScript/Vite build; the step is now explicitly labelled `All Node.js tests`.
- `npm test` expands to `tests/*.test.ts`; the current directory contains four test files: Academy content, Academy diagnostic, Academy progress, and Telegram auth.
- New push run `49076303289` (run 171) for commit `3727d42` was still **pending** at the latest check; no jobs had started yet. Do not count it as passed until GitHub reports completion.
- Earlier run `48776178954` succeeded on commit `078658a`, before the documentation/CI label update.
- Browser automation and real Telegram Android end-to-end tests are not yet evidenced as complete.

### Existing capabilities (code/docs inventory; real-world verification still required)
- Telegram Mini App bootstrap and server-side signed `initData` verification with freshness checks.
- Supabase-backed Telegram profiles, credits, chat history, and project workspaces.
- Groq-powered AI chat with streaming and Stop/retry/edit flows.
- Groq browser-search research with citations/direct source links requested.
- ElevenLabs text-to-speech and Deepgram transcription paths; provider keys, quota, voice correctness, and live tests remain to be verified.
- UZ/EN/RU localization, Telegram theme adaptation, BackButton, haptics, and mobile safe-area layout.
- TXT/Markdown/CSV browser-side text analysis; PDF/DOCX server-side extraction is not implemented.
- Coding assistant analyzes submitted code; it does not execute it.
- Project CRUD/search/pin/archive/restore/delete/export paths are described in project docs and need full ownership/isolation E2E verification.
- Academy includes IELTS, Digital SAT, and Math starter tracks, four starter lessons per track, localized questions/explanations, local progress, and a five-question placement diagnostic per track. This is a starter implementation, not a complete exam-preparation platform.
- Academy progress is stored on the current device and is not cloud-synced.

### Known blockers and constraints
- README and older roadmap have now been aligned to the current branch and paused image/video scope. The API directory still contains an `image.ts` route; verify that paused image functionality is not exposed in the UI or callable as a billable operation before considering the pause fully enforced.
- Supabase live migration ledger currently has 3 records, while the repository contains 5 migration files. The initial-schema and private-media migration versions/names differ from their live ledger records; the project-management flags migration also differs in timestamp/name, and the citations migration has no same-named live ledger entry. Schema overlap may exist, but exact mapping must be proven read-only. Do not apply schema changes until reconciled.
- Supabase RLS is enabled on key tables; current server-only service-role access model and default privileges require continued audit. Future migrations must explicitly revoke client-role privileges on new public-schema objects and restrict function EXECUTE.
- Telegram commands/menu/webhook/auth and persistent keyboard behavior require real Telegram verification. Retest the empty-chat Start action after clearing history.
- Provider availability, real API key validity, voice selection, quotas, timeouts, and credit refunds are not proven by a successful build.
- Full Academy curriculum, server-side progress sync, mock exams, and browser/mobile QA remain planned.

## Execution order

Status vocabulary: **Verified** = evidence exists for the exact current commit and relevant flow; **Partial** = code/docs exist but important tests are missing; **Unverified** = must be tested; **Planned** = not implemented.

### Phase 0 — Source of truth (active)
1. Keep this file as the canonical master checklist.
2. Compare README, roadmap, Academy blueprint/status, source code, migrations, CI, and deployed commit.
3. Maintain a feature inventory with status, dependencies, owner action, assistant action, acceptance test, and evidence.
4. Audit Vercel environment variable names and required-variable presence in Preview/Production without reading or displaying secret values.
5. Record exact branch, commit, CI run, Preview deployment, and test outcomes after each material change.
6. Ensure every native test is included in CI; browser and Telegram device QA remain separate release gates.

Acceptance: docs match actual scope; exact deployment and commit are recorded; no secret values are exposed; no database or Production mutation occurs.

### Phase 1 — Security and infrastructure
1. Verify Telegram `initData` HMAC signature, auth freshness, replay/session boundaries, webhook secret validation, and unauthorized-request rejection.
2. Audit API input schemas, payload/file limits, rate limits, abuse controls, error handling, request IDs, and safe logs.
3. Audit Supabase tables, columns, RLS, grants, policies, functions, storage buckets, and service-role-only server access.
4. Reconcile migration filenames and contents against the live migration ledger and actual schema. Prepare a safe baseline/reconciliation proposal before DDL.
5. Review default privileges for future public-schema tables, sequences, and functions; revoke client access explicitly in any approved migration.
6. Verify credit reservation, atomic decrement, refund-on-failure, idempotency, and concurrent request behavior.
7. Ensure secrets never enter client bundles, logs, commits, or error responses.

Acceptance: security tests pass; migration drift is documented and reconciled safely; no unapproved schema change; credit invariants pass concurrency/failure tests.

### Phase 2 — Core AI chat reliability
1. Verify Groq primary provider and supported model configuration with a real, low-cost smoke test only when authorized and quota is available.
2. Verify streaming, Stop, retry, edit/resend, duplicate-submit prevention, partial-response persistence, and network interruption.
3. Verify context boundaries, selected language, and safe handling of untrusted user/file content.
4. Verify save/history across refresh, app close/reopen, Telegram account changes, and devices.
5. Verify provider timeout/fallback and correct credit charge/refund for success, failure, cancellation, and retry.
6. Improve empty, loading, error, retry, and offline states.

Acceptance: automated API/state tests plus Telegram Android tests pass; no duplicate charge/message; history and cancellation behave as specified.

### Phase 3 — Telegram bot and Mini App
1. Verify `/start`, `/app`, `/help`, `/support`, and any shipped `/settings`, `/profile`, `/history` commands.
2. Verify bot menu button, persistent reply keyboard, Mini App launch, deep links, webhook, and secret validation.
3. Verify the empty state and visible Start action after chat history is cleared.
4. Verify Telegram auth in real Android Telegram, app resume, back navigation, light/dark theme, haptics, and narrow screens.
5. Verify announcement/community/feedback channel links and privacy boundaries.
6. Document BotFather-only owner actions separately; never request a bot token in chat.

Acceptance: real Telegram test checklist passes on dedicated Preview configuration; no reliance on browser-only simulation.

### Phase 4 — History, projects, profile, and account controls
1. Verify create/rename/search/pin/archive/restore/delete/export for projects and conversations.
2. Verify per-user ownership and project/chat isolation at API and database levels.
3. Verify clear-history semantics, deletion confirmation, empty state, and no unintended draft resurrection.
4. Define and implement account/data export and deletion behavior with clear retention explanation.
5. Verify cross-device synchronization where promised; do not imply local-only Academy progress syncs to cloud.

Acceptance: ownership, persistence, deletion, and multi-account isolation tests pass.

### Phase 5 — AI tools and providers (excluding paused image/video)
1. Web Research: source quality, citations, direct links, freshness, conflicting sources, and failure states.
2. Files: implement secure PDF/DOCX extraction and grounded Q&A only after upload limits, privacy, retention, and deletion behavior are designed.
3. Coding assistant: label analysis-only behavior; add safe formatting, code explanation, and test suggestions without executing untrusted code.
4. Voice: verify ElevenLabs TTS and Deepgram transcription with permitted voices, UZ/EN/RU quality checks, consent, and fallback.
5. Standardize provider configuration, timeouts, retries, quota handling, and cost visibility.
6. Keep AI image and AI video hidden/paused until explicit scope approval.

Acceptance: each tool passes provider smoke tests, security/ownership tests, localization checks, and credit accounting tests.

### Phase 6 — Learning Academy
1. Strengthen placement diagnostics and content QA; diagnostics must not claim official IELTS/SAT scores.
2. Math: build prerequisite map, progressive lessons, worked examples, hints, mastery checks, cumulative review, and skill analytics.
3. IELTS: build beginner-to-exam curriculum for Listening, Reading, Writing, and Speaking; add original practice banks, timed mock exams, rubric-based estimated feedback, and reviewed answer keys.
4. Digital SAT: build original domain-balanced Reading & Writing and Math modules, adaptive/timed practice, navigation, explanations, and mock exams.
5. Add flashcards/spaced repetition, daily study plan, and progress analytics.
6. Design secure cloud progress sync with Telegram identity verification and strict user isolation only after migration reconciliation.
7. Add content authoring/review/versioning process and report content errors.

Acceptance: original reviewed content, scoring/timer/navigation tests, persistence/security tests, UZ/EN/RU QA, and mobile E2E pass. Do not advertise a complete exam platform before this gate.

### Phase 7 — UI/UX and localization
1. Audit every screen/state for consistent dark modern design, spacing, typography, and mobile responsiveness.
2. Complete UZ/EN/RU localization for all text, errors, validation, dates, numbers, accessibility labels, and bot messages.
3. Verify onboarding, quick actions, navigation, profile, settings, credits, and subscription presentation.
4. Add accessible focus states, readable contrast, screen-reader labels, reduced motion, and safe-area handling.
5. Ensure loading/empty/success/error/offline/retry states are consistent.

Acceptance: visual and functional QA on real Android Telegram across supported languages and themes.

### Phase 8 — Community, feedback, monitoring, operations
1. Build feedback/report issue intake with categories, confirmation, status, and privacy-safe diagnostics.
2. Add admin-safe operational view for uptime, request latency, provider error rates, usage, and credit anomalies.
3. Add structured logs/alerting without prompts, secrets, files, or sensitive personal data.
4. Automate announcement/community moderation only with narrow permissions, human approval for consequential actions, and audit history.
5. Document support response and incident/rollback procedures.

Acceptance: monitoring tested with simulated failures; feedback route works; automation cannot silently perform high-impact actions.

### Phase 9 — Advanced capabilities (deferred)
1. Multi-step task runner with plan preview, explicit approval, progress, cancellation, and audit trail.
2. Scheduled reminders/recurring reports with timezone, opt-out, and delivery controls.
3. Referral rewards with anti-abuse rules and transparent terms.
4. Telegram Stars/subscriptions only after pricing, purchase flow, refunds, support, and policy review.
5. Connected services only through narrow, revocable permissions.
6. Revisit AI video only after explicit owner approval, moderation, cost, and provider review. Image generation remains paused unless separately approved.

Acceptance: each capability has its own security, cost, abuse, support, and rollback review.

### Phase 10 — Release and Production
1. Freeze a release candidate commit and ensure branch CI checks are green.
2. Run lint, TypeScript build, all native tests, API/security tests, browser E2E, and real Telegram Android E2E.
3. Verify UZ/EN/RU, light/dark, responsive layout, accessibility, and key failure states.
4. Run provider smoke tests within approved budget and verify credit ledger.
5. Complete Supabase security review and migration reconciliation; apply only reviewed migrations with explicit approval.
6. Verify Preview is READY for the exact release SHA and test that exact URL.
7. Prepare rollback commit/deployment and incident checklist.
8. Deploy Production only after all gates pass; run post-deploy smoke tests and monitor.

Acceptance: signed release checklist, exact SHA, CI run, Preview URL, migration status, Telegram test evidence, rollback plan, and Production smoke evidence are recorded.

## Current next actions

### Assistant-side work
- [x] Update README and older roadmap to match current branch, status, and paused image/video scope.
- [x] Label CI test step as the complete Node test suite and confirm all four current test files match the `tests/*.test.ts` glob.
- [x] Inspect API and migration file inventory; identified an image API route that still needs pause-enforcement review and migration drift that needs reconciliation.
- [x] Verify latest Preview for documentation/CI commit `3727d42`: READY.
- [ ] Wait for CI run `49076303289` to complete; pending at last check.
- [ ] Continue read-only Supabase migration/security reconciliation, proving how 5 repository migration files map to 3 live ledger records.
- [ ] Build a feature verification matrix with evidence and unresolved items.

### Owner-side actions (only when needed)
- [ ] Test current Preview in Telegram Android: login, chat streaming, clear history/Start, and language switching.
- [ ] Complete BotFather-only settings if audit finds a missing owner-side configuration.
- [ ] Approve any nonzero provider spend, paid plan, schema mutation, or Production release before it happens.

## Release decision

Until all Phase 10 gates pass, the product remains in Preview. A successful Vercel build is necessary, not sufficient, for release.
