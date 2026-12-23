# Auditoria pré-lançamento

A inspeção das três migrações encontrou RLS e políticas de proprietário nas quatro tabelas, bem como chaves estrangeiras em cascata. Isso não comprova o estado do projeto publicado.

1. Execute [a consulta de leitura](../supabase/auditoria-rls.sql) no SQL Editor. Verifique quatro linhas, RLS verdadeiro, anon_tem_acesso falso, authenticated_le_grava verdadeiro e as três políticas por tabela restritas a auth.uid() = user_id. Verifique as chaves estrangeiras e ON DELETE CASCADE. Examine permissões DELETE, políticas extras e permissões de coluna se houver divergências.
2. Em duas contas descartáveis, crie fazendas distintas. Confirme que as listas não mostram fazendas da outra conta e que abrir o link da outra fazenda não revela dados. Não use contas reais de terceiros.
3. Faça backup de ambas. Exclua somente uma conta de teste e confira no painel que os registros associados foram removidos e que a outra conta permanece funcionando. Não compartilhe capturas contendo e-mails, UUIDs de usuários, tokens ou dados de fazendas.
4. Revise a retenção efetiva do Supabase e Brevo, defina um canal privado do projeto e valide o aviso de privacidade antes de divulgar. Não publique endereço pessoal nem use issues para solicitações privadas.

Referência: https://supabase.com/docs/guides/database/postgres/row-level-security

Resultado: inspeção do código realizada; execução no projeto publicado e teste de isolamento/cascata pendentes.
