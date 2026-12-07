# NEURA AI — PROJECT STATUS

## Completed in branch restore-ui

- Restored the Telegram Mini App dashboard interface.
- Added Telegram Web App SDK bootstrap and mobile viewport handling.
- Added server-side Telegram initData HMAC verification with expiry checks.
- Added Supabase profile upsert and atomic credit reservation/refund functions.
- Added backend endpoints for AI chat, image generation, text-to-speech, and chat history.
- Added coding-assistant and pasted-text document-analysis modes.
- Added the initial Supabase schema migration for Telegram users, usage ledger, and chat history.
- Added a Telegram bot webhook for /start, /app, and /help.
- Added a setup script to register bot commands and the Mini App menu button.
- Added server environment-variable documentation.
- Added TypeScript checks for API and private server modules.

## Validation

- Vercel Preview build completed successfully for the restore-ui branch.
- TypeScript build and Vite production build completed.
- Preview homepage returns HTTP 200.
- API routes load and return HTTP 405 for GET requests, as expected for POST-only endpoints.
- Production deployment and main branch have not been changed.

## External setup still required

- No Preview environment variables are currently configured in Vercel.
- Apply supabase/migrations/202612070001_initial_schema.sql to the intended Supabase project.
- Configure TELEGRAM_BOT_TOKEN, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, and OPENAI_API_KEY in Vercel Preview settings.
- Configure the optional OpenAI TTS model/voice variables if needed.
- The Preview deployment is protected by Vercel SSO; a public HTTPS URL or an explicitly permitted access configuration is required before a Telegram bot can open it.

## Not implemented yet

- Video generation provider integration.
- Audio transcription and voice input.
- PDF/DOCX file upload and parsing (document mode currently accepts pasted text).
- Telegram Stars payments, subscription enforcement, and refunds.
- Referral links and reward logic.
- Public Telegram webhook URL and end-to-end bot command verification (route and setup script are implemented; Vercel SSO currently blocks direct Telegram access to the Preview URL).
- Production deployment and merge to main.

## Next steps

1. Connect the Supabase project and apply the migration.
2. Add the server-side Preview environment variables in Vercel.
3. Test Telegram authentication, chat, image, voice, credits, and saved history end-to-end.
4. Select and integrate a video provider.
5. Add file-based document processing and Telegram bot commands.
6. Open and review a pull request before any production merge.
