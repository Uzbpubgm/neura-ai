# NEURA AI Learning Academy — product blueprint

Status: Phase 0 research and interface foundation. This document is a product plan, not a claim that every listed capability is already live.

## Product direction

Add a dedicated Learning Academy area to NEURA AI with three independent tracks:
1. IELTS Academy — English foundations through IELTS readiness.
2. Digital SAT Academy — official Digital SAT-aligned Reading and Writing plus Math.
3. Math Academy — foundational arithmetic through advanced secondary-school topics, with optional enrichment.

The learning area should feel like a structured course platform, not three chat prompts. Each track needs its own curriculum, placement assessment, lesson player, question bank, practice modes, mock exams, feedback, progress analytics, and learner profile.

## Research benchmark

### IELTS
- British Council IELTS Ready combines short and full mock tests, AI feedback, skill-specific practice, courses, model answers, webinars, progress tracking, and a personalised study guide. Availability differs between free and booked-test premium access.
- IELTS.org publishes official preparation resources and sample tests. IELTS Academic and General Training share Listening and Speaking, while Reading and Writing differ.
- IELTS Academic test duration is 2h 45m: Listening about 30m, Reading 60m, Writing 60m, Speaking 11–14m.
- Writing assessment criteria include task achievement/response, coherence and cohesion, lexical resource, and grammatical range and accuracy. Task 2 has twice the weight of Task 1 in the Writing score.
- Speaking practice should mirror the three-part interview: familiar questions, a one-minute-preparation long turn, and follow-up discussion.

### Digital SAT
- College Board Bluebook provides timed full-length practice tests, score review, question review, tailored practice, and access to the Student Question Bank.
- Digital SAT is multistage adaptive. Reading and Writing has 2 x 32-minute modules (64 minutes total, 54 questions); Math has 2 x 35-minute modules (70 minutes total, 44 questions). Performance in module 1 determines the difficulty routing for module 2.
- Bluebook includes test-taking tools such as annotation/highlighting, line reader, answer eliminator, and flag-for-review. NEURA should provide analogous practice tools without claiming to reproduce the official Bluebook app.
- Official College Board questions and content must not be copied into NEURA. Build original questions aligned to the public skill blueprint and link to official practice for authentic materials.

### Mathematics
- Khan Academy's model emphasises structured courses, instructional videos, practice, immediate feedback, and mastery-based learning.
- NEURA should use prerequisite-aware topic maps, worked examples, scaffolded practice, mastery checks, cumulative review, and a personal error notebook.

## IELTS Academy requirements

### Entry and personalisation
- Explain IELTS Academic vs General Training and help the learner identify which one they need; do not guess. Include a reminder to confirm requirements with the institution/organisation.
- Placement diagnostic covering CEFR-style foundations (Pre-A1/A1 through C1/C2), grammar, vocabulary, reading, listening, and a short speaking/writing sample.
- Goal setup: target overall band, target date, available study days/minutes, current level, test type.
- Generate a realistic study plan from diagnostic results and target date.

### Curriculum
- Foundation English: alphabet/sounds, pronunciation, basic vocabulary, sentence structure, parts of speech, be/do/have, pronouns, articles, plurals, tenses, questions/negatives, prepositions, comparatives, modals, clauses, conditionals, passive voice, reported speech, punctuation, paragraphing.
- Vocabulary: topic-based word sets, collocations, phrasal verbs, word families, synonyms/paraphrases, academic vocabulary, spelling, spaced repetition, example sentences and contextual quizzes.
- Listening: form/note/table/summary completion, multiple choice, matching, map/plan labelling, sentence completion, short answers, distractors, number/date spelling, accent exposure, replay policy matching practice vs exam modes.
- Reading: skimming/scanning, main idea, detail, inference, writer's views/claims, matching headings/information/features, True/False/Not Given, Yes/No/Not Given, completion, multiple choice, time management.
- Writing: Academic Task 1 charts/tables/process/maps and Task 2 essays; General Task 1 letters and Task 2 essays. Draft editor, word count, planning, paragraph structure, coherence, grammar/vocabulary feedback, criterion-based estimated feedback, revision history, model responses.
- Speaking: Parts 1–3, cue cards, one-minute preparation, timed two-minute turn, follow-up discussion, recording/transcription, pronunciation/fluency feedback, vocabulary and grammar feedback, retry and compare.
- IELTS mock tests: skill tests, sectional tests, full timed tests, Academic and General variants, realistic instructions and review.
- Score reporting: raw correct counts where applicable, estimated bands with uncertainty, skill-level trends, criterion breakdowns. Never label AI estimates as official IELTS scores.

## Digital SAT Academy requirements

- Follow the College Board's current public Digital SAT blueprint and re-check it before each major content release.
- Diagnostic and adaptive practice routing. Keep a faithful distinction between NEURA's practice difficulty adaptation and official College Board scoring.
- Reading and Writing skill groups: Information and Ideas; Craft and Structure; Expression of Ideas; Standard English Conventions.
- Math skill groups: Algebra; Advanced Math; Problem-Solving and Data Analysis; Geometry and Trigonometry.
- Lessons, worked solutions, hints, formula review, graphing/calculator familiarisation, tables/graphs, student-produced responses, multiple choice, and common-error explanations.
- Timed module practice: 32 minutes for Reading and Writing; 35 minutes for Math. Full practice layout: 2 modules per section with a break between sections. Do not claim an NEURA score is an official SAT score.
- Review mode: answer explanations, bookmarked questions, flagged questions, skill breakdown, timing analysis, and tailored follow-up sets.
- Link to College Board Bluebook and official Student Question Bank for authentic official practice.

## Math Academy requirements

- Placement test and prerequisite graph; unlock topics based on demonstrated mastery, not only age or grade.
- Core pathway: number sense, arithmetic, fractions/decimals/percentages, ratios/rates, integers, exponents/roots, expressions/equations, linear equations/inequalities, systems, functions, polynomials, factoring, quadratics, geometry, coordinate geometry, measurement, probability, statistics, trigonometry, sequences, precalculus, and optional calculus.
- Each lesson: concise explanation, visual intuition, worked examples, guided practice, independent practice, hint ladder, full solution, mastery quiz, and spaced review.
- Multiple representations: text, diagrams, tables, number lines, graphs, and step-by-step algebra.
- Error analysis should identify the misconception and assign prerequisite practice.
- Calculator policy should be configurable by lesson/test mode.

## Shared learning platform features

- Personal dashboard and daily study plan.
- Skill/topic map with mastery levels and prerequisites.
- Searchable lesson and question bank.
- Practice modes: untimed learning, timed drills, mixed review, challenge, and full mock exam.
- Question types: multiple choice, multiple select, numeric entry, short response, matching, ordering, gap fill, audio-based, passage-based, and writing/speaking submissions.
- Immediate feedback with explanation, not just a right/wrong marker.
- AI tutor grounded in the current lesson and trusted course material; never invent official scoring or source facts.
- Mistake notebook with tags, cause, correction, and spaced retry.
- Flashcards and spaced repetition for vocabulary, formulas, and concepts.
- Goals, streaks, reminders (opt-in), study calendar, and weekly reports.
- Accessibility: keyboard navigation, readable type, captions/transcripts, reduced motion, screen-reader labels, adjustable audio volume and playback controls where practice rules permit.
- Save/resume attempts safely, including network interruptions; prevent duplicate submissions.
- Uzbek explanations by default for beginners, with English-first immersion as the learner advances; app UI remains Uzbek/English/Russian.
- Age-appropriate content and privacy: only collect learning data needed for the service; no public leaderboards by default.

## Content quality and scoring safeguards

- Build original practice content. Use public exam specifications to align formats; do not reproduce proprietary question banks, paid course content, answer keys, or audio.
- Every question needs a stable ID, source/provenance, skill tags, difficulty, correct answer, explanation, and reviewer status.
- Automated content checks: answer-key consistency, ambiguity, spelling, duplicate detection, reading-level checks, and test timing.
- High-stakes score estimates must be labelled unofficial and show uncertainty. Writing and speaking AI feedback is formative, not a guaranteed examiner score.
- Human review is required before publishing scored question sets and full mock tests.

## Technical architecture proposal

- Keep the learning area separate from the existing general chat and existing project history.
- Suggested server-owned tables after migration-history reconciliation: learning_profiles, learning_courses, learning_units, learning_lessons, learning_questions, learning_attempts, learning_answers, learning_progress, learning_vocab_reviews, and learning_study_plans.
- Store question content and answer keys server-side; never ship answer keys for an entire exam to the client before submission.
- RLS must enforce owner-only access. Server APIs verify Telegram initData and use service role; never trust client-supplied Telegram IDs.
- Version content and attempts so updates do not corrupt old results.
- Use idempotency keys for answer submission and transactional attempt completion.
- Do not add or apply Supabase migrations until the existing repository/live migration-history mismatch is reconciled. Do not touch Production schema as part of this foundation work.
- AI feedback should use a dedicated server route with strict input/output schemas, size limits, rate limits, safe prompts, and provider failure handling. Do not call paid providers without approved budget and account consent.

## Delivery plan

### Phase 0 — research and product foundation
- Benchmark official resources and competitor feature patterns.
- Define curricula, scoring safeguards, data model, UX, and acceptance criteria.
- Add a dedicated Academy entry point to the NEURA interface.

### Phase 1 — functional learning core
- Implement learner profile, placement diagnostics, course/unit/lesson navigation.
- Add original, reviewed starter question banks for each track.
- Add practice runner, explanations, answer review, and local draft recovery.
- Add secure persistence and progress tracking after migration reconciliation.

### Phase 2 — exam simulators and AI feedback
- IELTS skill/full mocks, writing rubric feedback, speaking recording/transcription and formative feedback.
- Digital SAT module simulator, question routing, timer, review tools, and analytics.
- Math mastery engine, prerequisite graph, adaptive practice, and error notebook.

### Phase 3 — completeness and release quality
- Expand and human-review the question bank.
- Add accessibility, localisation, load/performance testing, mobile QA, telemetry, abuse/rate-limit protections.
- Run E2E tests and a controlled Telegram test-bot rollout.
- Production release only after explicit approval and full acceptance testing.

## Acceptance criteria

- A learner can start at absolute beginner level and see a coherent prerequisite-based route.
- No track is merely a generic chat wrapper.
- Every published question has a verified answer and explanation.
- Test timers, question navigation, answer persistence, review, and score calculations are covered by automated tests.
- IELTS and SAT score estimates are clearly marked unofficial.
- Learners can inspect progress by skill/topic and understand the next best study action.
- Data is private and isolated per Telegram account.
- App works on narrow mobile screens and in Uzbek, English, and Russian UI modes.
- Production stays unchanged until the user explicitly approves release.


## GoPrep benchmark — expanded IELTS feature requirements

Benchmark reviewed against GoPrep's official website guide and current Google Play / App Store descriptions (December 2026). Treat these as product patterns to learn from, not material to copy. GoPrep is an independent commercial product; NEURA must create original curriculum, questions, audio, prompts, and feedback.

### Core GoPrep patterns to match or improve
- Full exam simulations for IELTS Academic and General Training, with all four skills and realistic section timing.
- Section-only practice as well as full mocks; a substantial, expandable question library with multiple question formats.
- Writing Task 1 and Task 2 editor with timer, word count, criterion-level feedback, sentence-level annotations, grammar corrections, vocabulary alternatives, and a revision workflow.
- Speaking AI examiner with the three IELTS parts, dynamic follow-up questions, natural voice conversation, optional push-to-talk / hands-free modes, transcript, and separate feedback for fluency/coherence, lexical resource, grammatical range/accuracy, and pronunciation.
- Listening and Reading instant answer review, clear explanations for each wrong answer, and AI tutor hints that guide the learner rather than immediately revealing the answer.
- Personal day-by-day study plan built from target band, exam date, available study time, diagnostic results, and weakest skills; automatically rebalances after new results.
- Vocabulary system with spaced-repetition flashcards, AI-assisted card creation, and recognition, production, and mixed review modes.
- Analytics for estimated band trends, accuracy by question type, skill-level progress, time spent, recurring errors, and shareable progress summaries.
- Persistent test progress: autosave answers, resume unfinished tests, retain attempt history, and recover safely after a connection interruption.
- Optional study reminders, exam countdown, study streak, and a learner-controlled reminder schedule.
- Free entry tools may include band calculators, Writing/Speaking topic generators, short learning games, and preparation guides; access limits must be transparent.

### NEURA differentiation
- True beginner-to-IELTS pathway, not only mock tests for learners who already know English.
- Uzbek-first explanations for beginners, with English immersion controls and English/Russian UI.
- Explain why an answer is correct, identify the underlying skill gap, then assign a short targeted lesson and retry set.
- Make feedback actionable: quote the learner's own sentence, label the issue, explain the reason, offer a corrected version, and provide a new example.
- Keep practice, exam simulation, and teaching modes distinct. Practice mode may include hints/replay; strict exam mode follows the configured exam rules.
- Give honest confidence ranges for AI Writing/Speaking estimates; never guarantee a real-world band or imply NEURA is an official IELTS examiner.
- Provide a clear data export/delete path and learner privacy controls; reminders are opt-in.

### IELTS question bank coverage
Create original, reviewed content for the common IELTS question families:
- Listening: form/note/table/flow-chart/summary completion, multiple choice, matching, plan/map/diagram labelling, sentence completion, and short answers.
- Reading: multiple choice, True/False/Not Given, Yes/No/Not Given, matching headings, matching information/features, sentence/summary/table/flow-chart completion, and short answers.
- Writing: Academic Task 1 charts/tables/process/maps; General Training Task 1 letters; Task 2 opinion, discussion, advantages/disadvantages, problem/solution, and two-part prompts.
- Speaking: Part 1 topic questions, Part 2 cue cards with preparation timer, and Part 3 abstract follow-up discussion.
Every item needs a stable ID, skill and question-type tags, difficulty, expected time, verified answer or rubric, explanation, provenance, and human-review status.

### Suggested IELTS learner dashboard
1. Today's plan and next recommended activity.
2. Exam countdown and target band.
3. Current estimated overall band plus per-skill trend (clearly unofficial).
4. Continue unfinished mock / lesson.
5. Weakest skill and weakest question types.
6. Vocabulary review due today.
7. Recent writing and speaking feedback.
8. Study streak and optional reminders.


## Cross-track product quality upgrades — research synthesis (December 2026)

This section translates the external benchmark into NEURA-specific product requirements. It does not imply that the functions are already implemented.

### SAT fidelity and honesty
- Keep four Reading and Writing domains and four Math domains visible in diagnostics and analytics.
- Represent the official multistage structure accurately in exam-preparation guidance: two timed modules per section, 32 minutes each for Reading and Writing and 35 minutes each for Math.
- NEURA practice may route learners to easier or harder original questions after a diagnostic, but must never claim that this is the College Board's official adaptive algorithm or an official SAT score.
- Build review tools around the real learner workflow: highlight/annotate, flag for later, eliminate choices, move between questions within the active module, and review after submission.
- Make official Bluebook and Student Question Bank links easy to find; NEURA questions must be original and reviewed.

### Mathematics mastery engine
- Start with a readiness check that samples prerequisite skills and can be paused/resumed.
- Represent topic dependencies as a directed skill graph. A learner who struggles with fractions should receive prerequisite repair before being pushed into rational expressions.
- Use a consistent skill progression such as: Not started → Learning → Practising → Secure. Promotion requires evidence from more than one question or one lucky guess.
- A lesson should move from intuition and a worked example to guided practice, independent practice, a short mastery check, and later cumulative review.
- Hints should be progressive: first point to the relevant idea, then provide a smaller step, and reveal the full worked solution only when requested.
- Every incorrect response should be tagged with a likely misconception and mapped to a useful next activity; do not just repeat the same question.

### IELTS scoring and feedback
- Match the public IELTS assessment criteria for Writing and Speaking, but label all automated results as NEURA estimates, not official IELTS scores.
- Show criterion-level feedback, concrete evidence from the learner's response, a revision suggestion, and a targeted retry.
- Keep Academic and General Training content separate where the exam differs; never silently choose a test type for the learner.
- In Listening and Reading, explain the reasoning behind the correct answer and why the learner's selected answer does not fit the passage/audio.

### Shared learning experience
- The first screen after choosing a course should answer four questions: where am I now, what should I do today, why is it recommended, and how will I know I improved?
- Keep three modes distinct: Learn (worked examples and hints), Practice (targeted drills and explanations), and Exam (timed, rule-constrained simulation).
- Preserve learner work across refreshes and network interruptions; use server-confirmed saves for final results once secure persistence is implemented.
- Keep streaks and reminders supportive and optional. Never punish a learner for a missed day or expose private study performance on a public leaderboard by default.
- Use accessible controls and responsive layouts first for narrow Telegram Mini App screens; do not make hover the only way to discover an action.

### Release gates before describing Academy as fully functional
1. All three tracks have real lessons and reviewed original questions, not only curriculum labels.
2. Practice attempts save and resume correctly across devices after secure server persistence is available.
3. Correct answers, scoring, timers, module navigation, and feedback have automated tests.
4. AI feedback is validated against reviewer examples and clearly discloses uncertainty.
5. Mobile, keyboard, screen-reader, and Uzbek/English/Russian checks pass.
6. No production database migration or Production deployment occurs until migration drift is reconciled and explicit release approval is given.
