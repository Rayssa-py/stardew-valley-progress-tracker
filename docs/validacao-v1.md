# Relatório e roteiro de validação — versão candidata 1.0

## Estado da revisão (21/12/2026)

| Teste | Resultado |
|---|---|
| Sintaxe dos módulos JS e service worker | Aprovado localmente (Node 24) |
| IDs HTML sem duplicatas (login, seletor, editor e dashboard) | Aprovado localmente |
| Backup, normalização de data, preservação de dados, importação seletiva | Aprovado localmente com dados sintéticos |
| Cobertura dos catálogos: 154 remessas, 72 peixes, 81 pratos, 149 artesanatos, 95 doações | Aprovado: todos os nomes locais têm correspondência; não equivale a teste de cada código em save real |
| XML sintético com IDs qualificados, quantidades positivas, museu, nozes e ordem de entregas | Aprovado: XML validado por Python e adaptado para o teste JS |
| Fichas: festival, consulta médica, Kent no ano 1 e habitantes adicionais | Aprovado por teste unitário |
| Browser com XML via DOMParser, interface 320/360/768/1280, diálogo e gravação simulada | Roteiro automatizado criado; execução local bloqueada por Chromium indisponível. Ver resultado da aba Actions |
| Login, confirmação, Google, reenvio, recuperação, exclusão de conta | Confirmado anteriormente pela desenvolvedora |
| Acesso à fazenda de outra conta pela interface | Bloqueado conforme teste da desenvolvedora; redirecionou ao login. Melhorar redirecionamento sem encerrar sessão. |
| Gravações em duas abas da mesma fazenda | Ambas as marcações de pesca persistiram após recarregar, segundo a desenvolvedora; nenhuma perda observada nesse cenário. A mensagem de conflito e o bloqueio específico de versão desatualizada não foram confirmados. |
| Supabase publicado: RLS, rejeição de gravação desatualizada e remoção em cascata | Pendente de validação direta em contas descartáveis |
| Revisão visual da interface móvel | Aprovada conforme relato da desenvolvedora; resolução e dispositivo exatos não informados. |
| Instalação PWA no celular e abertura | Aprovada conforme relato da desenvolvedora; plataforma não informada. |
| Perda e retorno da conexão na PWA | Aprovado conforme relato da desenvolvedora: sem conexão, acesso indisponível; após reconectar, acesso normal. A mensagem exata de contingência não foi confirmada. |
| Instalação PWA nas duas plataformas Android/iOS, atualização e página de contingência | Pendente de validação específica |
| Importação de um save real e persistência | Aprovado conforme relato da desenvolvedora em 21/12/2026; prévia reconheceu 11 peixes, 2 fabricações, 5 habilidades, 18 amizades e 1 remessa. Os cinco códigos de remessa foram identificados como peixes fora da meta de remessas; veja o diagnóstico abaixo. |
| Outros saves, multiplayer e cobertura individual dos códigos | Pendente |
| Exportação e restauração de backup JSON no site publicado | Aprovado conforme relato da desenvolvedora: marcações de pesca foram recuperadas e permaneceram salvas. |
| Isolamento e persistência entre fazendas da mesma conta | Aprovado conforme relato da desenvolvedora: alterações de pesca em uma fazenda não afetaram a outra e permaneceram salvas ao retornar. |
| Revisão final de privacidade/contato e publicação v1.0.0 | Pendente |

## Testes automatizados

Na raiz: `node tests/lancamento.mjs` e `node tests/importacao.mjs` (Node 24 e Python 3).
Para o browser: `pip install playwright`, `python -m playwright install chromium` e `python tests/navegador.py`.
O navegador só usa um servidor local e uma simulação do Supabase; nenhum dado privado é necessário. O arquivo de teste XML é inteiramente fictício. A execução também está configurada no GitHub Actions. As imagens produzidas pela CI usam dados fictícios e não representam a conta real da responsável.

## Testes manuais antes de lançar

Use duas contas de teste A e B e quaisquer fazendas descartáveis, nunca a conta principal. Não publique arquivos de save nem e-mails em issues.

1. A: cadastre duas fazendas. Marque itens diferentes, recarregue e alterne entre elas. Confirme que as marcações permanecem independentes.
2. A: exporte JSON da fazenda de teste. Importe um save 1.6 de teste e confira a prévia por categoria com o jogo. Aplique e recarregue; importe a mesma vez novamente e confirme que não há duplicações. Restaure o backup e compare as marcações.
3. B: abra o link de dashboard da fazenda de A sem alterar o identificador; deve ser negado/redirecionado. Confirme que as fazendas de A não aparecem na lista de B. Faça a prova inversa. No Supabase, confira que RLS está ativo nas tabelas de fazenda/progresso e que as políticas correspondem às migrações; a ausência de dados na interface, sozinha, não prova RLS.
4. A: abra a mesma fazenda em duas abas. Salve uma alteração na primeira, depois outra na segunda sem recarregar. A segunda deve indicar conflito e não sobrescrever a primeira. Exporte a alteração local, recarregue e reconcilie manualmente.
5. A: depois de exportar backups, exclua somente A. Confirme que seus registros desapareceram das tabelas de perfis/progresso no Supabase e que B permanece funcionando. Tokens já emitidos e backups operacionais exigem revisão adicional.
6. Teste login e recuperação em navegador sem sessão; confirme redirecionamento publicado; teste os principais controles de todas as abas em um celular real e no desktop, incluindo teclado, foco e leitura de rótulos.
7. Android e iOS: instalar/adicionar à tela inicial pelo navegador, abrir, atualizar, desligar a rede e confirmar página de contingência sem exibir dados privados. Reativar a rede e confirmar sincronização. Não se promete funcionamento offline completo.
8. Revise os horários sazonais e fontes de todos os catálogos; confira o aviso de privacidade, retenção e um canal privado de contato apropriado antes de divulgar. Só publique a versão estável quando os bloqueadores estiverem resolvidos.

## Limites do importador

- IDs de objeto com ou sem prefixo (O), receitas por nome interno e contagens positivas; IDs de mods e códigos desconhecidos são ignorados.
- Importa o jogador principal do XML, não escolhe farmhands. Dados de mundo são lidos somente das estruturas reconhecidas.
- Entregas padrão são importadas se as exigências originais no XML corresponderem exatamente às do catálogo, sem mudar a rota escolhida; conjuntos remisturados/Joja e dados ambíguos continuam manuais.
- Nozes: total histórico como saldo não identificado, sem inferir coordenadas ou gastar moeda. Metas de monstros, renúncias, construções fora das metas e outros dados não reconhecidos continuam manuais. Frutas-estrela e construções de perfeição são importadas quando suas flags/tipos reconhecidos estão presentes.
- O merge aumenta ou preserva marcações, não é espelho exato do jogo. Para remover dados incorretos, use controles manuais ou restaure um backup. Não compartilhe o arquivo privado.

Referências factuais: [IDs 1.6](https://stardewvalleywiki.com/Modding:Migrate_to_Stardew_Valley_1.6), [receitas](https://stardewvalleywiki.com/Modding:Recipe_data), [conjuntos](https://stardewvalleywiki.com/Modding:Bundles), [IDs PT/EN](https://psverso.com.br/guias/stardew-valley-id-dos-itens/), [IDs complementares](https://nyxoo.com/wiki/stardew/item-codes/), [Stardew Checkup](https://github.com/MouseyPounds/stardew-checkup) (referência de formato XML), [clínica](https://stardewvalleywiki.com/Clinic), [moradores](https://stardewvalleywiki.com/Villagers), [Harvey](https://stardewvalleywiki.com/Harvey), [Robin](https://stardewvalleywiki.com/Robin), [Gunther](https://stardewvalleywiki.com/Gunther), [Guilda](https://stardewvalleywiki.com/Adventurer%27s_Guild).

## Atualização de 23/12/2026

- [Execução 9](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51327512281): sintaxe/dados e instalação do Chromium aprovados; interface falhou aguardando o painel. O mock não implementava onAuthStateChange; a correção e os testes de mensagens de autenticação ainda aguardam validação em CI.
- DNS da Brevo: registros A ausentes às 08h29 UTC−3 em dois resolvedores públicos, presentes às 08h52; envio voltou a funcionar segundo a desenvolvedora. Não houve troca de provedor. Não comprova disponibilidade contínua.
- Revisar o novo guia, navegação e aviso de acesso negado no site publicado. Ainda validar RLS diretamente no Supabase, cascata, acessibilidade e desempenho, tradução completa e precisão dos dados.

### Revisão adicional

- Execução 10: etapa de sintaxe/dados aprovada, instalação e interface ainda em execução na consulta. Novos testes de diagnóstico XML e alternância de idioma adicionados.
- Auditoria SQL de leitura disponível em [auditoria-rls.sql](../supabase/auditoria-rls.sql). Migrações inspecionadas; banco publicado não verificado.
- Tradução ampliada para elementos estáticos do dashboard; catálogos e textos dinâmicos ainda em português. Cache de miniaturas otimizado por reutilização de raster; não há benchmark confirmado. Privacidade revisada, canal privado e retenção pendentes.

### Resultados posteriores às revisões

As execuções [10](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51328520242) e [11](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51329181207) terminaram com sucesso. A execução 11 confirmou sintaxe, dados, mensagens de autenticação, importação e persistência simulada, 12 abas sem rolagem horizontal nas larguras 320, 360, 768 e 1280 px, rotinas, diálogo por teclado e ausência de erros JavaScript durante o teste. A troca de idioma também foi exercitada pelo teste. Esses resultados não substituem testes com o Supabase real nem uma auditoria integral de acessibilidade.

Em 23/12/2026, a desenvolvedora executou a consulta no Supabase publicado e forneceu os resultados: as quatro tabelas existem, RLS está ativo, anon não possui as permissões CRUD consultadas, authenticated possui SELECT/INSERT/UPDATE e cada tabela apresenta as três políticas de proprietário (auth.uid() = user_id). As quatro chaves estrangeiras esperadas usam ON DELETE CASCADE. A tabela legada farm_progress possui concessão efetiva de DELETE para authenticated, embora não exista política DELETE que autorize linhas. A desenvolvedora executou REVOKE DELETE e confirmou authenticated_delete = false em 23/12/2026; os testes funcionais de isolamento e conflito de gravação continuam pendentes; a cascata de registros atuais foi confirmada conforme resultado abaixo.

### Validação adicional

Execução [12](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51329892023) aprovada. Revogação DELETE legada confirmada (false) e registrada em migração idempotente. Nomes de 72 itens de pesca, 81 pratos e 149 receitas de fabricação ganharam aliases em inglês sem alterar chaves salvas; busca aceita nomes ingleses nessas listas. Fontes: [Fish](https://stardewvalleywiki.com/Fish), [Cooking](https://stardewvalleywiki.com/Cooking) e chaves internas existentes. Tradução integral das descrições e demais catálogos ainda pendente. Novos testes simulam conflito entre abas, acesso negado e contingência offline; aprovação da nova CI ainda precisa ser confirmada. Teste de cascata com conta descartável concluído; verificação real do conflito continua necessária.

### Exclusão em cascata — resultado confirmado

Em 23/12/2026, a desenvolvedora confirmou a exclusão pelo aplicativo de uma conta descartável no Supabase publicado. Contagens antes/depois: auth.users 1→0, farms 1→0, farm_save_progress 1→0, farm_profiles 0→0, farm_progress 0→0. Exclusão de conta, fazenda e progresso atuais aprovada nesse cenário; tabelas legadas estavam vazias, portanto a remoção de linhas legadas não foi exercitada. Não foram registrados identificadores nem e-mails. Isolamento entre contas e conflito de gravação no banco real ainda precisam de validação específica.

### Ajuste da validação automatizada

A [execução 14](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51330598170) aprovou dados, importação, responsividade e diálogos, mas falhou ao abrir uma segunda aba: Playwright exige browser.new_context() para múltiplas páginas. O teste passou a criar um contexto explícito, mantendo as verificações de conflito, acesso negado e contingência offline. Nova execução ainda precisa ser confirmada.

### Conflito de salvamento — 23/12/2026

A [execução 15](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51332487478) foi aprovada, incluindo rejeição de versão desatualizada entre abas, redirecionamento de acesso negado e contingência offline, todos com ambiente simulado. No teste manual a desenvolvedora não observou a mensagem de conflito; ainda não se sabe se houve sobrescrita, sincronização prévia ou apenas aviso fora da área visível. Foi acrescentado um aviso fixo com exportação local e bloqueio de novas tentativas de salvamento após conflito, sem restaurar automaticamente dados. Novo teste de visibilidade e download acrescentado. A nova CI e o teste real permanecem pendentes.

### Diagnóstico da importação de remessas — 23/12/2026

A prévia de um save real mostrou os IDs 147 (Arenque), 702 (Esquálio), 131 (Sardinha), 142 (Carpa) e 700 (Peixe-gato-cabeçudo). Todos estão no catálogo de pesca, mas não na coleção obrigatória de remessas. A prévia agora separa e identifica os registros de venda de itens da coleção de pesca fora da meta de remessas e mantém outros códigos não reconhecidos em diagnóstico separado. A importação continua lendo capturas de `fishCaught`, não presume captura por venda nem acrescenta peixes ao total de remessas. Testes sintéticos exercitam os cinco IDs, prefixos de objeto e um ID não reconhecido. Outros saves, mods e multiplayer ainda não foram validados. Aguardam-se a CI desta versão e a nova prévia com o save real. Referências: [Collections](https://stardewvalleywiki.com/Collections), [Achievements](https://stardewvalleywiki.com/Achievements), [Object Information](https://stardewmodding.wiki.gg/wiki/Object_Information).

### Localização, acessibilidade, desempenho e suporte — preparação 1.0

- Login, cadastro, recuperação, reenvio, seleção de fazendas e editor de avatar: seletor Português/English com preferência compartilhada e textos de interface traduzidos, incluindo mensagens públicas de autenticação. Campos preenchidos, nomes da conta/fazenda e IDs internos não são traduzidos. O painel recebeu traduções de estados de salvamento, avisos de conflito e rótulos de guias. Todos os 551 nomes dos cinco catálogos (154 remessas, 72 pescas, 81 pratos, 149 fabricações, 95 doações ao museu) têm aliases em inglês e busca bilíngue; os IDs e nomes salvos são preservados. Fontes dos nomes: [Collections EN](https://stardewvalleywiki.com/Collections) e [Coleções PT](https://pt.stardewvalleywiki.com/Cole%C3%A7%C3%B5es). O conteúdo detalhado de muitos catálogos ainda está em português, portanto o inglês continua parcial.
- Botões de alternância de login/senha comunicam o estado via aria-pressed; no menu móvel, Escape devolve o foco ao controle e a navegação leva o foco ao conteúdo. Testes de navegador simulam esses fluxos. Não constitui auditoria completa de acessibilidade.
- As miniaturas desenham sequências de pixels de mesma cor em uma única chamada de Canvas, preservando o raster; a edição do nome da fazenda/jogador não redesenha o avatar. Testes reconstroem amostras pixel a pixel e verificam a redução de chamadas. O tempo de carregamento real em dispositivos ainda não foi medido.
- [Suporte e sugestões](../suporte.html): modelos de issues públicas em português/inglês com orientação para relatar problemas sem dados privados. Canal privado de atendimento, retenção externa, compatibilidade com outros saves, tradução completa e validação final são pendências; não divulgar contatos pessoais. Nenhuma migração SQL necessária.
- CI da correção anterior: [execução de importação](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51449813021) concluída com sucesso. No teste manual, a desenvolvedora confirmou o funcionamento do aviso de conflito após a atualização. Teste da prévia corrigida com o save real ainda não confirmado. A release estável permanece em preparação.

Ajuste de contraste dos formulários: texto auxiliar, placeholders, links em hover e botão principal receberam cores com contraste de pelo menos 4,5:1 nos pares de fundo selecionados; foco por teclado fica mais visível. Teste automatizado calcula os pares estáticos. A verificação não cobre todos os estados, imagens de fundo, leitores de tela ou combinações de cores do site.

A [validação da atualização de idiomas e acessibilidade](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51454182955) foi aprovada, incluindo as telas de entrada e fazendas, tradução de mensagens, importação, 12 abas responsivas, navegação móvel por teclado e testes de conflito com Supabase simulado. A revisão adicional de contraste possui teste local aprovado; aguarda a validação da nova CI.

### Tradução das fichas e catálogos — correção de interface

A desenvolvedora identificou que a ficha **Monster Musk / Almíscar de Monstro** ainda apresentava categoria, desbloqueio, materiais e origens em português no modo inglês. Foi separado um módulo de tradução de textos factuais já presentes nos guias (`js/guias-en.js`), com 456 frases e 20 aliases adicionais de ingredientes/materiais. As fichas, cartões, categorias, estações, clima, desbloqueios e origens de fabricação (149), pesca (77, incluindo cinco variantes extras do Qi), culinária (81) e museu (95) agora têm textos em inglês e português. Não altera quantidades, requisitos, chaves de catálogo nem estado do save. A busca reconhece termos ingleses dos materiais, origens e desbloqueios; os textos principais de introdução e mensagens de estado também foram ampliados. Testes de dados verificam a cobertura das traduções e testes de navegador reproduzem a ficha relatada, verificam outros três catálogos e a volta ao português. A tradução integral das outras áreas, como horários dos moradores, recados, Centro Comunitário e Ilha, continua parcial. A última CI anterior (contraste dos formulários) [foi aprovada](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51454421304). Nenhuma migração SQL necessária. A nova CI e a confirmação visual no site publicado ainda precisam ser verificadas.


### Roteiro final atualizado — nova importação de fazenda

1. Em Minhas fazendas, selecione Importar fazenda do jogo com um save de teste. Revise nome, mapa, cores, referências de estilo e escolha o animal exibido no avatar. Confirme que não cria nenhuma fazenda antes de salvar.
2. Salve com o progresso marcado. Confira perfil, animal principal, lista de animais, habilidades, amizades e coleções após atualização. Para preservar a fazenda original, crie uma nova; o arquivo de jogo nunca é alterado. Se falhar após criar o perfil, tente novamente (a tentativa conserva o ID) ou importe progresso no perfil da fazenda criada.
3. Abra Editar fazenda e avatar em uma fazenda descartável, importe o perfil e confirme que as marcações de progresso existentes não mudam. Teste o botão Descartar antes de salvar.
4. Confira uma versão anterior do PC, um save 1.6 e um co-op como anfitrião. Não é esperado importar farmhands, tartarugas, animais de produção, mods, roupas sem correspondência ou nozes individuais. Não envie saves ou informações privadas.
5. Teste em Safari/iOS e Chrome/Android: instalação na tela inicial, importação, atualização e retorno da rede. O fluxo exige conexão para gravar. Verifique leitor de tela, teclado e zoom; o teste Chromium automatizado é apenas uma amostra.
6. Revise o novo painel em inglês e as exceções de horários; registre lacunas antes da versão estável.
7. Verifique acesso entre contas de teste, exclusão de uma conta sem afetar outra, RLS e retenção. Defina contato privado dedicado ao projeto com configuração validada, sem compartilhar dados pessoais de usuários em issues.

Testes de dados locais: cobertura de perfil, RGB e PackedValue, códigos de aparência, pelagem 4, nomes de pets legados/modernos, filtragem de tartarugas, host, regressão de importação e alternativas de chuva. A CI testa criação em navegador com Supabase simulado, incluindo uma tentativa após falha na gravação do progresso. Testes reais em dispositivos e no Supabase publicado ainda necessários; não equivale a auditoria completa.

### Resultado da nova importação

A [execução corrigida](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51466086905) foi aprovada, incluindo criação, prévia de perfil e pets, descarte, repetição simulada após falha, 13 abas responsivas, acesso negado e contingência. A desenvolvedora relatou que a atualização funcionou em seu teste manual no site. A versão do save, plataforma e os casos específicos de co-op ou falha real de gravação não foram informados; não se presume aprovação desses cenários. O teste principal não precisa ser repetido salvo regressão.

### Regressão: guias bilíngues e horários condicionais

- [ ] Alternar inglês/português na Ilha, encontrar uma noz pela busca em ambos os idiomas e conferir que a marcação não mudou.
- [ ] Abrir Recados secretos e Fragmentos do diário; conferir título, pista e busca bilíngue.
- [ ] Em Relacionamentos, consultar Clint em uma sexta-feira sem chuva e comparar Centro restaurado / não restaurado; conferir Pam com e sem ônibus e Pierre numa quarta-feira.
- [ ] Confirmar que os filtros não alteram dados da fazenda; verificar que consultas e festivais continuam exibindo seus avisos.
- [ ] Conferir a CI no GitHub; o teste de navegador usa dados simulados e não substitui a confirmação no site publicado.

Os testes de dados locais incluem os 67 grupos de nozes (130 nozes), os 38 recados/fragmentos e as variantes de horários acima. Ainda não é uma agenda completa; expansões, presentes e alguns controles seguem com tradução parcial.

### Validação da candidata final — 23/12/2026

| Verificação | Estado |
| --- | --- |
| Cadastro/login, Google, recuperação, exclusão de conta descartável | Confirmado pela desenvolvedora nas etapas anteriores |
| Sincronização, aviso de conflito, bloqueio de acesso e responsividade móvel | Relatados como funcionais; casos específicos em ambiente real não documentados permanecem abertos |
| Importação ampliada de save/perfil/pets | Fluxo principal confirmado no site; versão/plataforma não informadas |
| Traduções das expansões e presentes | Teste de cobertura local aprovado; teste visual automatizado incluído |
| Filtros de situação dos moradores | Teste local aprovado; recorrência sazonal e exceções consultivas, não agenda exaustiva |
| GitHub Actions da revisão anterior | [Aprovado](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51468235076) |
| CI desta revisão, incluindo teste WebKit em viewport móvel | [Aprovada nos dois jobs](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51470628794) |
| Safari/iOS e Chrome/Android reais, importação de save co-op/variações de versões | A confirmar apenas os cenários ainda não realizados |
| Canal privado de suporte, revisão de retenção e acessibilidade real | A confirmar, sem divulgar dados pessoais |

Teste manual focado: em inglês, abra Meu perfil → Livros de poder e procure Animal Catalogue; em Relacionamentos, abra os presentes de Abigail e procure Amethyst; confira Harvey no verão com chuva verde no primeiro ano, Robin com obra confirmada, Leo após mudança, Leah no dia 15 do inverno. Compare com português e confirme que não houve alteração das marcações. Não é necessário repetir o teste real de exclusão já aprovado, salvo regressão nessa funcionalidade.

O teste WebKit em Linux aproxima a engine usada pelo Safari, mas não substitui instalação de PWA, importação e rede em dispositivo iOS. Não apresentar uma garantia de segurança nem declarar v1.0.0 oficial até a decisão de lançamento informada pelos resultados.

Na [primeira CI desta revisão](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51470220477), os testes de dados e WebKit móvel passaram. O teste Chromium chegou à ficha de presentes em inglês, mas Escape no campo de pesquisa não fechou o diálogo; o teste seguinte ficou bloqueado pelo diálogo ainda aberto. A sequência foi corrigida para usar o botão de fechar e verificar que o diálogo realmente desapareceu. Mantivemos a verificação de Escape em outros diálogos e as demais asserções.

A [segunda execução](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51470628794) terminou com sucesso nos dois jobs: testes (sintaxe, dados, Chromium) e webkit-mobile. Os resultados são do código validado; estes ajustes de documentação apenas registram a evidência.
