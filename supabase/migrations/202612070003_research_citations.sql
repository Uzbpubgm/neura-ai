alter table public.chat_messages
  add column if not exists citations jsonb not null default '[]'::jsonb;

alter table public.chat_messages
  add constraint chat_messages_citations_array_check
  check (jsonb_typeof(citations) = 'array');
