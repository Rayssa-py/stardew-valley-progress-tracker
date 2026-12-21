// Guia factual de nozes douradas (Stardew Valley 1.6).
// Texto próprio, coordenadas do esquema NÃO correspondem a tiles do jogo.
export const islandRegions=[
 {id:"general",name:"Toda a ilha",icon:"🌰",zones:["Pesca e ferreiro"]},
 {id:"east",name:"Leste · Selva",icon:"🌴",zones:["Trilha do Leo","Cabana e altar","Santuário"]},
 {id:"west",name:"Oeste · Fazenda",icon:"🌾",zones:["Fazenda e caverna do sapo","Bosque das gosmas","Expresso e penhascos","Costa oeste e sala do Qi","Praia e poças"]},
 {id:"north",name:"Norte · Escavação",icon:"⛏️",zones:["Entrada sul","Escavação","Escritório do professor","Noroeste","Entrada do vulcão"]},
 {id:"volcano",name:"Vulcão e forja",icon:"🌋",zones:["Entrada e rota de lava","Interior do vulcão","Forja"]},
 {id:"south",name:"Sul · Cais e resort",icon:"🏖️",zones:["Cais e penhasco"]},
 {id:"southeast",name:"Sudeste · Sereia",icon:"🐚",zones:["Praia do resort","Poça e sereia"]},
 {id:"pirate",name:"Caverna do pirata",icon:"⚓",zones:["Caverna do pirata"]}
];
export const walnutMethods={dig:{name:"Cavar",icon:"◆"},bush:{name:"Arbusto / exploração",icon:"●"},puzzle:{name:"Desafio / quebra-cabeça",icon:"★"},fish:{name:"Pesca",icon:"≈"},farm:{name:"Colheita",icon:"✿"},mine:{name:"Mineração / baús",icon:"■"},combat:{name:"Monstros",icon:"✦"},quest:{name:"Missão / doação",icon:"✚"},other:{name:"Outras fontes",icon:"◇"}};
const w=(id,region,zone,method,max,title,where)=>({id,region,zone,method,max,title,where});
export const walnuts=[
w("coconut","general","Pesca e ferreiro","other",1,"Primeiro coco dourado","Abra o primeiro coco dourado com Clint, no ferreiro do vale."),
w("fish-any","general","Pesca e ferreiro","fish",5,"Pesca na ilha","Pesque em águas da Ilha Gengibre até obter as cinco nozes aleatórias."),
w("east-trail","east","Trilha do Leo","bush",1,"Trilha para a cabana","Procure o arbusto na selva, no caminho em direção à casa de Leo."),
w("east-altar","east","Cabana e altar","puzzle",3,"Altar do gorila","Deixe uma banana no altar ao lado da escada da cabana de Leo."),
w("east-tree","east","Cabana e altar","puzzle",1,"Árvore dentro da cabana","Use o machado na árvore que há no interior da casa de Leo."),
w("east-shrine-bush","east","Santuário","bush",1,"Sul do santuário","A partir das escadas da cabana de Leo, siga a passagem escondida para leste; procure o arbusto ao sul do santuário."),
w("east-gem-birds","east","Santuário","puzzle",5,"Pássaros-gema","Nos dias chuvosos, descubra as gemas associadas às quatro regiões. Coloque cada gema no pedestal correspondente. A solução varia por save."),
w("west-harvest","west","Fazenda e caverna do sapo","farm",5,"Colheitas da fazenda","Colha cultivos da ilha que não voltam a crescer e não exigem foice, até reunir cinco nozes."),
w("west-frog-melon","west","Fazenda e caverna do sapo","puzzle",5,"Sapo Gourmand: melão","Depois de restaurar a casa da ilha, mostre um melão maduro ainda plantado ao sapo."),
w("west-frog-wheat","west","Fazenda e caverna do sapo","puzzle",5,"Sapo Gourmand: trigo","Depois do melão, mostre trigo maduro sem o colher antes."),
w("west-frog-garlic","west","Fazenda e caverna do sapo","puzzle",5,"Sapo Gourmand: alho","Depois do trigo, mostre alho maduro ainda no solo."),
w("west-diary6","west","Praia e poças","dig",1,"Diário nº 6 · palmeira curva","Leia o pedaço de diário 6. Na praia ao sul da fazenda, cave no canto dos penhascos junto da palmeira curva."),
w("west-mussels","west","Praia e poças","mine",5,"Nós de mexilhão","Quebre os nós de mexilhão na praia até encontrar cinco nozes."),
w("west-ship","west","Praia e poças","bush",1,"Dentro do naufrágio","Entre pela passagem discreta na extremidade oeste do navio naufragado; procure a planta dentro do casco."),
w("west-mole","west","Praia e poças","puzzle",1,"Animal nas tocas","Na praia a sudeste da cabana da Passarinha, use um regador melhorado para alcançar o animal que muda de toca."),
w("west-blue-stars","west","Praia e poças","dig",1,"Triângulo de estrelas azuis","Na praia ao sul da fazenda, cave entre as três estrelas-do-mar azuis."),
w("west-star-diamond","west","Praia e poças","dig",1,"Losango de estrelas-do-mar","Nas poças de maré, localize as estrelas que fazem um losango, possivelmente atrás de uma rocha."),
w("west-sand-x","west","Praia e poças","dig",1,"X na areia","Nas poças de maré, cave onde há um X marcado na areia."),
w("west-sand-diamond","west","Praia e poças","dig",1,"Losango de marcas de areia","Procure as marcas no extremo inferior esquerdo das poças, junto ao oceano; cave no meio."),
w("west-pond","west","Fazenda e caverna do sapo","bush",1,"Coqueiro perto do lago","Atrás de um coqueiro junto ao lago a oeste da fazenda."),
w("west-birdie","west","Costa oeste e sala do Qi","quest",5,"A esposa do pirata","Conclua a missão da Passarinha para receber cinco nozes."),
w("west-diary4","west","Costa oeste e sala do Qi","dig",1,"Diário nº 4 · cabana da Passarinha","Leia o diário 4; cave na areia ao norte da cabana da Passarinha. Também há uma boia de qualidade."),
w("west-qi-south","west","Costa oeste e sala do Qi","bush",1,"Costa rumo à sala do Qi","Siga a costa para norte em direção à sala de nozes do Sr. Qi; há um arbusto perto do penhasco, no lado inferior direito."),
w("west-qi-north","west","Costa oeste e sala do Qi","bush",1,"Além da sala do Qi","Passe pela entrada da sala do Qi e siga pela água junto ao penhasco até o arbusto."),
w("west-tiger-combat","west","Bosque das gosmas","combat",1,"Gosmas-tigre","Derrote gosmas no bosque das gosmas-tigre até obter uma noz."),
w("west-mahogany","west","Bosque das gosmas","bush",1,"Atrás do mogno","Procure atrás de uma árvore de mogno no bosque das gosmas-tigre."),
w("west-grass-circle","west","Bosque das gosmas","dig",1,"Círculo de grama","No bosque das gosmas-tigre, procure o círculo de grama, que pode ficar escondido atrás do mogno, e cave no centro."),
w("west-bridge","west","Expresso e penhascos","bush",1,"Ponte perto do Expresso","Da estação do Expresso Papagaio da fazenda, cruze a ponte para oeste e procure junto à parede sul."),
w("west-memory","west","Bosque das gosmas","puzzle",3,"Caverna da memória","Conclua o desafio de memória na caverna ao norte do bosque das gosmas-tigre."),
w("west-cliff","west","Expresso e penhascos","bush",1,"Trilha na borda do penhasco","A partir do bosque das gosmas-tigre, vá para leste pela borda do penhasco até o arbusto no final."),
w("west-pebbles","west","Expresso e penhascos","dig",1,"Losango de seixos","Cave no meio do losango de pedrinhas a leste da estação do Expresso da fazenda."),
w("west-hidden","west","Expresso e penhascos","bush",1,"Passagem leste do Expresso","Ao leste da estação, siga a trilha escondida que vira para norte até o arbusto."),
w("west-overlook","west","Expresso e penhascos","bush",1,"Mirante da casa","Da estação do Expresso, desça pela borda do penhasco e vire para leste, acima da casa da fazenda."),
w("north-entry-stones","north","Entrada sul","dig",1,"Círculo de pedras a oeste","Ao subir as escadas de entrada do Norte, vire para oeste e cave dentro do círculo de pedras."),
w("north-entry-bush","north","Entrada sul","bush",1,"Passagem oeste da entrada","Depois de subir as escadas, siga a passagem oculta para oeste até o bosque com arbusto."),
w("north-flowers","north","Entrada sul","dig",1,"Círculo de flores","Da entrada do Norte, vá para nordeste até a clareira com flores em círculo; cave no meio."),
w("north-east-stones","north","Entrada sul","dig",1,"Segundo círculo de pedras","Do círculo de flores, continue a leste para outra área de grama com círculo de pedras."),
w("north-sand","north","Escritório do professor","dig",1,"Areia de textura diferente","Procure o trecho de areia peculiar a sudeste do Escritório Local da Ilha e cave."),
w("north-dig-circle","north","Escavação","dig",1,"Círculo acima da escavação","Suba os degraus ao norte do local de escavação e cave no centro do círculo de pedras."),
w("north-dig-bridge","north","Escavação","bush",1,"Ponte a oeste da escavação","Suba os degraus da escavação e passe pela ponte a oeste para achar o arbusto."),
w("north-dig-hidden","north","Escavação","bush",2,"Passagem e ponte a leste","Suba os degraus do local de escavação e siga a passagem escondida no penhasco para leste; depois da ponte há dois arbustos."),
w("north-fossil-large","north","Escritório do professor","quest",6,"Fóssil de animal grande","Complete a coleção do animal grande no Escritório Local da Ilha."),
w("north-fossil-snake","north","Escritório do professor","quest",3,"Fóssil de cobra","Complete a coleção da cobra no Escritório Local da Ilha."),
w("north-fossil-frog","north","Escritório do professor","quest",1,"Sapo mumificado","Doe o sapo mumificado ao professor Caracol."),
w("north-fossil-bat","north","Escritório do professor","quest",1,"Morcego mumificado","Doe o morcego mumificado ao professor Caracol."),
w("north-survey-flower","north","Escritório do professor","quest",1,"Pesquisa das flores roxas","Responda 22 à pesquisa sobre flores roxas da ilha."),
w("north-survey-starfish","north","Escritório do professor","quest",1,"Pesquisa das estrelas roxas","Responda 18 à pesquisa sobre estrelas-do-mar roxas."),
w("north-volcano-tree","north","Entrada do vulcão","bush",1,"Árvore a sudeste do vulcão","Procure a nogueira próxima à entrada do vulcão, encoberta por uma árvore a sudeste."),
w("north-volcano-sand","north","Entrada do vulcão","dig",1,"Arco de pedras do vulcão","A leste da entrada do vulcão, cave na areia entre dois arbustos e um arco de pedras."),
w("north-volcano-high","north","Entrada do vulcão","other",1,"Árvore alta no vulcão","No lado nordeste da entrada, há uma noz numa árvore projetada do vulcão; use o estilingue do jogo para derrubá-la."),
w("north-diary10","north","Entrada do vulcão","dig",1,"Diário nº 10 · palmeira curvada","Leia o diário 10 e cave no espaço dentro da curva da palmeira a sudoeste da entrada do vulcão."),
w("north-nw-circle","north","Noroeste","dig",1,"Círculo no extremo noroeste","Cave no círculo de pedras do canto noroeste, perto do lugar onde Leo às vezes para."),
w("north-nw-hidden","north","Noroeste","bush",1,"Passagem isolada a noroeste","A oeste do vulcão, siga a parede até o extremo noroeste e atravesse a abertura oculta até o arbusto."),
w("volcano-lava","volcano","Entrada e rota de lava","bush",2,"Desvio pelo rio de lava","Na entrada da caverna, use o regador para criar uma rota para oeste e depois sul. Saia na área externa com dois arbustos."),
w("volcano-rocks","volcano","Interior do vulcão","mine",5,"Rochas do vulcão","Quebre rochas dentro da masmorra até obter cinco nozes."),
w("volcano-monsters","volcano","Interior do vulcão","combat",5,"Monstros do vulcão","Derrote monstros da masmorra até encontrar cinco nozes."),
w("volcano-crates","volcano","Interior do vulcão","mine",5,"Caixas metálicas","Quebre caixas metálicas dentro da masmorra até encontrar cinco nozes."),
w("volcano-common-chest","volcano","Interior do vulcão","mine",1,"Baú comum","Encontre a noz que pode sair de um baú comum da masmorra."),
w("volcano-rare-chest","volcano","Interior do vulcão","mine",1,"Baú raro","Encontre a noz que pode sair de um baú raro da masmorra."),
w("volcano-forge-entry","volcano","Forja","bush",1,"Entrada da forja","Ao alcançar a forja, procure o arbusto próximo à entrada."),
w("volcano-forge-exit","volcano","Forja","bush",1,"Saída da forja","Procure o outro arbusto perto da saída da forja."),
w("south-cliff","south","Cais e penhasco","bush",1,"Arbusto no penhasco sul","Suba em direção ao Norte, vire imediatamente a leste e use a passagem escondida ao sul, atrás da árvore."),
w("south-pool","southeast","Poça e sereia","fish",1,"Poça em forma de estrela","Depois de liberar o resort, pesque na primeira vez na poça em forma de estrela-do-mar do Sudeste."),
w("south-star","southeast","Praia do resort","dig",1,"Estrelas amarelas","Ao liberar o resort, cave no centro do losango de estrelas-do-mar amarelas do Sudeste."),
w("south-mermaid","southeast","Poça e sereia","puzzle",5,"Sereia e blocos de flauta","Em dia chuvoso, após abrir o resort, coloque cinco blocos de flauta junto aos grupos de pedras; ajuste conforme pedras pequenas (1) e grandes (5) e passe da esquerda para a direita."),
w("pirate-darts","pirate","Caverna do pirata","puzzle",3,"Dardos dos piratas","Depois de abrir o resort, visite a caverna após 20h de um dia par sem chuva. Ganhe três rodadas de dardos para receber as três nozes."),
w("pirate-sand","pirate","Caverna do pirata","dig",1,"Areia entre barris","Na caverna do pirata, cave a porção de areia que fica entre os barris à direita da água.")
];
const bounded=(v,max)=>Math.min(max,Math.max(0,Math.trunc(Number(v)||0)));
export function normalizeWalnuts(raw,oldCount){
 const items={};let found=0;for(const w of walnuts){items[w.id]=bounded(raw?.items?.[w.id],w.max);found+=items[w.id]}
 return {items,unassigned:bounded(raw?.items?raw.unassigned:oldCount,130-found)};
}
export const walnutIdentified=s=>walnuts.reduce((sum,w)=>sum+s.items[w.id],0);
export const walnutTotal=s=>walnutIdentified(s)+s.unassigned;
export function setWalnut(s,id,value){
 const w=walnuts.find(w=>w.id===id);if(!w)return;
 const next=bounded(value,w.max),delta=next-s.items[id];s.items[id]=next;
 if(delta>0)s.unassigned=Math.max(0,s.unassigned-delta);
}
