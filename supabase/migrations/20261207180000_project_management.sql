alter table public.projects
  add column if not exists is_pinned boolean not null default false,
  add column if not exists is_archived boolean not null default false;

create index if not exists projects_owner_archive_pin_updated_idx
  on public.projects (telegram_id, is_archived, is_pinned desc, updated_at desc);
