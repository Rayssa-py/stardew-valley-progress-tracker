-- Progresso individual da primeira fazenda; não altera o perfil existente.
begin;
create table if not exists public.farm_progress (
 user_id uuid primary key references public.farm_profiles(user_id) on delete cascade,
 state jsonb not null default '{}'::jsonb check (jsonb_typeof(state) = 'object' and octet_length(state::text) <= 262144),
 updated_at timestamptz not null default now()
);
alter table public.farm_progress enable row level security;
revoke all on public.farm_progress from public, anon;
grant select, insert, update on public.farm_progress to authenticated;
drop policy if exists "Read own progress" on public.farm_progress;
create policy "Read own progress" on public.farm_progress for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Insert own progress" on public.farm_progress;
create policy "Insert own progress" on public.farm_progress for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Update own progress" on public.farm_progress;
create policy "Update own progress" on public.farm_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
commit;
