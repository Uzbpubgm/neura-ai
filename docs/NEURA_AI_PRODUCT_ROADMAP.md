# NEURA AI — Product & Engineering Roadmap

Last reviewed: 2026-12-07
Branch: `restore-ui`
Status: planning document; proposed features are not implemented unless explicitly listed in README's Current implementation section.

## Product direction

Build NEURA AI as a fast, dependable, multilingual AI workspace that feels native inside Telegram. Optimize for clarity, low friction, trustworthy answers, safe defaults, and useful work completed—not a long list of disconnected tools.

Do not copy competitors' branding or layouts. Learn from interaction patterns, then implement a distinct NEURA design system.

## What exists today

The current README lists Telegram Mini App authentication, Supabase profiles/credits, AI chat, source-cited web research, Uzbek/English/Russian localization, Telegram theme adaptation, image generation presets, text-to-speech, document-text analysis/coding modes, saved chat history, and isolated project workspaces.

The following still need implementation or fresh verification: response streaming, speech transcription, document upload and extraction, video generation, Telegram Stars payments, referrals, and the voice-provider migration.

## Research findings

### Telegram platform capabilities worth using

- **Streaming drafts:** Telegram supports showing a draft while a private-chat bot response is generated. Use this for chat, research, and long-running tasks; provide a visible Stop action where supported.
- **Private-chat topics:** separate conversations or workspaces can be organized into topics. Evaluate whether Telegram topics should complement, rather than duplicate, the existing in-app project system.
- **Guest bot mode:** users can summon supported bots in groups by mentioning them. Investigate enabling NEURA as a context-limited helper; it must only process the explicitly addressed message and reply context.
- **Rich messages:** use structured messages, buttons, checklists, polls, images, audio, and files where these improve the task.
- **Bot-to-bot / managed bots:** possible future orchestration pattern, but defer until a real use case, permissions model, audit log, and cost controls exist.
- **Mini App integration:** maintain responsive mobile-first layouts, dynamic Telegram theme colors, native controls, safe areas, accessible labels, and smooth/reduced-motion-aware animation.

### Competitor patterns

- **Mira:** public product material emphasizes delegation, reminders, persistent context, connected tools, proactive briefings, multi-step workflows, and reporting back in Telegram. These are product claims from its public site, not independent hands-on verification.
- **Telegram AI assistant directories:** commonly list multi-model chat, image generation, document reading, translation, voice transcription, and content creation. Directory listings are discovery signals, not proof of reliability or quality.
- **Telegram's own AI features:** custom writing styles, translation/rewrite, AI access from group chats, streaming, and bot coordination show that fast, contextual interactions are becoming expected.

## Product principles

1. One obvious primary action on each screen.
2. Show progress immediately; stream partial output rather than leaving a blank wait state.
3. Keep answers readable: concise by default, expandable detail when useful.
4. Make sources visible for research; distinguish sourced facts from model inference.
5. Give users control over saved context, history, projects, and data deletion.
6. Explain credit cost before expensive generation; show remaining balance and refund failed requests.
7. Keep all interface strings and AI responses consistent with the selected language.
8. Respect Telegram theme, device safe areas, accessibility, and reduced-motion settings.
9. Never claim an operation succeeded until the server/provider confirms it.
10. Age-appropriate safety by default; no adult companion modes, dangerous product workflows, or speculative financial trading features.

## Proposed experience and design

### Home
- A clean greeting and a single prompt composer.
- Compact task cards: Ask, Research, Create image, Translate, Summarize, Code.
- Recent projects and recent conversations below the primary action.
- Avoid a crowded dashboard and excessive decorative gradients.

### Chat
- Streamed response with an unobtrusive progress state.
- Stop generation, retry, edit/resend, copy, share, and regenerate controls.
- Message actions: summarize, translate, simplify, expand, convert to checklist.
- Clear separation between user prompt, assistant answer, citations, and generated media.
- Preserve project context and allow users to switch projects without losing the current draft.

### Research
- Search plan/progress indicator.
- Source cards with title, domain, date where available, and direct links.
- Concise answer first, then key findings and source list.
- Flag conflicting or weak evidence; never fabricate citations.
- Export/share a research brief.

### Image studio
- Prompt suggestions, aspect ratio, style, and quality controls.
- Show estimated credit cost before generation.
- Generation progress, retry, save to history, and share.
- Add image editing only when an actual edit pipeline is implemented and tested.

### Voice
- Push-to-talk recording with explicit permission and recording state.
- Speech-to-text and text-to-speech as separate controls.
- Playback speed and voice selection only when supported by the chosen provider.
- Clear disclosure that audio is AI-generated.
- Migrate away from deprecated `gpt-4o-mini-tts` before its announced 2027-01-06 shutdown; design the new voice path around the Realtime API rather than changing only a model string.

### Files and knowledge
- Upload PDF, DOCX, TXT, and supported image formats.
- Validate file type/size; extract text server-side; show extraction status.
- Ask questions about the current file and cite page/section where feasible.
- Use private per-user storage, short-lived access URLs, ownership checks, deletion controls, and retention limits.
- Never expose service-role keys or raw storage paths to the client.

### Profile and settings
- Language, appearance, accessibility, voice preferences.
- Clear data controls: delete conversation, project, uploaded file, or all user data.
- Transparent usage/credit ledger and clear pricing before paid actions.
- Privacy summary and support/report issue entry.

## Prioritized implementation roadmap

### P0 — Reliability and launch readiness
- Re-run TypeScript + Vite production build on the latest `restore-ui` commit.
- Fix every build/lint/runtime issue before a Preview release.
- Verify Telegram initData authentication, ownership checks, credit reservation/refund, project isolation, and server-only secrets.
- Add automated tests for auth, chat, research citations, image request validation, project CRUD, and credit accounting.
- Add structured server logs with request IDs, provider latency, error categories, and no secrets or raw private prompts.
- Confirm the Mini App URL, bot menu button, webhook, and SSO/preview access rules. Keep Production untouched until explicitly approved.

### P1 — Core interaction quality
- Implement true streamed chat responses and a Stop action.
- Add optimistic but reversible UI states, retry, and clear error recovery.
- Measure time-to-first-token, total latency, failure rate, and cost per task.
- Improve onboarding with a short first-task path and skip option.
- Add message actions: copy, retry, translate, summarize, simplify.
- Complete full-app localization audit, including empty states, errors, accessibility labels, dates, and numbers.

### P2 — Practical AI tools
- Speech transcription with a separate upload/recording consent flow.
- Document upload, extraction, and grounded Q&A.
- Research brief export and stronger source-quality presentation.
- Better image history and generation controls.
- Voice API migration and end-to-end Uzbek/English/Russian quality evaluation.

### P3 — Telegram-native features
- Private-chat topic support or a well-integrated project/topic mapping.
- Community feedback intake with issue categories and status updates.
- Optional guest-mode group helper, after permission and privacy review.
- Polls for feature requests and release feedback.
- Mini App profile previews, translated screenshots, and a clear Launch App button.

### P4 — Advanced capabilities (only after core quality)
- Multi-step task runner with explicit plan, approval gates, progress, and audit history.
- Connected services through narrow, revocable permissions.
- Scheduled reminders and recurring reports with user-defined cadence.
- Video generation after provider, moderation, latency, and cost decisions.
- Telegram Stars only after pricing, refund, support, and policy review.

## Performance and quality gates

Before calling a feature ready:
- TypeScript build and lint pass.
- API input validation and Telegram identity verification pass.
- Ownership and authorization tests pass.
- Loading, empty, success, failure, retry, and cancellation states exist.
- Mobile Telegram Android test passes; light and dark themes pass.
- Uzbek, English, and Russian copy is reviewed.
- Credit charge/refund behavior is verified.
- No secret, private prompt, or personal file content appears in logs.
- A real end-to-end test is recorded; otherwise mark the feature as unverified.

## Connection and provider checklist

- **Already in project setup:** OpenAI API, Supabase, Telegram Bot API, Vercel.
- **Image generation:** GPT Image 2 may require OpenAI organization verification.
- **Voice:** current TTS model is deprecated; Realtime API migration is required.
- **File uploads:** Supabase Storage bucket plus secure extraction/parser pipeline is required.
- **Video:** separate video provider/API and cost/safety design required.
- **Payments:** Telegram Stars integration and support/refund design required.
- **Reminders:** persistent scheduler/queue and user timezone handling required.
- **Connected apps:** add only when a specific user workflow justifies the permission and connector.

No credentials should be pasted into chat or committed to Git. Configure secrets only in the appropriate provider's encrypted environment settings.

## Research sources

- Telegram Mini Apps design guidelines: https://core.telegram.org/bots/webapps
- Telegram Bot Features / streaming / guest bots / topics / rich messages: https://core.telegram.org/bots/features
- Telegram AI bot update (streaming, guest bots, bot-to-bot, custom AI styles): https://telegram.org/blog/ai-bot-revolution-11-new-features
- Telegram AI editor and managed bots: https://telegram.org/blog/ai-editor-mighty-polls-and-more
- Telegram FAQ for bots and Mini Apps: https://telegram.org/faq
- Mira public product overview: https://mira.tg/
- Mira Telegram integrations: https://mira.tg/integrations/telegram
- Telegram bot discovery directory (use as a discovery index, not a quality guarantee): https://versumo.app/category/ai/chatbots

## Current status

This document is a roadmap, not an implementation claim. The latest branch code must pass a fresh build and Preview end-to-end checks before it is described as ready. Production remains unchanged unless the owner explicitly approves a Production deployment.
