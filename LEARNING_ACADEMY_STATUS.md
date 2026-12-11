# NEURA AI Learning Academy — implementation status

Updated: 2026-12-11

## Live implementation on the Preview branch

- Learning Academy entry point is available from the home screen.
- Three tracks are present: IELTS, Digital SAT, and Mathematics.
- Each track currently has four interactive starter lessons.
- Each track's first lesson has five original multiple-choice questions; its second, third and fourth lessons have three.
- Lesson explanations, examples, prompts, answer choices, and feedback are localized in Uzbek, English, and Russian.
- Correct answers are checked locally and each answer includes an explanation.
- Learners can resume an unfinished attempt after refreshing the app.
- Best score and completed lesson count are summarized per track.
- Local progress is namespaced by the verified Telegram profile ID. It remains on the current device and is not cloud-synced.
- Lesson content, saved-progress validation, answer scoring, and progress isolation have automated Node tests.
- Each track has a five-question placement diagnostic with skill tags, localized explanations, and a provisional starting-lesson recommendation.
- Diagnostic UI is available inside lesson practice; it does not claim to estimate an official IELTS Band or SAT score.
- Placement question-bank validation and scoring thresholds have automated Node tests.
- GitHub CI and Vercel Preview must pass for the latest commit before it is considered release-ready.

## Explicitly not implemented yet

- Full IELTS curriculum and Academic/General mock exams.
- IELTS Writing rubric feedback, Speaking voice examiner, Listening/Reading audio and full passage banks.
- Full Digital SAT modules, official timing/navigation simulation, and domain-balanced question bank.
- Full Math prerequisite graph, mastery progression, hints, visual lessons, and cumulative review.
- Placement diagnostics that reliably estimate a learner's level.
- Server-side/cloud progress synchronization across devices.
- AI feedback and any score estimate for IELTS/SAT.
- Content authoring/review pipeline and human review of full mock exams.
- End-to-end browser tests and real Telegram device QA.

The interface must continue to label roadmap items as planned. Do not describe the Academy as a complete exam-preparation platform until the release gates in LEARNING_ACADEMY_BLUEPRINT.md pass.

## Release gates

1. Complete original content and reviewed answer keys for all published lessons.
2. Secure server-side progress persistence with Telegram initData verification and owner isolation.
3. Automated tests for persistence, scoring, navigation, timers, retries, and interrupted sessions.
4. Full browser/mobile/Telegram QA in Uzbek, English, and Russian.
5. Security and performance review, including Supabase RLS, grants, and advisor findings.
6. Reconciled Supabase migration history before any database migration.
7. Successful GitHub CI and Vercel Preview for the exact release commit.
8. Controlled production release, smoke tests, and a documented rollback path.

## Current data and migration safety

Supabase live migration history currently contains:
- 20261207103037 — initial_neura_ai_schema
- 20261207175242 — project_management_flags
- 20261208130326 — create_private_neura_media_bucket

The repository's migration filenames/versions do not match these three live records one-to-one. A read-only schema inventory confirmed the existing app tables and expected columns are present, but that is not sufficient to safely rewrite or replay migration history. Do not run db push, replay old migrations, or apply a new schema migration until the repository history and live baseline are reconciled.

Current access model observed:
- telegram_users, ai_usage, chat_messages, and projects have RLS enabled.
- Those tables have no policies and no anon or authenticated table grants; the app currently accesses them through server-side service_role.
- Credit RPC execution is restricted to service_role and the database owner.
- neura-media is a private bucket.
- Security Advisor's no-policy findings are informational under this server-only access model, not proof of public exposure.
- Default privileges currently grant new public-schema tables/functions/sequences to anon and authenticated for existing creator roles. Any future migration must explicitly revoke those privileges from client roles on every new object (and restrict function EXECUTE); do not rely on RLS alone.

No Production deployment or database schema change has been made by this implementation work.
