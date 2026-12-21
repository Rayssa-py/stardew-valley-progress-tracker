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

## Revisão visual do editor

- Verificar as miniaturas na galeria: seleção de cabelo, roupa, calça e acessórios atualiza a prévia e o seletor.
- Verificar se as opções salvas anteriormente aparecem corretamente ao editar.
- Verificar se a escolha aparece no dashboard sem novo cadastro.
- Verificar a galeria em celular e a navegação por teclado.

Foram verificadas 11 condições em simulação, incluindo todas as variantes individuais por pixels efetivamente renderizados, 100 combinações aleatórias e a sincronização dos controles da galeria. A imagem de prévia foi renderizada com as próprias camadas de pixel art; a interface completa ainda precisa de teste no navegador.

## Restauração do visual original

O desenho da primeira versão foi restaurado por preferência da desenvolvedora. A galeria e os campos de aparência foram preservados. Foram verificadas em simulação as 78 opções individuais do renderizador restaurado, sem mudança nos valores persistidos. A prévia `avatar-preview.png` registra a alternativa visual anterior, não a atual. Testar a galeria e o dashboard no site publicado.

## Animal de estimação

- Selecionar gato, cachorro ou nenhum: prévia atualizada imediatamente.
- Escolher uma das quatro pelagens; salvar e conferir no dashboard.
- Editar uma fazenda antiga com animal: usa pelagem padrão sem alterar o cadastro.
- Trocar a aparência do fazendeiro: não deve alterar a pelagem.
- Entrar novamente e conferir o avatar restaurado e o animal salvo no dashboard.

A pelagem é um campo opcional no JSON de avatar; não precisa de nova migração SQL.

Foram aprovadas 10 verificações simuladas, incluindo igualdade pixel a pixel do avatar antigo sem animal, quatro pelagens de cada espécie, compatibilidade do JSON, chamadas de desenho e sintaxe. As oito prévias foram renderizadas e conferidas. Teste integrado no navegador e Supabase ainda pendente.
