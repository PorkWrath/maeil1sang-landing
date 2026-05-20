-- 매일한상 상담 신청 (inquiries) 테이블
-- Supabase SQL Editor에서 실행하세요.

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  company text,
  headcount text,
  message text,
  created_at timestamptz not null default now(),
  is_contacted boolean not null default false
);

create index if not exists inquiries_created_at_idx
  on public.inquiries (created_at desc);

alter table public.inquiries enable row level security;

-- 익명(랜딩페이지)에서 상담 신청 INSERT만 허용
create policy "Allow anonymous insert on inquiries"
  on public.inquiries
  for insert
  to anon
  with check (true);
