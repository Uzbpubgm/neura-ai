create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  telegram_id bigint not null references public.telegram_users(telegram_id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_telegram_updated_idx
  on public.projects (telegram_id, updated_at desc);

alter table public.projects enable row level security;
revoke all on public.projects from anon, authenticated;

alter table public.chat_messages
  add column if not exists project_id uuid references public.projects(id) on delete cascade;

create index if not exists chat_messages_project_created_idx
  on public.chat_messages (project_id, created_at desc);

