-- Primeira fazenda de cada usuário. Execute no SQL Editor do projeto Supabase.
-- Esta migração não altera as tabelas de autenticação nem remove perfis existentes.
begin;

create table if not exists public.farm_profiles (
    user_id uuid primary key references auth.users(id) on delete cascade,
    player_name text not null check (char_length(btrim(player_name)) between 1 and 50),
    farm_name text not null check (char_length(btrim(farm_name)) between 1 and 60),
    favorite_thing text not null default '' check (char_length(favorite_thing) <= 60),
    pet text not null check (pet in ('gato','cachorro','nenhum')),
    farm_type text not null check (farm_type in ('padrao','rio','floresta','colina','selvagem','quatro-cantos','praia','prado')),
    avatar jsonb not null check (
        jsonb_typeof(avatar) = 'object'
        and octet_length(avatar::text) <= 2048
        and avatar ?& array['pele','cabelo','camisa','calca','acessorio','corCamisa','corCabelo','corOlhos','corCalca','corAcessorio']
    ),
    created_at timestamptz not null default now()
);

alter table public.farm_profiles enable row level security;
revoke all on public.farm_profiles from anon, authenticated, public;
grant select, insert, update on public.farm_profiles to authenticated;

drop policy if exists "ler propria fazenda" on public.farm_profiles;
create policy "ler propria fazenda" on public.farm_profiles
    for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "criar propria fazenda" on public.farm_profiles;
create policy "criar propria fazenda" on public.farm_profiles
    for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "editar propria fazenda" on public.farm_profiles;
create policy "editar propria fazenda" on public.farm_profiles
    for update to authenticated using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

commit;
