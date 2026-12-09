# NEURA AI — Product & Engineering Roadmap

Last reviewed: 2026-12-09  
Active development branch: `design/telegram-workspace-refresh`  
Status: roadmap and verification record. A feature is not considered production-ready merely because its code or Preview build exists.

## Product direction

Build NEURA AI as a fast, dependable, multilingual AI workspace that feels native inside Telegram. Optimize for clarity, low friction, trustworthy answers, safe defaults, and useful work completed—not a long list of disconnected tools.

Do not copy competitors' branding or layouts. Learn from interaction patterns, then implement a distinct NEURA design system.

## Current implementation inventory

The current code includes:

- Telegram Mini App bootstrap and server-side signed `initData` verification with freshness checks.
- Supabase-backed Telegram profiles, credit reservation/refund, saved chat history, and isolated project workspaces.
- Groq-powered AI chat with streaming and Stop handling.
- Groq built-in browser search for Web Research; source citations are enabled, and the response is asked to provide direct Markdown links for sources actually used.
- Cloudflare Workers AI FLUX.1 [schnell] image generation.
- ElevenLabs text-to-speech and Deepgram speech transcription.
- Uzbek, English, and Russian interface language support.
- Telegram theme adaptation, native BackButton/haptics, and safe-area-aware mobile layout.
- TXT/Markdown/CSV browser-side text analysis with size and character limits; no PDF/DOCX extraction pipeline yet.
- Coding assistance that analyzes submitted code but does not execute it.
- Project CRUD, search, pin/archive, restoration, and chat export.

Provider calls depend on their corresponding Vercel environment variables. A code path existing does not prove that the provider key, account quota, model access, or real Telegram client flow has been configured and tested.

## Provider migration

The application provider layer is being standardized on Groq for chat/research and Cloudflare Workers AI for image generation. OpenAI API and fal.ai are being removed from the application runtime. Voice remains on ElevenLabs and Deepgram for now.

## Current release state

- Active branch: `design/telegram-workspace-refresh`.
- Provider migration code is in progress; the latest commit must pass CI and Vercel Preview before it is treated as deployable.
- Production remains unchanged.
- Telegram Android end-to-end testing, provider smoke tests, and database migration state still require explicit verification.
- Vercel Hobby runtime-log retention is limited; an empty log query is not proof that no errors occurred.

## Product principles

1. One obvious primary action on each screen.
2. Show progress immediately; stream partial output rather than leaving a blank wait state.
3. Keep answers readable: concise by default, expandable detail when useful.
4. Make sources visible for research; distinguish sourced facts from model inference.
5. Give users control over saved context, history, projects, and data deletion.
6. Explain credit cost before expensive generation; show remaining balance and refund failed requests.
7. Keep interface strings and AI responses consistent with the selected language.
8. Respect Telegram theme, device safe areas, accessibility, and reduced-motion settings.
9. Never claim an operation succeeded until the server/provider confirms it.
10. Age-appropriate safety by default; no adult companion modes, dangerous product workflows, or speculative financial trading features.

## Prioritized roadmap

### P0 — Reliability and launch readiness

- Add automated tests for Telegram authentication, API validation, project ownership/isolation, chat persistence, citations, and credit reservation/refund.
- Verify every Supabase migration is applied in the target Preview database; test RLS and service-role isolation.
- Add request IDs, provider latency, and structured error categories without logging secrets or private content.
- Verify Telegram webhook, Mini App URL, menu button, and access restrictions in a dedicated Preview bot.
- Run real Android Telegram tests in light and dark themes, including narrow screens, BackButton, haptics, app resume, and network interruption.
- Keep Production unchanged until a tested release is explicitly approved.

### P1 — Core interaction quality

- Complete localization audit across all screens, errors, empty states, dates, numbers, and accessibility labels.
- Verify cancellation, partial-stream persistence, retry, edit/resend, and duplicate-submit handling.
- Improve context controls and ensure custom instructions cannot override system safety or application rules.
- Add deletion controls for individual conversations and user data with clear confirmation.
- Add an automated regression suite and build/lint gates for every active branch.

### P2 — Practical AI tools

- Build secure PDF/DOCX/image upload, server-side extraction, grounded Q&A, and per-user deletion.
- Improve research result quality, source metadata, export, and conflicting-evidence handling.
- Add image history and user-controlled media deletion.
- Evaluate Uzbek/English/Russian transcription and speech quality with representative test cases.
- Review provider latency, availability, quotas, and cost per action before changing defaults.

### P3 — Telegram-native features

- Evaluate a clear mapping between in-app projects and Telegram private-chat topics.
- Add a feedback/report-issue workflow with categories and status.
- Consider group helper mode only with explicit mention/context boundaries and privacy controls.
- Use Telegram rich messages, checklists, and polls where they reduce friction.

### P4 — Advanced capabilities (only after core quality)

- Multi-step task runner with explicit plan, approval gates, progress, and audit history.
- Connected services through narrow, revocable permissions.
- Scheduled reminders and recurring reports with user-defined cadence and timezone handling.
- Video generation only after provider, moderation, latency, and cost decisions.
- Telegram Stars only after pricing, refund, support, and policy review.

## Quality gates

Before calling a feature ready:

- TypeScript build and lint pass.
- API input validation and Telegram identity verification pass.
- Ownership and authorization tests pass.
- Loading, empty, success, failure, retry, and cancellation states exist.
- Mobile Telegram Android test passes; light and dark themes pass.
- Uzbek, English, and Russian copy is reviewed.
- Credit charge/refund behavior is verified.
- No secret, private prompt, or personal file content appears in logs.
- A real end-to-end test is recorded; otherwise mark the feature unverified.

## Provider and configuration map

- Groq: chat and built-in browser search. Uses `GROQ_API_KEY`; the browser-search path requires a supported GPT-OSS model.
- Cloudflare Workers AI: FLUX.1 [schnell] image generation. Uses `CLOUDFLARE_API_TOKEN` with Workers AI Write permission and `CLOUDFLARE_ACCOUNT_ID`.
- ElevenLabs: text-to-speech (`ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`).
- Deepgram: speech transcription (`DEEPGRAM_API_KEY`).
- Supabase: profiles, credits, chat history, projects, and private media storage.
- Telegram Bot API: Mini App identity, webhook, and bot commands.
- Vercel: Preview/Production hosting and serverless API routes.

Do not paste credentials into chat or commit them. Configure secrets only in the appropriate provider's encrypted environment settings.

## Research sources

- Groq browser search: https://console.groq.com/docs/tool-use/built-in-tools/browser-search
- Cloudflare Workers AI FLUX.1 [schnell]: https://developers.cloudflare.com/workers-ai/models/flux-1-schnell/
- Cloudflare Workers AI pricing: https://developers.cloudflare.com/workers-ai/platform/pricing/
- Telegram Mini Apps: https://core.telegram.org/bots/webapps
- Telegram Bot Features: https://core.telegram.org/bots/features
- Telegram FAQ: https://telegram.org/faq

This roadmap is a planning and verification record, not a claim that all listed capabilities are complete. Production remains unchanged unless the owner explicitly approves a Production release.
