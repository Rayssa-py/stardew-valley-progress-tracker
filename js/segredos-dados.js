// Stardew Valley 1.6 — resumos originais de fatos do jogo, não transcrições.
const n=(id,title,area,hint,action=false,walnut=null)=>({id,title,area,hint,action,walnut});
export const secretNotes=[
 n(1,"Preferências de Abigail","Vale","A anotação reúne sugestões de presentes para Abigail, como ametista e bolo de chocolate."),
 n(2,"Lista de presentes de Sam","Vale","Indica preferências de Sam, Sebastian, Penny, Vincent, Jodi e Kent. Consulte suas fichas em Relacionamentos."),
 n(3,"Preferências de Leah","Vale","A pista descreve os pratos e presentes preferidos de Leah. Veja a ficha dela em Relacionamentos."),
 n(4,"Projeto de Maru","Vale","Materiais que Maru aprecia: barras de metal, diamante, pilha e morango."),
 n(5,"Presentes para moradores","Vale","Penny registra ideias para Pam, Jas, Vincent, George e Evelyn. Consulte o guia de presentes."),
 n(6,"Pedidos do Saloon","Vale","Pedidos especiais de Lewis, Marnie, Demetrius e Caroline revelam preferências culinárias."),
 n(7,"Preferências de três moradores","Vale","O recado dá pistas sobre os gostos de Harvey, Elliott e Shane."),
 n(8,"Presentes de Emily e Haley","Vale","Descubra preferências das irmãs, incluindo gemas, lã, girassol e bolo rosa."),
 n(9,"Pratos de Alex","Vale","Alex gosta de café da manhã completo e jantar de salmão no jogo."),
 n(10,"Desafio do Sr. Qi","Deserto","Leia o recado e alcance o piso 100 da Caverna da Caveira para concluir a missão. Recompensa: +25 de vida máxima no jogo.",true),
 n(11,"Fotografia antiga","Vale","É uma lembrança visual de moradores, sem tarefa ou prêmio associado. Veja a imagem original na Wiki."),
 n(12,"Achados da vila","Vale","As lixeiras da cidade podem conter pratos e itens; a pista menciona as casas dos Mullner, o Saloon, o ferreiro e o museu."),
 n(13,"Pelúcia de Junimo","Vila","No dia 28 de qualquer estação, ao meio-dia, examine o arbusto ao norte do parquinho.",true),
 n(14,"Estátua de Junimo","Vila","Atrás do Centro Comunitário, examine a área junto à cerca de madeira, à direita. Use a ferramenta do jogo para recolher a estátua.",true),
 n(15,"Pérola da sereia","Mercado Noturno","Entre no barco da sereia durante o Mercado Noturno (15–17 de inverno). Depois da apresentação, toque as conchas da esquerda para a direita na ordem 1, 5, 4, 2, 3.",true),
 n(16,"Baú enterrado","Ferrovia","Cave um quadrado à direita da rocha grande situada ao norte dos trilhos. Recompensa: baú de tesouro.",true),
 n(17,"Boneco estranho verde","Vila","Procure a margem leste do rio, ao norte do JojaMart. Cave no extremo norte de terra acessível.",true),
 n(18,"Boneco estranho amarelo","Deserto","Cave a sudoeste do banco no sudeste do deserto. Não está disponível durante o Festival do Deserto.",true),
 n(19,"Estátua dourada de Lewis","Vila","O caminho da pista parte da casa de Jodi e leva a um ponto atrás da mansão do prefeito. Consulte o percurso ilustrado na Wiki.",true),
 n(20,"Amuleto especial","Vila","No jogo, o motorista do caminhão junto ao JojaMart troca um pé de coelho pelo amuleto especial.",true),
 n(21,"Encontro escondido","Vila","Às 00:40, interaja com o arbusto grande a noroeste da ponte para a praia para ver uma cena especial.",true),
 n(22,"Missão do misterioso Qi","Túnel","Leve um conjunto de pilhas ao túnel a oeste do ponto de ônibus e interaja com a caixa na parede. A missão pode ser iniciada mesmo sem ler o recado.",true),
 n(23,"Conhecimento do urso","Bosque Secreto","Após ler o recado, visite o bosque entre 06:00 e 19:00 com xarope de ácer. A recompensa triplica o valor de venda de duas frutas silvestres no jogo.",true),
 n(24,"Cores dos Junimos","Fazenda","Colocar gemas ou minerais na cabana de Junimos muda a cor dos ajudantes. Um fragmento prismático gera cores variáveis."),
 n(25,"Colar perdido","Spa","Pesque na água do lado externo do spa na primavera, verão ou outono. Entregue o colar a Caroline ou Abigail.",true),
 n(26,"Uvas-passas e Junimos","Fazenda","Uvas-passas na cabana podem aumentar a colheita dos Junimos. Consulte a ficha da Wiki para detalhes."),
 n(27,"Segredo do avô","Floresta Cinzaseiva","A caverna da maestria, perto do esgoto na região sul, abre quando as cinco habilidades chegam ao nível 10.",true)
];
export const journalScraps=[
 n(1,"Chegada à ilha","Ilha Gengibre","Apresenta a história de um viajante que ficou na ilha. Não há prêmio específico."),
 n(2,"Nozes e vida marinha","Ilha Gengibre","Explica a utilidade das nozes douradas e menciona os peixes das águas da ilha."),
 n(3,"Pistas escondidas","Norte · Vulcão","Observe padrões naturais e a noz em uma árvore a leste do vulcão. A ficha do mapa contém a indicação.","map","north-volcano-high"),
 n(4,"Tesouro da Passarinha","Oeste","Cave ao norte da cabana da Passarinha, no ponto indicado na ficha do mapa. Prêmio: boia de qualidade e uma noz.","map","west-diary4"),
 n(5,"Descoberta da forja","Vulcão","No décimo piso do vulcão encontra-se a forja, onde é possível aprimorar equipamentos do jogo."),
 n(6,"Tesouro da praia da fazenda","Oeste","Cave junto à palmeira curva ao sudeste da casa da fazenda da ilha. Prêmio: pérola e uma noz.","map","west-diary6"),
 n(7,"Aprimoramentos da forja","Vulcão","A pista explica a utilização de gemas e fragmentos prismáticos na forja, com efeitos variados nos equipamentos virtuais."),
 n(8,"Encantamentos","Vulcão","Resume as possibilidades de encantamento de ferramentas e equipamentos. A lista completa está na Wiki."),
 n(9,"Enigma da sereia","Sudeste","Em dia chuvoso, no resort, coloque cinco blocos de flauta perto dos grupos de pedras. Ajuste os sons conforme a pista da Wiki e passe pelos blocos. Recompensa: cinco nozes; ler a pista não é obrigatório.","map","south-mermaid"),
 n(10,"Ovo de avestruz","Norte · Vulcão","Após ler o fragmento, cave no ponto da palmeira curva perto da entrada do vulcão. Recompensa: ovo de avestruz e uma noz.","map","north-diary10"),
 n(11,"Combinação de anéis","Vulcão","A forja permite combinar dois anéis distintos compatíveis, reunindo seus efeitos no jogo.")
];
const ids=(list,entries)=>Array.isArray(list)?[...new Set(list.filter(i=>entries.some(n=>n.id===i)))]:[];
export function normalizeNotes(raw){
 return {secret:ids(raw?.secret,secretNotes),journal:ids(raw?.journal,journalScraps),solved:ids(raw?.solved,secretNotes.filter(n=>n.action===true))};
}
export const waiverCount=n=>Math.max(0,Math.min(100,Math.trunc(Number(n)||0)));
export const waiverPrice=500000;
export const waiverTotal=(base,n)=>Math.min(100,Math.max(0,base)+waiverCount(n));
