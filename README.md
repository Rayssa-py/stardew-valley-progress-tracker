<div align="center">

# 🌻 Stardew Tracker

**Sua jornada rumo à perfeição!**

![Status](https://img.shields.io/badge/Status-Em%20desenvolvimento-yellow)
![HTML](https://img.shields.io/badge/HTML5-E34F26)
![CSS](https://img.shields.io/badge/CSS3-1572B6)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E)

</div>

## 🌱 Sobre o projeto

Stardew Tracker é uma aplicação web não oficial
desenvolvida para auxiliar jogadores de Stardew Valley
a acompanhar seu progresso dentro do jogo.

Desenvolvido por [Rayssa-py](https://github.com/Rayssa-py).

O principal objetivo é oferecer uma ferramenta
interativa para alcançar os 100% de perfeição.

## 🎯 Funcionalidades

### Autenticação

- [x] Cadastro e confirmação de e-mail
- [x] Login com e-mail e senha
- [x] Login com Google
- [x] Recuperação de senha
- [x] Reenvio de confirmação de cadastro
- [x] Contador de espera para reenvio
- [x] Gerenciamento de sessão e encerramento de sessão (implementados)
- [x] Modelos personalizados ([templates](templates/emails/))
- [ ] Testes finais de regressão e validação em outros dispositivos

Cadastro, confirmação, login por e-mail e Google, recuperação e reenvio foram testados pela desenvolvedora. O reenvio e a recuperação de senha foram confirmados novamente no site publicado pela desenvolvedora. O contador e os demais testes de regressão ainda devem ser verificados. Consulte o [roteiro de testes](docs/testes-autenticacao.md).

### Acompanhamento de progresso

- [x] Progresso geral de perfeição (11 categorias, listas individuais e cálculo estimado)
- [x] Criação da primeira fazenda e personalização do avatar (migração Supabase necessária)
- [x] Criação de fazenda a partir do save completo, importação opcional do progresso e prévia do perfil
- [x] Importação de cores reconhecidas, dados de mapa, nomes e até seis gatos/cães; escolha do pet no avatar
- [x] Mais opções originais de cabelo, roupas, acessórios, pelagens e cores personalizadas
- [x] Cadastro de múltiplas fazendas por conta e seleção após login (migração necessária)
- [x] Guia de pesca: 72 entradas de coleção e 5 variantes extras do Qi; locais, horários, estações, clima e método
- [x] Livro de 81 receitas culinárias: ingredientes, fontes, desbloqueio e atributos do jogo
- [x] Guia de fabricação: 149 receitas, materiais, localização e desbloqueio (sem o anel de casamento)
- [x] Calendário de 4 estações, aniversários, festivais, cultivos, coleta e fichas de pesca
- [x] Museu: 42 artefatos e 53 minerais com fontes e progresso de doação
- [x] Amizades (34 personagens, corações e integração com a perfeição)
- [x] Fichas de presentes (ama, gosta, neutro, não gosta, odeia), regras de grupo, exceções e busca
- [x] Ilha Gengibre: 130 nozes douradas em 67 fontes, oito regiões, legenda, filtros e checklist
- [x] Aba própria de recados secretos (27), fragmentos do diário (11) na Ilha Gengibre e pistas opcionais
- [x] Isenções de perfeição, contribuição separada e custo em moeda do jogo
- [x] 12 metas de monstros por categoria
- [x] Centro Comunitário (30 conjuntos padrão e entregas individuais)
- [x] Painel principal com Início, Perfil, Centro Comunitário, Perfeição, Relacionamentos, Ilha Gengibre, Pesca, Receitas, Fabricação, Calendário, Museu, Recados Secretos e Canais
- [x] Recomendações de seis canais do YouTube em português e inglês, com temas e links externos
- [x] Salvamento independente por fazenda no Supabase (migração necessária)
- [x] 154 itens de remessa, 4 obeliscos, relógio de ouro e 7 frutas-estrela
- [x] Catálogos com busca, filtros e miniaturas originais em pixel art; ícones genéricos de perfil e links para retratos na Wiki
- [x] Conjuntos remisturados, conjunto perdido e rota Joja
- [x] Cinco habilidades no perfil, integradas ao nível do fazendeiro
- [x] Cinco maestrias e recompensas, 19 livros de poder e 12 itens especiais
- [x] Construções da fazenda, melhorias da casa e reformas
- [x] Dez missões repetíveis da Sala de Nozes do Qi
- [x] 49 conquistas oficiais, incluindo conquistas específicas de plataforma
- [x] Horários e locais típicos de 34 moradores, estações e variações comuns
- [ ] Outros habitantes e rotinas especiais detalhadas
- [x] Testar persistência e isolamento de progresso entre duas fazendas da mesma conta no site publicado (confirmado pela desenvolvedora).

## 🗺️ Roadmap

**Prioridade para concluir o rastreador de perfeição:**
- [x] Múltiplas fazendas por conta, seleção da fazenda ativa e migração segura do progresso existente (pendente de validação no banco publicado).
- [x] Nozes douradas com locais e quantidades e mapa esquemático.
- [x] Cinco habilidades separadas no perfil.
- [x] Renúncias (isenções) de perfeição e cálculo separado das metas reais.
- [x] Fichas de pesca e culinária; links internos dos itens do Centro Comunitário e da Perfeição.
- [x] Detalhes individuais de fabricação e seus requisitos de desbloqueio.
- [x] Conjunto perdido, conjuntos remisturados e opções de rota do Centro Comunitário.
- [x] Aniversários e rotinas típicas dos 34 moradores.
- [ ] Demais habitantes e rotinas completas por dia, clima, eventos e desbloqueios; preservar o cálculo das 34 amizades exigidas.
- [ ] Testes de regresso, RLS entre contas, dispositivos móveis, acessibilidade e conflitos de gravação.

**Expansões após o rastreador principal:**
- [x] Museu (artefatos e minerais), calendário sazonal e festivais.
- [x] 27 recados secretos do Vale e 11 fragmentos do diário da Ilha, com checklist e pistas.
- [x] Maestrias, livros e itens especiais; construções e melhorias da casa.
- [x] Pedidos do Sr. Qi e conquistas oficiais.
- [x] Importação ampliada de saves XML e restauração de backup JSON, com prévia e confirmação. Catálogos de IDs do jogo ampliados; primeiro save real importado com sucesso conforme teste da desenvolvedora.
- [x] Exportação/backup JSON do progresso da fazenda ativa; exclusão de conta publicada e testada pela desenvolvedora.
- [x] Página de privacidade/créditos e roteiro de validação; revisão para lançamento público pendente.

## 💻 Tecnologias

- HTML5
- CSS3
- JavaScript
- Supabase
- PostgreSQL

## 🌐 Site publicado

[Stardew Tracker — GitHub Pages](https://rayssa-py.github.io/stardew-valley-progress-tracker/)

A tela inicial após login lista todas as fazendas da conta. Cada save possui avatar, animal e progresso próprios.

## 🚀 Como executar

Execute o seguinte comando na raiz do projeto:

    python3 -m http.server 5500

Acesse http://localhost:5500/.

Configure a URL e a chave pública (publishable) do Supabase em `js/supabase.js`.
Nunca utilize chaves secretas, senha do banco ou credenciais SMTP no frontend.

### Serviços externos

- Supabase Auth: cadastro, login, sessões e recuperação.
- Google OAuth: login social.
- Brevo SMTP: envio de e-mails transacionais.
- GitHub Pages: hospedagem do frontend.

As URLs de retorno precisam estar autorizadas no Supabase. Mantenha os endereços de `index.html` e `index.html?recuperacao=true` de cada ambiente na lista de redirecionamento.

Os modelos de e-mail são mantidos no repositório como referência; a aplicação no Supabase é feita separadamente. O contador de 60 segundos é um intervalo mínimo da interface, persistido na mesma aba por sessionStorage. Não substitui os limites do servidor.

### Configurar a primeira fazenda (instalação inicial)

1. Abra o SQL Editor do Supabase e execute a [migração da primeira fazenda](supabase/migrations/20261221_primeira_fazenda.sql).
2. Execute também a migração de progresso e a migração de múltiplas fazendas descritas abaixo. Entre no site e escolha criar uma fazenda.
3. Salve o avatar e os dados; o painel oferece uma opção para editá-los posteriormente.

A tabela `farm_profiles` usa o ID de autenticação como chave primária e tem políticas RLS de leitura, inclusão e edição limitadas ao dono. O frontend não é a barreira de autorização do banco. Esta tabela é legada: a atualização de múltiplas fazendas migra os dados para `farms` sem apagá-los.

O editor utiliza o desenho original da primeira versão em Canvas, restaurado por preferência visual. A galeria permite visualizar e selecionar cada penteado, roupa, parte de baixo e acessório. As opções persistidas continuam compatíveis. O gato ou cachorro escolhido aparece ao lado do personagem na criação e no dashboard e pode ter uma de quatro cores de pelagem; quem não quiser animal pode continuar sem ele. O catálogo inclui: 24 tons de pele, 14 penteados, 14 modelos de roupa com 8 cores (112 combinações), quatro modelos de parte de baixo, 13 acessórios além da opção sem acessório e cores personalizáveis de cabelo, olhos, calça e acessórios. A aparência não reproduz os sprites do jogo e não há correspondência individual com seu catálogo. Referência conceitual: [The Player — Stardew Valley Wiki](https://stardewvalleywiki.com/The_Player).

Confira a [prévia de personagens com animais](docs/animais-preview.png) e o [roteiro de testes da criação de fazenda](docs/testes-fazenda.md). A prévia da alternativa visual anterior permanece no histórico do projeto; nenhum sprite externo foi incorporado.

### Configurar o acompanhamento de progresso

1. Após configurar a primeira fazenda, abra o SQL Editor do Supabase e execute a [migração de progresso](supabase/migrations/20261221_progresso_fazenda.sql).
2. Execute a migração de múltiplas fazendas descrita abaixo. Entre no painel e marque um item do Centro Comunitário, altere os corações ou marque um item do catálogo de perfeição.
3. Aguarde a confirmação de salvamento e recarregue a página para conferir a persistência.
4. Teste uma segunda conta para confirmar que ela não vê os dados da primeira.

A tabela legada `farm_progress` guardava o estado JSON por usuário e usa RLS com políticas de leitura, inclusão e edição restritas ao proprietário. Sem a migração, os controles de progresso ficam bloqueados. O salvamento é automático, com indicação de estado e opção de repetir após falha. Nesta versão, edições concorrentes da mesma conta em múltiplas abas podem sobrescrever dados; use uma aba por vez.

**Escopo dos dados (Stardew Valley 1.6):** 30 conjuntos padrão do Centro Comunitário, com quantidades e escolhas opcionais; 34 amizades que contam para a perfeição; 11 critérios de perfeição, ponderados conforme o jogo. O cálculo é uma estimativa com opção de somar isenções de perfeição registradas separadamente; os catálogos de remessa, pesca, culinária e fabricação possuem itens individuais, assim como obeliscos, relógio, monstros e frutas-estrela. O nível do fazendeiro é derivado das cinco habilidades, com preservação do contador manual legado até a primeira edição; as nozes douradas possuem checklist detalhado. As amizades são calculadas pelos corações (8 para candidatos a casamento, 10 para os demais). Os conjuntos remisturados, conjunto perdido e rota Joja são acompanhados separadamente. Personagens sem amizade contabilizada e outros itens fora das metas ainda não estão incluídos.

Referências: [Conjuntos](https://stardewvalleywiki.com/Bundles), [Perfeição](https://stardewvalleywiki.com/Perfection), [Habitantes](https://stardewvalleywiki.com/Villagers). Fonte dos nomes de itens: [Coleções (PT-BR)](https://pt.stardewvalleywiki.com/Cole%C3%A7%C3%B5es), [Artesanato (PT-BR)](https://pt.stardewvalleywiki.com/Artesanato), [Guilda](https://stardewvalleywiki.com/Adventurer%27s_Guild) e [Frutas-estrela](https://stardewvalleywiki.com/Stardrop). Os nomes são informações factuais; a ordem é alfabética. Miniaturas redesenhadas localmente em Canvas com resolução de 32 × 32, contornos raster, sombras, luz e paletas distintas. O classificador utiliza o nome e a categoria de cada objeto para selecionar formas e detalhes; objetos da mesma espécie/categoria ainda podem compartilhar um modelo. Ícones de perfil originais de 64 × 64 têm configurações individuais de molduras, penteados, silhuetas, roupas e pictogramas, sem buscar semelhança com os retratos oficiais. Krobus e o Anão usam emblemas abstratos de lua e gema, em vez de rostos humanos. As ilustrações são links para as fichas originais na Wiki. O desenho dos objetos de 32 × 32 permanece inalterado. Os retratos oficiais permanecem acessíveis nos links da Wiki. Nenhum sprite externo é incorporado. O módulo armazena uma memória de resultados raster durante a sessão, sem chamadas de rede para imagens. A atualização das ilustrações foi visual; a atualização de múltiplas fazendas requer a nova migração.

As fichas dos 34 personagens usam as preferências e exceções factuais das respectivas páginas em português da Wiki. Os seis presentes universalmente amados são exibidos entre os favoritos, respeitando Haley (fragmento prismático) e Penny (pé de coelho). Os demais presentes universais são apresentados separadamente como referência; os itens e regras individuais prevalecem. As categorias amplas não são expandidas em todos os objetos possíveis. Fonte geral: [Amizade](https://pt.stardewvalleywiki.com/Amizade). Os pontos exibidos não incluem multiplicadores. As fichas de presentes não requerem migração própria.

Os itens são gravados no JSON de progresso de cada save em `farm_save_progress`, após a migração descrita abaixo. Totais manuais antigos são preservados como saldo não identificado. Cada item marcado baixa esse saldo antes de aumentar o total; o jogador também pode remover o saldo que restar, sem excluir itens já marcados. A versão antiga do painel não deve ser usada simultaneamente com a nova.

## ⚠️ Aviso

Este é um projeto de fãs não oficial, sem afiliação
com ConcernedApe.

Stardew Valley e seus elementos originais pertencem
aos respectivos titulares de direitos autorais.

## 🌴 Atualização: múltiplas fazendas e Ilha Gengibre

1. Em um projeto existente, execute no SQL Editor do Supabase a [migração de múltiplas fazendas](supabase/migrations/20261221_multiplas_fazendas.sql), depois das migrações de perfil e progresso anteriores. Ela cria `farms` e `farm_save_progress`, com RLS e chave estrangeira composta para impedir acesso ao save de outro dono.
2. A primeira fazenda e seu progresso são copiados automaticamente das tabelas antigas, sem apagar os dados originais. Reexecutar a migração não sobrescreve registros já migrados. Feche abas antigas do site para evitar que salvem nas tabelas legadas.
3. Entre no site: a seleção lista as fazendas existentes e permite criar outra. Uma nova fazenda abre o painel com progresso zerado. Use **Trocar fazenda** para voltar à seleção.
4. Na aba Ilha Gengibre, selecione uma região, clique em um marcador e marque a quantidade obtida. O total alimenta diretamente a perfeição, sem duplicar o saldo antigo. As 67 fontes somam 130 nozes; fontes repetíveis permitem marcar cada unidade. O esquema é original, não reproduz o mapa oficial e não está em escala; fotos dos locais podem ser consultadas na [Wiki de Nozes Douradas](https://stardewvalleywiki.com/Golden_Walnut).

**Validação no ambiente publicado:** a desenvolvedora confirmou o isolamento e persistência de marcações de pesca entre duas fazendas da mesma conta. Falta testar outras coleções e duas contas diferentes para confirmar as políticas RLS. Nenhuma migração é executada automaticamente pelo GitHub Pages.


## 🎣 Guia de pesca e 🍲 livro de receitas

- Pesca: catálogo das 72 entradas da coleção da perfeição, mais cinco variantes lendárias da Família Estendida do Qi (somente consulta). Filtros de estação, hora, clima, método, pesquisa por nome/local e progresso. Horários que cruzam a madrugada são considerados. Condições especiais (Ilha Gengibre, Mercado Noturno, totens de chuva, covos) aparecem na ficha; as estações padrão são as do vale, e a disponibilidade anual na ilha é sinalizada quando aplicável. A busca por estação pode incluir alternativas da ilha.
- Receitas: 81 pratos, quantidades dos ingredientes, locais e métodos de obtenção, modo de aprendizagem (TV, amizade, habilidade ou compra), valor base de venda, energia/saúde e bônus **dentro do jogo**. Ingredientes pescáveis e pratos usados como componentes abrem fichas no mesmo diálogo. As localizações de ingredientes destacam fontes comuns e não todas as alternativas possíveis.
- Os botões Ver ficha do Aquário e dos pratos relevantes do Centro Comunitário abrem um diálogo sem modificar entregas. As metas de pesca e culinária da Perfeição abrem os guias correspondentes. Marcar como capturado/preparado escreve na mesma coleção JSON da fazenda ativa; o saldo antigo é preservado e convertido conforme as marcações, sem duplicar.
- Miniaturas originais em Canvas, reutilizadas do catálogo. Fonte dos fatos: [Peixes (PT)](https://pt.stardewvalleywiki.com/Peixes), [Fish (EN)](https://stardewvalleywiki.com/Fish), [Culinária (PT)](https://pt.stardewvalleywiki.com/Culin%C3%A1ria) e [Cooking (EN)](https://stardewvalleywiki.com/Cooking). Há links de referência adicionais por item. Não incorpora sprites oficiais.
- Não exige outra migração do Supabase após a migração de múltiplas fazendas. Foram verificados os vínculos com os catálogos, as 81 receitas e fontes de seus ingredientes, as fichas do Aquário, os horários que cruzam a madrugada, a atualização das coleções e a sintaxe de JavaScript. Resta testar a experiência visual e persistência no site publicado.


## 🔨 Fabricação, 📅 calendário e 🏛️ museu

- **Fabricação:** fichas dos 149 itens que contam para a perfeição, quantidades por receita, materiais e fontes comuns, desbloqueios e filtros por categoria, tipo de aprendizado e status. A profissão Armadilheiro possui alternativa de receita do covo. Os botões abrem fichas de materiais pescáveis, minerais e itens fabricados. O registro usa o mesmo catálogo de fabricação da Perfeição, incluindo saldos manuais antigos. Os materiais e receitas são somente itens virtuais do jogo.
- **Calendário:** 28 dias por estação, 34 aniversários, 12 festivais (incluindo os novos da 1.6), períodos de coleta e acontecimentos fixos selecionados, cultivos sazonais e peixes do vale com fichas. Aniversários abrem a ficha de presentes do personagem. Eventos variáveis (vendedor de livros, chuva verde, etc.) e horários completos de todos os NPCs não são simulados; datas e disponibilidade podem depender do ano e dos desbloqueios do save. O calendário é um guia, não altera o dia dentro do jogo.
- **Museu:** 95 itens, sendo 42 artefatos e 53 minerais (quatro minerais de coleta, oito gemas e 41 minerais de geodos). Busca por nome/local e filtro por categoria e status de doação. As fontes destacam locais principais, não probabilidades nem todas as alternativas. Marcos de 60 e 95 doações; a fruta-estrela é marcada separadamente na Perfeição depois de resgatada. O museu não representa uma categoria adicional da perfeição.
- **Persistência:** as doações ficam no campo JSON `museum` de `farm_save_progress.state`; registros anteriores inicializam a lista vazia. Não é necessário novo SQL após a migração de múltiplas fazendas. Feche abas antigas antes de usar a versão nova, já que versões anteriores não reconhecem o campo do museu. As miniaturas são ilustrações originais genéricas, não sprites oficiais.
- **Fontes:** [Artesanato](https://pt.stardewvalleywiki.com/Artesanato), [Artefatos](https://pt.stardewvalleywiki.com/Artefatos), [Minerais](https://pt.stardewvalleywiki.com/Minerais), [Museu](https://pt.stardewvalleywiki.com/Museu), [Calendário](https://stardewvalleywiki.com/Calendar), [Festivais](https://stardewvalleywiki.com/Festivals) e [Cultivos](https://pt.stardewvalleywiki.com/Cultivo). Dados factuais do jogo, sem descrições ou gráficos copiados.

**Testes pendentes no site publicado:** verificar navegação por teclado e celular, abrir fichas de materiais a partir da fabricação e presentes a partir do aniversário, marcar uma doação e uma receita, recarregar e alternar fazendas, confirmar isolamento de dados e total da perfeição.

## 🌱 Habilidades, Centro Comunitário avançado e horários de moradores

- **Perfil:** o cartão de avatar e dados da fazenda permanece intacto. Embaixo, informe níveis de Cultivo, Pesca, Coleta, Mineração e Combate (0–10). O nível agregado do fazendeiro é a parte inteira da soma dividida por dois (0–25); ele alimenta a categoria de 5% da Perfeição. Se havia um contador manual, ele é mantido até salvar os níveis individuais.
- **Centro Comunitário:** selecione Padrão, Remisturado ou Joja. O modo remisturado permite configurar os conjuntos sorteados e os itens específicos conforme aparecem no save; cada sala informa o desbloqueio. As opções inicialmente selecionadas são sugestões, não uma leitura automática do jogo. Os 30 conjuntos padrão mantêm as entregas existentes; os remisturados possuem entregas independentes. A rota Joja acompanha cinco projetos. O cinema/conjunto perdido é opcional e separado do total principal. Os nomes localizados podem variar em relação à tradução do jogo.
- **Relacionamentos:** botão Horários e locais em cada um dos 34 cartões, com residência, uma rotina típica, variações sazonais disponíveis e notas sobre dias específicos, clima e desbloqueios. A ficha liga à rotina completa na Wiki. Não é um simulador de localização exata; tabelas completas de exceções e horários especiais ainda estão pendentes.
- **Dados:** campos JSON `skills` e `center` dentro de `farm_save_progress.state`; nenhuma migração SQL adicional. Feche abas de versões antigas para evitar a sobrescrita desses campos.
- **Referências:** [Habilidades](https://stardewvalleywiki.com/Skills), [Conjuntos](https://stardewvalleywiki.com/Bundles), [Conjuntos remisturados](https://stardewvalleywiki.com/Remixed_Bundles), [Joja](https://stardewvalleywiki.com/JojaMart), [Cinema](https://stardewvalleywiki.com/Movie_Theater) e [Moradores](https://stardewvalleywiki.com/Villagers).
- **Validação no site:** salvar cinco níveis e conferir o total na Perfeição; alternar as três rotas e retornar ao padrão sem perder entregas; ajustar um conjunto sorteado; marcar cinco itens do conjunto perdido; abrir fichas de moradores em outras estações; recarregar e alternar fazendas para conferir persistência independente.

## 📜 Recados, diário e isenções de perfeição (1.6)

- A aba **Recados secretos** reúne os 27 recados encontrados no Vale, com atalho e contador no Início. Na aba **Ilha Gengibre** ficam os 11 fragmentos do diário encontrados na Ilha. A separação é apenas de interface e mantém todas as marcações existentes. Cada coleção tem busca, filtros, contador de leitura e pistas reveláveis. Recados com objetivo próprio têm marcação de resolução independente. Os fragmentos com tesouros ou enigma das nozes têm atalhos para a fonte correspondente no mapa; ler a pista não marca automaticamente nenhuma noz. As descrições são resumos originais, e os textos, imagens e percursos oficiais ficam na Wiki.
- Na aba **Perfeição**, informe as isenções já adquiridas de Fizz (0 a 100). Cada uma soma um ponto percentual ao total, limitado a 100%; o valor do jogo é 500.000g por isenção. O painel mostra conquistas reais, isenções, estimativa total, custo registrado e quantas ainda seriam necessárias com o progresso atual. A opção não altera as metas nem compra itens no jogo. O cartão de Perfeição na página inicial também reflete o total com isenções. O cálculo segue a estimativa das categorias e pode diferir do arredondamento exibido no jogo.
- **Persistência:** campos JSON `notes` e `waivers`, independentes por fazenda. Saves antigos iniciam sem marcações de recados e sem isenções; outros dados são mantidos. Nenhuma migração adicional do Supabase. Evite manter aberta a versão anterior enquanto usa esta.
- **Fontes:** [Recados secretos](https://stardewvalleywiki.com/Secret_Notes), [Fragmentos do diário](https://stardewvalleywiki.com/Journal_Scraps), [Perfeição](https://stardewvalleywiki.com/Perfection) e [Fizz](https://pt.stardewvalleywiki.com/Fizz).
- **Validação:** conferir as duas coleções, filtrar pendentes, abrir pistas, ir ao ponto de uma noz sem alterar seu progresso, salvar isenções e comparar os totais na página inicial e na perfeição. Recarregar e alternar fazendas para verificar persistência e isolamento.

**Próximas melhorias:** ver prioridades ao final do README.

## 🏅 Maestrias, poderes, construções, Qi e conquistas (1.6)

- **Perfil:** cinco maestrias com suas três recompensas e XP acumulado até 100.000. Os patamares são 10.000, 25.000, 45.000, 70.000 e 100.000; as maestrias podem ser resgatadas em qualquer ordem. O painel usa os níveis de habilidade já informados para orientar sobre o acesso à caverna. Resgatar uma maestria eleva o XP registrado ao mínimo correspondente para manter dados coerentes.
- **Poderes:** 19 livros de poder e 12 itens especiais, com busca e status. A marcação indica leitura ou obtenção confirmada pelo jogador; itens de XP e maestrias não duplicam a lista.
- **Construções:** 24 tipos, três expansões da casa e nove reformas opcionais. Custos, materiais e prazos em moeda e dias do jogo. Quantidades representam o edifício no estágio atual (não somar versões anteriores de uma melhoria); a estufa é registrada como desbloqueio. Os obeliscos e relógio de ouro reutilizam exatamente os catálogos existentes da perfeição, inclusive a migração de saldos não identificados.
- **Ilha Gengibre:** dez pedidos especiais repetíveis da Sala de Nozes do Sr. Qi. Prazo máximo, recompensa, objetivos individuais, progresso de tentativa e histórico de conclusões; cada conclusão registrada reinicia a tentativa. As gemas exibidas são a soma das recompensas registradas, não o saldo da moeda. O rastreador não sabe quais pedidos estão disponíveis nesta semana nem altera o jogo.
- **Perfeição:** checklist das 49 conquistas oficiais da versão 1.6, inclusive troféus específicos de plataforma identificados. Os indicadores de outras coleções são apenas referências (há diferenças entre registros de plataforma e metas do jogo); a marcação das conquistas é manual e não altera o cálculo de perfeição. Nomes traduzidos podem variar conforme a versão.
- **Persistência:** campo JSON `extras` em `farm_save_progress.state`; dados anteriores continuam intactos. Sem migração SQL adicional. Feche versões antigas abertas para evitar sobrescritas de novos campos.
- **Fontes:** [Maestria](https://pt.stardewvalleywiki.com/Caverna_de_Maestria), [Itens especiais e poderes](https://pt.stardewvalleywiki.com/Itens_Especiais_%26_Poderes), [Carpintaria](https://stardewvalleywiki.com/Carpenter%27s_Shop), [Torre do Feiticeiro](https://stardewvalleywiki.com/Wizard%27s_Tower), [Sala de Nozes do Qi](https://stardewvalleywiki.com/Qi%27s_Walnut_Room), [Conquistas](https://pt.stardewvalleywiki.com/Conquistas).
- **Validação publicada pendente:** marcar uma maestria, ler um livro, registrar uma construção, conferir sincronização de obeliscos e relógio, completar/repetir uma missão Qi, registrar um troféu e recarregar/alternar fazendas.

**Próximas prioridades:** consulte a seção de preparação para lançamento abaixo.

## 🌻 Preparação para lançamento — versão candidata

- **Perfil → Dados da fazenda:** backup JSON, restauração de backup com confirmação e importação parcial local do arquivo XML completo do Stardew Valley (nome + número, não SaveGameInfo). Importa níveis, amizades, nível da casa, data, recados/fragmentos, remessas, pesca, pratos, fabricação, doações, entregas padrão compatíveis, total histórico de nozes e frutas-estrela/edifícios de perfeição reconhecidos, sem reduzir níveis, corações ou marcações existentes na importação de jogo. A restauração JSON substitui apenas o progresso da fazenda ativa; não inclui avatar, conta, tokens ou dados de outras fazendas. Exporte antes de restaurar. O importador usa somente o jogador principal; mods, farmhands, conjuntos remisturados, metas de monstros, nozes individuais e campos desconhecidos não são importados automaticamente. O arquivo original não é alterado nem enviado ao banco. [Onde encontrar o save](https://pt.stardewvalleywiki.com/Jogos_salvos).
- **Calendário e início:** data informada por fazenda, recomendações de aniversários, eventos, peixes, amizades e entregas padrão pendentes; disponibilidade real depende de clima e desbloqueios.
- **Navegação:** menu recolhível no celular, atalhos de teclado, foco visível, layout de cartões adaptável e opção de menu em inglês. O conteúdo completo permanece em português. A seção de habitantes adicionais não altera as 34 amizades da perfeição; horários semanais e de chuva, consultas médicas, datas de festivais e cartões dos 12 habitantes sem amizade foram ampliados; não constituem agenda exaustiva.
- **PWA:** manifesto e ícones originais de 192/512 px, service worker com página de contingência sem conexão. Instalação depende do navegador (menu Instalar aplicativo/Adicionar à tela inicial). Não armazena dados privados nem supõe funcionamento offline da autenticação.
- **Gravação concorrente:** atualização com comparação de `updated_at`; se outra aba salvou, o site impede a sobrescrita, sinaliza conflito e orienta exportar/recarregar. Feche versões antigas do site, que não aplicam essa proteção. Nenhuma nova coluna SQL é necessária.
- **Privacidade e créditos:** [página inicial](privacidade.html), com aviso inicial para revisão pela responsável; não representa certificação jurídica. Definir canal privado de contato e revisar políticas de retenção antes do lançamento público.

### Função de exclusão de conta (publicada)

A Edge Function `delete-account` foi publicada no Supabase, com a verificação legada de JWT desativada e autenticação implementada no código. A desenvolvedora confirmou um teste de exclusão bem-sucedido em 21/12/2026. A validação do isolamento entre duas contas e da remoção em cascata dos dados ainda está pendente. As instruções abaixo documentam a configuração para novas instalações. Não execute para testar com uma conta real que queira preservar. Faça o teste com uma conta descartável e backups.

1. No projeto Supabase, crie a Edge Function `delete-account` e copie o código de [index.ts](supabase/functions/delete-account/index.ts), ou utilize o Supabase CLI autenticado e vinculado ao projeto: `supabase functions deploy delete-account --no-verify-jwt`. A função verifica o JWT diretamente com `auth.getUser` antes de qualquer exclusão; não aceita ID de usuário no corpo.
2. A chave de serviço deve existir somente no ambiente servidor da Edge Function, nunca no frontend ou em commits. As variáveis `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` são fornecidas pelo ambiente Supabase. A origem padrão é `https://rayssa-py.github.io`; para um domínio próprio, ajuste a origem autorizada.
3. Confirme que as quatro tabelas de perfis/progresso têm suas relações de exclusão em cascata corretamente aplicadas. Depois, teste a função com duas contas diferentes; a exclusão de uma não pode afetar a outra. O Supabase pode manter registros operacionais e backups, e os tokens de acesso existentes podem continuar válidos até expirar. Não inclua dados pessoais em logs.
4. [Documentação de exclusão de usuários](https://supabase.com/docs/guides/auth/managing-user-data) e [API admin](https://supabase.com/docs/reference/javascript/auth-admin-deleteuser).

### Checklist de validação antes da versão 1.0

- [x] Validação estática de sintaxe e IDs HTML; testes unitários de backup/merge e limites: `node tests/lancamento.mjs` (XML sintético, não arquivo real).
- [x] Testar a importação XML de um save real e persistência após aplicar (confirmado pela desenvolvedora).
- [x] Investigar os cinco códigos de remessa do primeiro teste: identificados como itens de pesca fora da meta de remessas.
- [ ] Confirmar a prévia corrigida no save real; validar outras versões e multiplayer.
- [x] Testar exportação e restauração de backup JSON na fazenda de teste (confirmado pela desenvolvedora).
- [x] Revisão visual da interface móvel aprovada pela desenvolvedora.
- [ ] Confirmar resultados automatizados em 320, 360, 768 e desktop; teclado, leitor de tela, foco e contraste.
- [x] Testar o acesso pela interface à fazenda de outra conta: acesso bloqueado e redirecionamento ao login, conforme relato da desenvolvedora.
- [x] Testar duas marcações de pesca em abas distintas: ambas permaneceram salvas após recarregar, conforme relato da desenvolvedora.
- [ ] Confirmar especificamente a rejeição de uma gravação com versão desatualizada, validar RLS diretamente no Supabase e melhorar o redirecionamento após acesso negado.
- [x] Publicar a função de exclusão de conta e confirmar o funcionamento da exclusão (relato da desenvolvedora).
- [ ] Verificar a remoção em cascata dos dados e confirmar que a exclusão não afeta outra conta.
- [x] Instalação e abertura da PWA no celular confirmadas pela desenvolvedora (plataforma não informada).
- [x] Testar perda e retorno da conexão no celular: acesso restabelecido após reconectar (confirmado pela desenvolvedora).
- [ ] Verificar instalação nas duas plataformas Android/iOS, atualização e conteúdo da página de contingência sem conexão.
- [ ] Fazer regressão completa de autenticação, migrações e todas as coleções.
- [ ] Revisar ilustrações originais, traduções dos catálogos, detalhes de horários especiais e privacidade; definir domínio próprio se desejado.
- [ ] Criar Release v1.0.0 somente após a validação final.

A revisão de segurança acima é uma inspeção do código, não uma auditoria do projeto Supabase publicado. O Chromium local não estava operacional. A validação automatizada em navegador foi configurada no GitHub Actions com Supabase simulado; veja os resultados na aba Actions. A validação de segurança real continua pendente.



## 🌻 Evolução da versão candidata (21/12/2026)

- Importação com correspondências para os 154 itens de remessa, 72 peixes, 81 pratos, 149 receitas de fabricação e 95 itens de museu. Os testes verificam a cobertura dos nomes locais; não garantem compatibilidade de todos os códigos com saves reais. A prévia indica códigos desconhecidos e a confirmação preserva as marcações anteriores. Não requer nova migração SQL.
- Horários: escolha a data da consulta (por padrão, a data do calendário da fazenda), clima e ano; consultas médicas, festivais principais, disponibilidade de Kent e trechos semanais têm tratamento específico. Os outros 12 moradores sem amizade agora têm fichas consultáveis; horários especiais, eventos de amizade e outras exceções ainda não são simulados integralmente.
- Ajustes móveis: áreas de toque, diálogo de horários, quebra de textos e prévia da importação; teste automatizado de 12 abas em 320, 360, 768 e 1280 px, ainda a confirmar no Actions.
- [Relatório e roteiro de validação](docs/validacao-v1.md) com resultados efetivamente obtidos e testes manuais pendentes.
- [Notas para lançamento e divulgação](docs/lancamento-v1.md). A tag estável v1.0.0 será criada somente após aprovação dos testes reais.

Execute `node tests/lancamento.mjs` e `node tests/importacao.mjs` com Node 24 e Python 3. Para testes do navegador simulado, consulte o roteiro.

## Atualização de 23/12/2026 — preparação da versão 1.0

- Falha de DNS do SMTP da Brevo: às 08h29 (UTC−3), Google e Cloudflare retornaram NOERROR sem registros A; às 08h52, ambos voltaram a resolver o host. A desenvolvedora confirmou o funcionamento do envio após a recuperação, sem mudança de credenciais. Causa interna do provedor não confirmada.
- Mensagens de autenticação distinguem limite de requisições, problemas de rede e indisponibilidade de envio. Testes unitários adicionados.
- GitHub Actions: Ubuntu 24.04 resolveu a instalação do Chromium; a execução 9 falhou na inicialização da interface simulada. Corrigido o mock de autenticação e explicitada a data de consulta médica no teste. A nova execução precisa confirmar a correção.
- [Guia de boas-vindas e histórico](ajuda.html), com guia em português e inglês. A tradução integral dos catálogos e controles permanece pendente.
- Aviso de acesso negado no seletor de fazendas, sem encerrar uma sessão autenticada quando a consulta não retorna uma fazenda; testar novamente com duas contas descartáveis.
- RLS, cascata, acessibilidade completa, desempenho e revisão factual dos catálogos continuam pendentes. Os cinco IDs de remessa foram identificados (veja diagnóstico abaixo). A versão 1.0.0 ainda não foi publicada.

### Revisão adicional de pré-lançamento

- [Auditoria de segurança](docs/auditoria-seguranca.md) e [SQL somente leitura](supabase/auditoria-rls.sql): migrações inspecionadas; verificar banco publicado antes de aprovar RLS/cascata.
- Idioma inglês ampliado para 206 elementos estáticos do painel (títulos, botões, opções e rótulos). O português continua padrão; textos dinâmicos, outras telas e catálogos ainda não estão integralmente traduzidos. IDs e dados persistidos não mudam.
- Prévia de XML mostra até 50 códigos não reconhecidos por categoria, localmente, para investigação sem enviar o save. Não altera os critérios de importação; os cinco códigos do save real foram coletados e identificados.
- Cache de miniaturas em memória limitado a 1024 rasters; reutiliza desenhos sem redesenhar cada pixel por instância. Benefício de desempenho ainda precisa ser medido. Ajustes de foco e contraste de links, teste de troca de idioma adicionado.
- Revisão do aviso de privacidade: sessão e preferências locais, retenção não confirmada e canal privado pendente. Release estável continua bloqueada até confirmação dos testes essenciais.

### Resultados confirmados em 23/12/2026

- As execuções [10](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51328520242) e [11](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51329181207) terminaram com sucesso. A execução 11 confirmou sintaxe, dados, mensagens de autenticação, importação e persistência simulada, 12 abas sem rolagem horizontal nas larguras 320, 360, 768 e 1280 px, rotinas, diálogo por teclado e ausência de erros JavaScript durante o teste. A troca de idioma também foi exercitada pelo teste. Esses resultados não substituem testes com o Supabase real nem uma auditoria integral de acessibilidade.
- Em 23/12/2026, a desenvolvedora executou a consulta no Supabase publicado e forneceu os resultados: as quatro tabelas existem, RLS está ativo, anon não possui as permissões CRUD consultadas, authenticated possui SELECT/INSERT/UPDATE e cada tabela apresenta as três políticas de proprietário (auth.uid() = user_id). As quatro chaves estrangeiras esperadas usam ON DELETE CASCADE. A tabela legada farm_progress possui concessão efetiva de DELETE para authenticated, embora não exista política DELETE que autorize linhas. A desenvolvedora executou REVOKE DELETE e confirmou authenticated_delete = false em 23/12/2026; os testes funcionais de isolamento e conflito de gravação continuam pendentes; a cascata de registros atuais foi confirmada conforme resultado abaixo.
- Release v1.0.0 permanece em rascunho até concluir as verificações essenciais e definir o canal privado de suporte.

### Validação adicional

Execução [12](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51329892023) aprovada. Revogação DELETE legada confirmada (false) e registrada em migração idempotente. Nomes de 72 itens de pesca, 81 pratos e 149 receitas de fabricação ganharam aliases em inglês sem alterar chaves salvas; busca aceita nomes ingleses nessas listas. Fontes: [Fish](https://stardewvalleywiki.com/Fish), [Cooking](https://stardewvalleywiki.com/Cooking) e chaves internas existentes. Tradução integral das descrições e demais catálogos ainda pendente. Novos testes simulam conflito entre abas, acesso negado e contingência offline; aprovação da nova CI ainda precisa ser confirmada. Teste de cascata com conta descartável concluído; verificação real do conflito continua necessária.

### Exclusão em cascata — resultado confirmado

Em 23/12/2026, a desenvolvedora confirmou a exclusão pelo aplicativo de uma conta descartável no Supabase publicado. Contagens antes/depois: auth.users 1→0, farms 1→0, farm_save_progress 1→0, farm_profiles 0→0, farm_progress 0→0. Exclusão de conta, fazenda e progresso atuais aprovada nesse cenário; tabelas legadas estavam vazias, portanto a remoção de linhas legadas não foi exercitada. Não foram registrados identificadores nem e-mails. Isolamento entre contas e conflito de gravação no banco real ainda precisam de validação específica.

### Ajuste da validação automatizada

A [execução 14](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51330598170) aprovou dados, importação, responsividade e diálogos, mas falhou ao abrir uma segunda aba: Playwright exige browser.new_context() para múltiplas páginas. O teste passou a criar um contexto explícito, mantendo as verificações de conflito, acesso negado e contingência offline. Nova execução ainda precisa ser confirmada.

### Conflito de salvamento — 23/12/2026

A [execução 15](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51332487478) foi aprovada, incluindo rejeição de versão desatualizada entre abas, redirecionamento de acesso negado e contingência offline, todos com ambiente simulado. No teste manual a desenvolvedora não observou a mensagem de conflito; ainda não se sabe se houve sobrescrita, sincronização prévia ou apenas aviso fora da área visível. Foi acrescentado um aviso fixo com exportação local e bloqueio de novas tentativas de salvamento após conflito, sem restaurar automaticamente dados. Novo teste de visibilidade e download acrescentado. A CI subsequente foi aprovada e a desenvolvedora confirmou o funcionamento do aviso no teste manual.

### Diagnóstico da importação de remessas — 23/12/2026

A prévia de um save real mostrou os IDs 147 (Arenque), 702 (Esquálio), 131 (Sardinha), 142 (Carpa) e 700 (Peixe-gato-cabeçudo). Todos estão no catálogo de pesca, mas não na coleção obrigatória de remessas. A prévia agora separa e identifica os registros de venda de itens da coleção de pesca fora da meta de remessas e mantém outros códigos não reconhecidos em diagnóstico separado. A importação continua lendo capturas de `fishCaught`, não presume captura por venda nem acrescenta peixes ao total de remessas. Testes sintéticos exercitam os cinco IDs, prefixos de objeto e um ID não reconhecido. Outros saves, mods e multiplayer ainda não foram validados. A CI desta versão passou; nova prévia com o save real ainda não confirmada. Referências: [Collections](https://stardewvalleywiki.com/Collections), [Achievements](https://stardewvalleywiki.com/Achievements), [Object Information](https://stardewmodding.wiki.gg/wiki/Object_Information).

### Localização, acessibilidade, desempenho e suporte — preparação 1.0

- Login, cadastro, recuperação, reenvio, seleção de fazendas e editor de avatar: seletor Português/English com preferência compartilhada e textos de interface traduzidos, incluindo mensagens públicas de autenticação. Campos preenchidos, nomes da conta/fazenda e IDs internos não são traduzidos. O painel recebeu traduções de estados de salvamento, avisos de conflito e rótulos de guias. Todos os 551 nomes dos cinco catálogos (154 remessas, 72 pescas, 81 pratos, 149 fabricações, 95 doações ao museu) têm aliases em inglês e busca bilíngue; os IDs e nomes salvos são preservados. Fontes dos nomes: [Collections EN](https://stardewvalleywiki.com/Collections) e [Coleções PT](https://pt.stardewvalleywiki.com/Cole%C3%A7%C3%B5es). O conteúdo detalhado de muitos catálogos ainda está em português, portanto o inglês continua parcial.
- Botões de alternância de login/senha comunicam o estado via aria-pressed; no menu móvel, Escape devolve o foco ao controle e a navegação leva o foco ao conteúdo. Testes de navegador simulam esses fluxos. Não constitui auditoria completa de acessibilidade.
- As miniaturas desenham sequências de pixels de mesma cor em uma única chamada de Canvas, preservando o raster; a edição do nome da fazenda/jogador não redesenha o avatar. Testes reconstroem amostras pixel a pixel e verificam a redução de chamadas. O tempo de carregamento real em dispositivos ainda não foi medido.
- [Suporte e sugestões](suporte.html): modelos de issues públicas em português/inglês com orientação para relatar problemas sem dados privados. Canal privado de atendimento, retenção externa, compatibilidade com outros saves, tradução completa e validação final são pendências; não divulgar contatos pessoais. Nenhuma migração SQL necessária.
- CI da correção anterior: [execução de importação](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51449813021) concluída com sucesso. No teste manual, a desenvolvedora confirmou o funcionamento do aviso de conflito após a atualização. Teste da prévia corrigida com o save real ainda não confirmado. A release estável permanece em preparação.

Ajuste de contraste dos formulários: texto auxiliar, placeholders, links em hover e botão principal receberam cores com contraste de pelo menos 4,5:1 nos pares de fundo selecionados; foco por teclado fica mais visível. Teste automatizado calcula os pares estáticos. A verificação não cobre todos os estados, imagens de fundo, leitores de tela ou combinações de cores do site.

A [validação da atualização de idiomas e acessibilidade](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51454182955) foi aprovada, incluindo as telas de entrada e fazendas, tradução de mensagens, importação, 12 abas responsivas, navegação móvel por teclado e testes de conflito com Supabase simulado. A revisão adicional de contraste possui teste local aprovado; aguarda a validação da nova CI.

### Tradução das fichas e catálogos — correção de interface

A desenvolvedora identificou que a ficha **Monster Musk / Almíscar de Monstro** ainda apresentava categoria, desbloqueio, materiais e origens em português no modo inglês. Foi separado um módulo de tradução de textos factuais já presentes nos guias (`js/guias-en.js`), com 456 frases e 20 aliases adicionais de ingredientes/materiais. As fichas, cartões, categorias, estações, clima, desbloqueios e origens de fabricação (149), pesca (77, incluindo cinco variantes extras do Qi), culinária (81) e museu (95) agora têm textos em inglês e português. Não altera quantidades, requisitos, chaves de catálogo nem estado do save. A busca reconhece termos ingleses dos materiais, origens e desbloqueios; os textos principais de introdução e mensagens de estado também foram ampliados. Testes de dados verificam a cobertura das traduções e testes de navegador reproduzem a ficha relatada, verificam outros três catálogos e a volta ao português. A tradução integral das outras áreas, como horários dos moradores, recados, Centro Comunitário e Ilha, continua parcial. A última CI anterior (contraste dos formulários) [foi aprovada](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51454421304). Nenhuma migração SQL necessária. A nova CI e a confirmação visual no site publicado ainda precisam ser verificadas.


### Canais recomendados e créditos

Nova aba **Canais / Channels** com seis criadores selecionados pelos seus guias sobre Stardew Valley, em português e inglês. Os textos da aba acompanham o idioma do menu; os nomes dos canais permanecem originais. Os links abrem em nova aba, sem incorporar vídeos ou carregar imagens de terceiros. São recomendações independentes, não afiliadas; vídeos podem conter spoilers ou refletir versões anteriores do jogo.

- [Edu Anttunes](https://www.youtube.com/@eduanttunes) — Português: Guias para começar uma fazenda, completar o Centro Comunitário e avançar rumo à perfeição.
- [Dicas Stardew Valley](https://www.youtube.com/@dicasstardewvalley) — Português: Dicas práticas, curiosidades, novidades do jogo e guias de atividades para cada estação.
- [WendyJr_](https://www.youtube.com/@wendyjr_) — Português: Tutoriais para iniciantes e jogadores experientes, com estratégias de amizade e exploração.
- [Salmence](https://www.youtube.com/channel/UCHcGF97GA3W3k72jangweOg) — Inglês: Guias detalhados de início de jogo, estações, cultivos, coleta e Centro Comunitário.
- [Wickedy](https://www.youtube.com/channel/UC-PhFNesHQQUYE56H0TQMDQ) — Inglês: Explicações sobre mecânicas do jogo, itens difíceis de encontrar, segredos e dicas para iniciantes.
- [ezlilyy](https://www.youtube.com/@ezlilyy) — Inglês: Guias de recursos raros, dicas para melhorar a rotina da fazenda e estratégias de progresso.

O nome da desenvolvedora nos créditos de privacidade, no rodapé do painel e neste README é um link para o perfil público no GitHub. A aba é estática, não altera o progresso nem precisa de migração SQL. O teste de navegador verifica os seis links, a tradução, o acesso pelo menu, os créditos e a responsividade das 13 abas. A validação automática desta atualização ainda precisa concluir.


### Importação ampliada da fazenda — candidata à versão 1.0

Em **Minhas fazendas → Importar fazenda do jogo**, selecione o arquivo completo da fazenda. O editor mostra os campos reconhecidos antes de salvar; permite desistir, alterar os campos e escolher se deseja importar o progresso. No editor de uma fazenda existente, a importação muda apenas o perfil quando confirmado; o progresso continua em Meu perfil → Dados da fazenda. A importação não modifica nem envia o XML original.

- Dados reconhecidos: nome do jogador principal, nome/tipo do mapa padrão, coisa favorita, cores RGB (incluindo PackedValue), referências de estilo, espécies e nomes de até seis cães/gatos encontrados. O animal principal é mostrado ao lado do avatar; demais pets ficam na lista. A preferência inicial do jogador não prova adoção. A aparência original do Tracker não corresponde aos IDs de sprites do jogo: códigos aparecem como referência e estilos/pelagem devem ser revisados manualmente.
- Novos estilos originais: 18 cabelos, 18 roupas e 17 acessórios, cinco pelagens de cada espécie e cores de pele/roupa personalizadas. Nenhuma arte do jogo é copiada.
- A criação utiliza as tabelas existentes (`farms`, `farm_save_progress`), sem nova migração. A gravação de perfil e progresso são duas operações, não uma transação; se a segunda falhar, a tentativa permite repetir sem duplicar a fazenda ou substituir progresso já criado. Após fechar a tela, a fazenda pode existir sem progresso: use a importação no perfil.
- A leitura foi testada com exemplos sintéticos dos formatos de gatos/cães legados e atuais, cores, mapa e indicação de multiplayer. Apenas anfitrião; não importar farmhands, mods, tartarugas, animais de produção ou itens sem correspondência. Referências: [Saves](https://stardewvalleywiki.com/Saves), [The Player](https://stardewvalleywiki.com/The_Player), [Pets](https://stardewvalleywiki.com/Modding:Pets).
- Tradução ampliada em títulos e controles principais, metas de perfeição, conjuntos padrão, amizades e parte das rotinas; textos de presentes, expansões, recados, ilha e horários ainda não estão integralmente traduzidos. Horários de Sebastian em chuva e avisos de lojas/eventos foram revisados; não são agenda exaustiva.

**Estado de lançamento:** candidato, não release estável. O fluxo principal do novo importador foi confirmado pela desenvolvedora e a CI corrigida foi aprovada. Ainda faltam testes específicos de versões/co-op, Android/iOS, acessibilidade, retenção e contato privado dedicado. Consulte o [roteiro final atualizado](docs/validacao-v1.md#roteiro-final-atualizado--nova-importação-de-fazenda) e [notas de lançamento](docs/lancamento-v1.md). Não é necessário repetir testes já confirmados, salvo regressão nas áreas alteradas.

A primeira [CI desta candidata](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51465758067) aprovou o fluxo novo de importação, retry, 13 abas, traduções testadas e conflito; falhou na asserção antiga de apenas uma fazenda simulada após acesso negado, pois a nova importação já havia criado uma segunda. A asserção foi ajustada para conferir os dois IDs permitidos, sem liberar acesso indevido. A [CI corrigida](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51466086905) foi aprovada. A desenvolvedora confirmou que o fluxo de importação testado no site publicado funcionou. Não foram informados a plataforma, a versão do save ou testes reais de falha de gravação/co-op; essas verificações continuam pendentes.


### Guias em inglês e rotinas condicionais

- Ilha Gengibre: títulos, descrições, regiões e métodos das 67 fontes das 130 nozes douradas traduzidos; busca aceita português e inglês. O esquema continua original, sem copiar os mapas do jogo.
- Recados secretos e fragmentos do diário: 27 recados e 11 fragmentos com títulos, áreas, pistas, controles e pesquisa bilíngue. As marcações são independentes do idioma.
- Relacionamentos: traduções de locais, anotações e fichas de horários; seleção manual de Centro Comunitário restaurado, ônibus reparado e Joja fechado. Condições desconhecidas podem mostrar alternativas de referência; horários de Leah, Clint, Pam, Shane e abertura de Pierre às quartas receberam atenção especial. Esses filtros são apenas de consulta, não mudam a fazenda. Consultas e festivais mantêm precedência. Referências: [Clint](https://stardewvalleywiki.com/Clint), [Pam](https://stardewvalleywiki.com/Pam), [Shane](https://stardewvalleywiki.com/Shane), [Leah](https://stardewvalleywiki.com/Leah) e [Pierre](https://stardewvalleywiki.com/Pierre).
- Ainda há tradução parcial em expansões, regras de presentes, conjuntos remisturados e outros detalhes. Rotinas seguem aproximadas: não abrangem todas as combinações de amizade, casamento, resort, chuva verde, obras e eventos.
- Sintaxe, testes locais de dados e cobertura das traduções concluídos; validação de navegador incluída na CI. Nenhuma migração no Supabase necessária. A candidata à v1.0 continua aguardando os testes finais e a confirmação visual desta atualização.


### Revisão dos catálogos bilíngues e agendas especiais — candidata a 1.0.0

- Traduções próprias dos dados de maestria, 19 livros, 12 poderes, 24 construções, três melhorias da casa, nove reformas, dez pedidos Qi e 49 conquistas. Cartões, metas, controles, contadores e busca usam o idioma escolhido sem mudar as chaves persistidas.
- Presentes: 296 nomes distintos e 137 regras individuais/universais localizadas, com busca em português/inglês. Corrigidos o código textual de Minério de Irídio em Sam, Inhame em Vincent e as exceções fragmentadas de Leah. Fontes: [Friendship](https://stardewvalleywiki.com/Friendship), [Leah](https://stardewvalleywiki.com/Leah), [Iridium Ore](https://stardewvalleywiki.com/Iridium_Ore), [Yam](https://stardewvalleywiki.com/Yam). Os itens são referências do jogo, não recomendações de bens reais.
- Agendas: calendário de visitantes do [Mercado Noturno](https://stardewvalleywiki.com/Night_Market) e do [Festival do Deserto](https://stardewvalleywiki.com/Desert_Festival), exceções de chuva verde, chuva comum, aniversários, trabalho, Leo após mudança, Krobus na fazenda, construção de Robin, amizade e visitas confirmadas ao resort. Seções com trabalho/saídas após casamento incluem trechos documentados; condições sem roteiro exato mostram orientação e link em vez de inventar horários. Fontes adicionais: [Weather](https://stardewvalleywiki.com/Weather), [Ginger Island](https://stardewvalleywiki.com/Ginger_Island), [Leo](https://stardewvalleywiki.com/Leo), [Robin](https://stardewvalleywiki.com/Robin), [Krobus](https://stardewvalleywiki.com/Krobus), [Schedule data](https://stardewvalleywiki.com/Modding:Schedule_data) e as fichas individuais. A interface não simula todos os caminhos do jogo, estados de eventos, mods ou aleatoriedade.
- Validação: testes de dados exercitam cobertura de expansão/presentes, regras malformadas, eventos e situações especiais; Chromium verifica interação, importação, conflito, 13 abas responsivas e tradução. A CI inclui um teste de fumaça WebKit em viewport móvel, com Supabase simulado, para complementar a revisão do Safari. Não é teste em iPhone real.
- **Estado**: candidata a v1.0.0, sem tag estável criada. A [CI corrigida desta revisão](https://github.com/Rayssa-py/stardew-valley-progress-tracker/actions/runs/51470628794) foi aprovada nos jobs Chromium e WebKit móvel. Ainda é necessário confirmar o site publicado, dispositivos reais, compatibilidade de saves/co-op e procedimentos de suporte/retenção. A tradução dos módulos citados está coberta; outras mensagens pontuais e conjuntos remisturados podem permanecer em português. Não requer alteração no Supabase.

### Descoberta e indexação no Google

- A hospedagem pública continua no GitHub Pages, sem domínio pago obrigatório. O Supabase e a autenticação não foram alterados.
- Títulos, descrições, URLs canônicas e metadados de compartilhamento foram adicionados às páginas públicas; o guia de ajuda descreve os recursos antes do login.
- [Sitemap XML](https://rayssa-py.github.io/stardew-valley-progress-tracker/sitemap.xml) lista somente a página inicial, a ajuda, a privacidade e o suporte. As páginas de fazenda e a tela offline recebem `noindex`, que não substitui autenticação nem RLS.
- No [Google Search Console](https://search.google.com/search-console/), use uma propriedade de prefixo de URL para `https://rayssa-py.github.io/stardew-valley-progress-tracker/`. Aguarde a publicação do arquivo HTML de verificação e clique em Verificar. Mantenha o arquivo na raiz enquanto usar esse método.
- Em Sitemaps, envie `sitemap.xml`. Em Inspeção de URL, solicite a indexação das páginas públicas. A aprovação da propriedade, a indexação e a posição nos resultados são determinadas pelo Google: não há garantia de prazo ou ranking.
- A configuração não inclui anúncios, Google Analytics ou outros rastreadores. A propriedade e o envio do sitemap ainda precisam ser confirmados pela desenvolvedora.
