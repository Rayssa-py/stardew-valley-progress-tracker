# Testes da primeira fazenda

Pré-requisito: executar `supabase/migrations/20261221_primeira_fazenda.sql` no SQL Editor do projeto. Sem a tabela, o painel anterior continua acessível e informa que a personalização ainda não está disponível.

| Cenário | Resultado esperado |
|---|---|
| Login em conta sem perfil | Redirecionamento para a criação da primeira fazenda |
| Personalizar avatar | Prévia atualiza em tempo real |
| Sortear/restaurar aparência | Opções e prévia permanecem sincronizadas |
| Campos obrigatórios vazios | Nenhum dado é salvo |
| Salvar primeira fazenda | Dados persistem e painel abre |
| Sair e entrar novamente | Painel apresenta os mesmos dados |
| Editar fazenda e avatar | Alterações persistem sem criar outra linha |
| Acesso à criação sem login | Retorno ao login |
| Falha no banco | Erro visível; possibilidade de tentar novamente |
| Conta A e conta B | Cada uma vê e altera somente seu próprio perfil |
| Celular | Formulário e visualização cabem na tela |

A verificação real das políticas RLS exige duas contas de teste distintas, sem utilizar chaves administrativas para as chamadas. Conferir também se um usuário não autenticado não consegue consultar a tabela.

A criação inicial é limitada a uma fazenda por conta. Não há importação do save do jogo nem cálculo real de perfeição nesta fase.

Foram verificadas em simulação as 78 opções individuais (24 tons, 14 cabelos, 14 roupas, 4 partes de baixo, 14 acessórios e 8 cores de roupa), 50 sorteios, normalização de parâmetros, criação, edição, campos obrigatórios, falha de banco e redirecionamento sem sessão. A migração e o teste visual em navegador ainda precisam de validação real.
