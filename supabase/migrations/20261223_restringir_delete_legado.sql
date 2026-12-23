-- Menor privilégio para a tabela legada. Idempotente; não exclui dados.
-- Já aplicado no projeto publicado em 23/12/2026 pela desenvolvedora.
REVOKE DELETE ON TABLE public.farm_progress FROM authenticated;
