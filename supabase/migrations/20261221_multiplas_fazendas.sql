-- Múltiplas fazendas e progresso por save. Execute uma vez no SQL Editor.
-- Migração aditiva: conserva as tabelas antigas e copia seus dados sem sobrescrever.
begin;

create table if not exists public.farms (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 player_name text not null check (char_length(btrim(player_name)) between 1 and 50),
 farm_name text not null check (char_length(btrim(farm_name)) between 1 and 60),
 favorite_thing text not null default '' check (char_length(favorite_thing) <= 60),
 pet text not null check (pet in ('gato','cachorro','nenhum')),
 farm_type text not null check (farm_type in ('padrao','rio','floresta','colina','selvagem','quatro-cantos','praia','prado')),
 avatar jsonb not null check (jsonb_typeof(avatar)='object' and octet_length(avatar::text)<=2048
   and avatar ?& array['pele','cabelo','camisa','calca','acessorio','corCamisa','corCabelo','corOlhos','corCalca','corAcessorio']),
 created_at timestamptz not null default now(),
 unique(id,user_id)
);
create index if not exists farms_owner_idx on public.farms(user_id,created_at);

create table if not exists public.farm_save_progress (
 farm_id uuid primary key,
 user_id uuid not null,
 state jsonb not null default '{}'::jsonb check (jsonb_typeof(state)='object' and octet_length(state::text)<=262144),
 updated_at timestamptz not null default now(),
 foreign key(farm_id,user_id) references public.farms(id,user_id) on delete cascade
);
create index if not exists farm_save_progress_owner_idx on public.farm_save_progress(user_id);
alter table public.farms enable row level security;
alter table public.farm_save_progress enable row level security;
revoke all on public.farms,public.farm_save_progress from public,anon,authenticated;
grant select,insert,update on public.farms,public.farm_save_progress to authenticated;

drop policy if exists "farm read own" on public.farms;
create policy "farm read own" on public.farms for select to authenticated using ((select auth.uid())=user_id);
drop policy if exists "farm insert own" on public.farms;
create policy "farm insert own" on public.farms for insert to authenticated with check ((select auth.uid())=user_id);
drop policy if exists "farm update own" on public.farms;
create policy "farm update own" on public.farms for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);

drop policy if exists "save read own" on public.farm_save_progress;
create policy "save read own" on public.farm_save_progress for select to authenticated using ((select auth.uid())=user_id);
drop policy if exists "save insert own" on public.farm_save_progress;
create policy "save insert own" on public.farm_save_progress for insert to authenticated with check ((select auth.uid())=user_id);
drop policy if exists "save update own" on public.farm_save_progress;
create policy "save update own" on public.farm_save_progress for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);

-- Usa o mesmo UUID do perfil antigo como ID da primeira fazenda.
insert into public.farms(id,user_id,player_name,farm_name,favorite_thing,pet,farm_type,avatar,created_at)
select user_id,user_id,player_name,farm_name,favorite_thing,pet,farm_type,avatar,created_at
from public.farm_profiles
on conflict (id) do nothing;

insert into public.farm_save_progress(farm_id,user_id,state,updated_at)
select p.user_id,p.user_id,p.state,p.updated_at
from public.farm_progress p
join public.farms f on f.id=p.user_id and f.user_id=p.user_id
on conflict (farm_id) do nothing;

commit;
