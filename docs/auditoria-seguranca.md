# Auditoria pré-lançamento

A inspeção das três migrações encontrou RLS e políticas de proprietário nas quatro tabelas, bem como chaves estrangeiras em cascata. Isso não comprova o estado do projeto publicado.

1. Execute [a consulta de leitura](../supabase/auditoria-rls.sql) no SQL Editor. Verifique quatro linhas, RLS verdadeiro, anon_tem_acesso falso, authenticated_le_grava verdadeiro e as três políticas por tabela restritas a auth.uid() = user_id. Verifique as chaves estrangeiras e ON DELETE CASCADE. Examine permissões DELETE, políticas extras e permissões de coluna se houver divergências.
2. Em duas contas descartáveis, crie fazendas distintas. Confirme que as listas não mostram fazendas da outra conta e que abrir o link da outra fazenda não revela dados. Não use contas reais de terceiros.
3. Faça backup de ambas. Exclua somente uma conta de teste e confira no painel que os registros associados foram removidos e que a outra conta permanece funcionando. Não compartilhe capturas contendo e-mails, UUIDs de usuários, tokens ou dados de fazendas.
4. Revise a retenção efetiva do Supabase e Brevo, defina um canal privado do projeto e valide o aviso de privacidade antes de divulgar. Não publique endereço pessoal nem use issues para solicitações privadas.

Referência: https://supabase.com/docs/guides/database/postgres/row-level-security

## Resultado da consulta no projeto publicado

Em 23/12/2026, a desenvolvedora executou a consulta no Supabase publicado e forneceu os resultados: as quatro tabelas existem, RLS está ativo, anon não possui as permissões CRUD consultadas, authenticated possui SELECT/INSERT/UPDATE e cada tabela apresenta as três políticas de proprietário (auth.uid() = user_id). As quatro chaves estrangeiras esperadas usam ON DELETE CASCADE. A tabela legada farm_progress possui concessão efetiva de DELETE para authenticated, embora não exista política DELETE que autorize linhas. A desenvolvedora executou REVOKE DELETE e confirmou authenticated_delete = false em 23/12/2026; os testes funcionais de isolamento e conflito de gravação continuam pendentes; a cascata de registros atuais foi confirmada conforme resultado abaixo.

Ajuste aplicado no SQL Editor (resultado false confirmado pela desenvolvedora):

```sql
REVOKE DELETE ON TABLE public.farm_progress FROM authenticated;
SELECT has_table_privilege('authenticated', 'public.farm_progress', 'DELETE') AS authenticated_delete;
```

O resultado esperado é false. Revogar a permissão não exclui registros e não altera as chaves estrangeiras de cascata. Se continuar true, investigar concessões herdadas antes de novas mudanças. Depois, repetir a consulta de auditoria e validar o comportamento com contas descartáveis.

### Exclusão em cascata — resultado confirmado

Em 23/12/2026, a desenvolvedora confirmou a exclusão pelo aplicativo de uma conta descartável no Supabase publicado. Contagens antes/depois: auth.users 1→0, farms 1→0, farm_save_progress 1→0, farm_profiles 0→0, farm_progress 0→0. Exclusão de conta, fazenda e progresso atuais aprovada nesse cenário; tabelas legadas estavam vazias, portanto a remoção de linhas legadas não foi exercitada. Não foram registrados identificadores nem e-mails. Isolamento entre contas e conflito de gravação no banco real ainda precisam de validação específica.
