-- Somente leitura. Execute no SQL Editor do projeto publicado.
-- Não retorna registros de fazendas, e-mails, tokens ou IDs de usuários.
-- Esperado: 4 tabelas, RLS true, anon sem acesso, authenticated com SELECT/INSERT/UPDATE.
with alvo(nome) as (values ('farm_profiles'),('farm_progress'),('farms'),('farm_save_progress')),
tabelas as (
 select a.nome,c.oid,c.relrowsecurity as rls
 from alvo a left join pg_namespace n on n.nspname='public'
 left join pg_class c on c.relnamespace=n.oid and c.relname=a.nome and c.relkind in ('r','p')
)
select nome as tabela, rls,
 case when oid is null then null else has_table_privilege('anon',oid,'SELECT') or has_table_privilege('anon',oid,'INSERT') or has_table_privilege('anon',oid,'UPDATE') or has_table_privilege('anon',oid,'DELETE') end as anon_tem_acesso,
 case when oid is null then null else has_table_privilege('authenticated',oid,'SELECT') and has_table_privilege('authenticated',oid,'INSERT') and has_table_privilege('authenticated',oid,'UPDATE') end as authenticated_le_grava,
 case when oid is null then null else has_table_privilege('authenticated',oid,'DELETE') end as authenticated_delete,
 coalesce((select jsonb_agg(jsonb_build_object('nome',p.policyname,'comando',p.cmd,'roles',p.roles,'tipo',p.permissive,'using',p.qual,'check',p.with_check) order by p.policyname)
 from pg_policies p where p.schemaname='public' and p.tablename=tabelas.nome),'[]'::jsonb) as politicas,
 coalesce((select jsonb_agg(pg_get_constraintdef(k.oid) order by k.conname) from pg_constraint k where k.conrelid=tabelas.oid and k.contype='f'),'[]'::jsonb) as chaves_estrangeiras
from tabelas order by nome;
