# Stardew Tracker — notas para o lançamento 1.0.0

**Rascunho. Não é uma release publicada.** Consulte [validação](validacao-v1.md) antes de criar a tag.

## Novidades

- Importação local ampliada de saves, prévia por categoria, backup JSON e múltiplas fazendas.
- Catálogos de remessas, pesca, receitas, fabricação, museu, relacionamentos e perfeição integrados.
- Calendário, horários de referência dos moradores e consultas da clínica no jogo, Ilha Gengibre, recados secretos e progresso do Centro Comunitário.
- Navegação mobile, PWA com contingência de conexão e melhorias de acessibilidade.
- Exclusão de conta testada pela desenvolvedora; validação de cascata/isolamento ainda necessária.

## Publicar quando os testes forem aprovados

1. Revisar os resultados na aba Actions e concluir o roteiro manual.
2. Atualizar o status no README, revisar o aviso de privacidade e registrar a data da versão.
3. Usar GitHub → Releases → Draft a new release, tag `v1.0.0`, título `Stardew Tracker 1.0.0`. Colar as notas acima com os limites vigentes.
4. Inserir imagens de apresentação sem dados pessoais (geradas com a fazenda fictícia pelo teste de navegador, quando aprovado).
5. Opcional: divulgar o link público em comunidades que aceitem projetos de fãs, sem publicar dados pessoais nem arquivos de save.

## Texto de divulgação (rascunho)

🌻 Stardew Tracker — organize sua jornada rumo à perfeição!

Crie suas fazendas, acompanhe objetivos e coleções, consulte os guias e importe o progresso reconhecido do seu save. É um projeto de fãs independente, gratuito e não oficial. A importação de saves e as rotinas possuem limites descritos no README; sugestões e relatos de erros são bem-vindos.

Site: https://rayssa-py.github.io/stardew-valley-progress-tracker/
Código: https://github.com/Rayssa-py/stardew-valley-progress-tracker

Não inclua nome real, e-mail ou outros dados pessoais na divulgação.


## Atualização de 23/12/2026

A release permanece em rascunho: o Chromium instalou no Ubuntu 24.04, porém a execução 9 falhou no painel simulado. O mock foi corrigido, sem desativar testes. Confirmar a próxima execução, segurança real do banco e demais pendências. Guia de boas-vindas bilíngue e histórico disponíveis em `ajuda.html`.


### Verificações posteriores

CI: execuções 10 e 11 aprovadas. Auditoria SQL no projeto publicado: RLS e políticas de proprietário presentes nas quatro tabelas, cascatas configuradas; concessão DELETE legada em farm_progress revogada e resultado false confirmado. Testes reais de isolamento e conflito de gravação, canal privado de suporte e revisão final ainda pendentes. Não criar tag estável antes dessas verificações.

### Exclusão em cascata — resultado confirmado

Em 23/12/2026, a desenvolvedora confirmou a exclusão pelo aplicativo de uma conta descartável no Supabase publicado. Contagens antes/depois: auth.users 1→0, farms 1→0, farm_save_progress 1→0, farm_profiles 0→0, farm_progress 0→0. Exclusão de conta, fazenda e progresso atuais aprovada nesse cenário; tabelas legadas estavam vazias, portanto a remoção de linhas legadas não foi exercitada. Não foram registrados identificadores nem e-mails. Isolamento entre contas e conflito de gravação no banco real ainda precisam de validação específica.

### Preparação atualizada

- CI da correção de remessas aprovada (execução 51449813021); os cinco códigos apresentados pela desenvolvedora são nomes de peixes fora da meta de remessas. Falta confirmar a nova prévia publicada.
- Após a correção do aviso de conflito, houve confirmação manual de funcionamento. A exclusão foi validada no cenário de conta descartável e o acesso de outra conta foi bloqueado na interface. A auditoria de RLS não equivale a certificação de segurança.
- Login e telas de fazenda disponíveis em português e inglês; o painel continua parcialmente traduzido. Melhoria de foco por teclado e renderização de miniaturas, modelos de issues e [página de suporte](../suporte.html).
- Antes da versão estável: revisar resultado da nova CI, testar idioma e importação no site publicado, definir canal privado sem expor contato pessoal, revisar retenção e limites, acessibilidade e desempenho em dispositivo real. Não criar tag ou anunciar versão estável antes dessas verificações.


## Candidata atual — importação ampliada e revisão final

- Tela Minhas fazendas: criar manualmente ou importar save completo. A importação reconhece nome, fazenda, coisa favorita quando presente, mapa padrão, cores RGB, até seis gatos/cães e referências numéricas de aparência. O desenho original não reproduz os sprites; penteado, pele, roupa, acessórios e pelagem precisam de revisão manual. O editor da fazenda existente permite importar apenas o perfil; importação de progresso ocorre separadamente em Meu perfil. Ao criar uma nova fazenda, há opção para importar também o progresso reconhecido.
- Compatibilidade testada com XML sintético legado e moderno e detecção indicativa de multiplayer. Apenas o jogador anfitrião e campos compartilhados já reconhecidos são importados; não há suporte a seleção dos demais jogadores, mods ou importação integral.
- Tradução ampliada em Início, Perfil, Centro Comunitário, Perfeição, Relacionamentos, rotinas e controles de habilidades; inglês continua parcial nos catálogos de presentes, textos de pontos da ilha, horários e expansões.
- Horários: duas possibilidades de chuva para Sebastian, avisos de funcionamento de lojas e eventos. Fontes: [Sebastian](https://pt.stardewvalleywiki.com/Sebastian), [Marnie](https://stardewvalleywiki.com/Marnie%27s_Ranch), [Robin](https://stardewvalleywiki.com/Robin), [Willy](https://stardewvalleywiki.com/Willy).
- Canais de ajuda com seis criadores e créditos vinculados ao GitHub.

**Ainda não publicar v1.0.0:** confirmar diferentes versões/co-op e recuperação real após falha de gravação, confirmar Safari/iOS e Android, definir um canal privado de suporte do projeto (não divulgar dados pessoais), verificar política de retenção dos prestadores, revisar tradução e horários remanescentes.

A [validação automatizada corrigida](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51466086905) foi aprovada e a desenvolvedora confirmou o funcionamento da atualização de importação em seu teste manual. O lançamento estável permanece condicionado às verificações específicas acima.

## Candidata final — revisão de catálogos e situações especiais

- Inglês ampliado para os dados de todas as expansões e preferências de presentes existentes; alterações não modificam progresso salvo.
- Filtros extras de situação nas agendas, incluindo chuva verde, visitas confirmadas ao resort, eventos sazonais, mudança de residência, amizade, construção e rotinas após casamento. Os horários são consultivos; quando uma combinação não pode ser confirmada, a ficha aponta a fonte correspondente.
- Testes automatizados de dados, Chromium e teste de fumaça WebKit móvel programados na CI. A [CI da atualização anterior](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51468235076) foi aprovada.
- Nenhuma migração SQL. O roteiro de validação preserva os resultados reais já relatados pela desenvolvedora, sem presumir testes não documentados. A [nova CI](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51470628794) foi aprovada em Chromium e WebKit. Antes da tag estável, verificar os itens manuais restantes.
