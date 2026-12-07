create table if not exists public.telegram_users (
  telegram_id bigint primary key,
  username text,
  first_name text not null default 'Telegram user',
  plan text not null default 'FREE' check (plan in ('FREE', 'PRO', 'ULTRA')),
  credits integer not null default 50 check (credits >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);

create table if not exists public.ai_usage (
  id bigint generated always as identity primary key,
  telegram_id bigint not null references public.telegram_users(telegram_id) on delete cascade,
  action text not null,
  credits integer not null,
  created_at timestamptz not null default now()
);

create index if not exists ai_usage_telegram_created_idx
  on public.ai_usage (telegram_id, created_at desc);

alter table public.telegram_users enable row level security;
alter table public.ai_usage enable row level security;

revoke all on public.telegram_users from anon, authenticated;
revoke all on public.ai_usage from anon, authenticated;

create or replace function public.consume_telegram_credits(
  p_telegram_id bigint, p_amount integer, p_action text
) returns integer
language plpgsql security definer set search_path = public
as $$
declare remaining integer;
begin
  if p_amount <= 0 or p_amount > 100 then raise exception 'INVALID_CREDIT_AMOUNT'; end if;
  update public.telegram_users
     set credits = credits - p_amount, updated_at = now()
   where telegram_id = p_telegram_id and credits >= p_amount
   returning credits into remaining;
  if not found then raise exception 'INSUFFICIENT_CREDITS'; end if;
  insert into public.ai_usage (telegram_id, action, credits) values (p_telegram_id, p_action, p_amount);
  return remaining;
end;
$$;

create or replace function public.refund_telegram_credits(
  p_telegram_id bigint, p_amount integer, p_action text
) returns integer
language plpgsql security definer set search_path = public
as $$
declare remaining integer;
begin
  if p_amount <= 0 or p_amount > 100 then raise exception 'INVALID_CREDIT_AMOUNT'; end if;
  update public.telegram_users
     set credits = credits + p_amount, updated_at = now()
   where telegram_id = p_telegram_id
   returning credits into remaining;
  if not found then raise exception 'TELEGRAM_USER_NOT_FOUND'; end if;
  insert into public.ai_usage (telegram_id, action, credits) values (p_telegram_id, p_action, -p_amount);
  return remaining;
end;
$$;

revoke all on function public.consume_telegram_credits(bigint, integer, text) from public, anon, authenticated;
revoke all on function public.refund_telegram_credits(bigint, integer, text) from public, anon, authenticated;
grant execute on function public.consume_telegram_credits(bigint, integer, text) to service_role;
grant execute on function public.refund_telegram_credits(bigint, integer, text) to service_role;

 
create table if not exists public.chat_messages (
  id bigint generated always as identity primary key,
  telegram_id bigint not null references public.telegram_users(telegram_id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null check (char_length(content) between 1 and 6000),
  created_at timestamptz not null default now()
);

create index if not exists chat_messages_telegram_created_idx
  on public.chat_messages (telegram_id, created_at desc);

alter table public.chat_messages enable row level security;
revoke all on public.chat_messages from anon, authenticated;
