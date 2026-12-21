// Dados factuais de Stardew Valley 1.6. Identificadores estáveis e textos próprios.
const item=(id,name,detail,source)=>({id,name,detail,source});
export const mastery=[
 item("cultivo","Cultivo","Foice de irídio; receita da Estátua das Bênçãos; acesso aos biscoitos dourados de animais.","🌱"),
 item("pesca","Pesca","Vara de irídio avançada; receita da Isca de Desafio; baús de pesca dourados.","🎣"),
 item("coleta","Coleta","Receitas de semente mística e totem de tesouro; caixas misteriosas douradas.","🌿"),
 item("mineracao","Mineração","Receitas do Alto-forno e da Estátua do Rei Anão; mais gemas nas pedras incrustadas.","⛏️"),
 item("combate","Combate","Receitas da Bigorna e Miniforja; novo espaço para amuletos do jogo.","⚔️")];
export const masteryThresholds=[0,10000,25000,45000,70000,100000];
export const books=[
 item("crab","A Arte dos Covos","Chance de obter produção dupla dos covos.","Festival da Lula ou Vendedor de Livros (ano 3+)"),
 item("diamond","Caçador de Diamantes","Possibilidade de diamante ao minerar pedras.","Anão do vulcão: 10 diamantes"),
 item("wind1","Caminho do Vento — Parte 1","Aumenta a velocidade de caminhada.","Vendedor de Livros"),
 item("wind2","Caminho do Vento — Parte 2","Aumenta novamente a velocidade.","Vendedor de Livros; após a parte 1"),
 item("animal","Catálogo de Animais","Permite usar a loja da Marnie quando ela está fora.","Rancho da Marnie, ano 2+"),
 item("price","Catálogo de Preço","Mostra preços de venda dos itens.","Vendedor de Livros"),
 item("horse","Cavalo: O Livro","Aumenta a velocidade do cavalo.","Vendedor de Livros"),
 item("monster","Compêndio de Monstros","Possibilidade de espólios em dobro.","Monstros ou Vendedor de Livros"),
 item("raccoon","Diário de Guaxinim","Mais sementes mistas ao cortar mato.","Segundo pedido dos guaxinins; outras fontes na Wiki"),
 item("jack","Jack seja ágil, Jack seja parrudo","+1 de defesa.","Pontos de artefato ou Vendedor de Livros"),
 item("sea","Joias do Mar","Baús de pesca podem conter ovas.","Baús de pesca ou Vendedor de Livros"),
 item("mystery","Livro de Mistérios","Aumenta a chance de encontrar caixas misteriosas.","Caixas misteriosas douradas"),
 item("dwarf","Manual de Segurança dos Anões","Reduz o dano de bombas ao personagem no jogo.","Loja do Anão ou Vendedor de Livros (ano 3+)"),
 item("cave","Mapeamento das Cavernas","Desconto na recuperação de itens pelo Marlon.","Caixa nos fundos da Guilda dos Aventureiros"),
 item("friend","Os Básicos da Amizade","Facilita o ganho de amizade.","Máquina de recompensas ou Vendedor de Livros"),
 item("alley","O Bufê do Beco","Melhora a chance de itens nas lixeiras da vila.","Lixeira dourada ou Vendedor de Livros (ano 3+)"),
 item("forest","O Segredo da Floresta","Chance de madeira em dobro ao cortar árvores.","Corte de árvores"),
 item("grass","O Perna de Cobra","Melhora o deslocamento em grama e cultivos.","Vendedor de Livros"),
 item("artifact","Tesouros Antigos: Guia de Avaliação","Aumenta o preço de venda de artefatos.","Tesouro de artefatos ou Vendedor de Livros (ano 3+)")];
export const powers=[
 item("forest","Magia da Floresta","Comunicação com Junimos.","Encontro com o Feiticeiro"),
 item("dwarf","Guia da Linguagem Anã","Permite conversar com anões.","Doar os quatro pergaminhos anões ao museu"),
 item("rusty","Chave Enferrujada","Abre os esgotos.","60 doações ao museu"),
 item("club","Cartão do Clube","Registro de item especial do inventário.",""),
 item("charm","Amuleto Especial","Aumenta a sorte diária do personagem.","Recado secreto 20"),
 item("skull","Chave de Caveira","Abre a Caverna da Caveira.","Piso 120 das minas"),
 item("lens","Lupa","Permite achar recados secretos.","Missão do mistério no inverno"),
 item("dark","Talismã das Trevas","Item de missão.","Covil dos insetos mutantes"),
 item("ink","Tinta Mágica","Item de missão do Feiticeiro.","Cabana da Bruxa"),
 item("bear","Conhecimento do Urso","Melhora o valor de duas frutas silvestres.","Recado secreto 23"),
 item("onion","Domínio das Cebolinhas","Aumenta o valor das cebolinhas.","Evento de oito corações de Jas e Vincent"),
 item("town","Chave da Vila","Amplia o acesso a edifícios.","Sala de Nozes do Sr. Qi: 20 gemas")];
const q=(id,name,days,gems,detail,objectives)=>({id,name,days,gems,detail,objectives:objectives.map(([label,max])=>({label,max}))});
export const qi=[
 q("crop","Plantas Qi",28,100,"Envie frutas Qi pela caixa de remessa durante o pedido.",[["Frutas enviadas",500]]),
 q("kart","Vamos jogar um jogo",7,20,"Desafio de pontuação no arcade Junimo Kart, modo infinito.",[["Pontos",50000]]),
 q("stones","Quatro Pedras Preciosas",28,40,"Deposite fragmentos prismáticos na caixa do Sr. Qi.",[["Fragmentos entregues",4]]),
 q("hungry","Desafio Faminto de Qi",7,25,"Alcance o piso 100 da Caverna da Caveira respeitando a regra especial do desafio virtual, conforme o painel do jogo.",[["Andar alcançado",100]]),
 q("cuisine","Cozinha Qi",14,25,"Envie itens culinários frescos, preparados depois de aceitar o pedido.",[["Ouros em pratos enviados",100000]]),
 q("kind","Bondade de Qi",7,40,"Entregue presentes amados pelos moradores.",[["Presentes entregues",50]]),
 q("family","Família Estendida",3,20,"Capture os cinco peixes lendários da missão.",["Srta. Tamboril","Peixe-gelo Jr.","Filho do Peixe-carmim","Carpa Radioativa","Lenda II"].map(n=>[n,1])),
 q("danger","Perigo nas Profundezas",7,50,"Alcance o fundo das minas na versão especial.",[["Andar alcançado",120]]),
 q("skull","Invasão na Caverna da Caveira",7,40,"Alcance o piso 100 na versão especial da caverna.",[["Andar alcançado",100]]),
 q("prism","Granja Prismática de Qi",14,35,"Entregue 100 itens elegíveis de cada cor na caixa de coleta.",["Vermelho","Laranja","Amarelo","Verde","Azul","Roxo"].map(n=>[n,100]))];
const b=(id,name,group,price,materials,days,detail,wiki,shared=null)=>({id,name,group,price,materials,days,detail,wiki,shared});
export const buildings=[
 b("coop","Galinheiro","Animais",4000,"300 madeira · 100 pedra",3,"4 animais","Coop"),
 b("big-coop","Galinheiro grande","Animais",10000,"400 madeira · 150 pedra",2,"Melhoria do galinheiro; 8 animais, incubadora","Coop"),
 b("deluxe-coop","Galinheiro de luxo","Animais",20000,"500 madeira · 200 pedra",2,"Melhoria do grande; 12 animais, alimentação automática","Coop"),
 b("barn","Celeiro","Animais",6000,"350 madeira · 150 pedra",3,"4 animais","Barn"),
 b("big-barn","Celeiro grande","Animais",12000,"450 madeira · 200 pedra",2,"Melhoria do celeiro; 8 animais","Barn"),
 b("deluxe-barn","Celeiro de luxo","Animais",25000,"550 madeira · 300 pedra",2,"Melhoria do grande; 12 animais, alimentação automática","Barn"),
 b("silo","Silo","Produção",100,"100 pedra · 10 argila · 5 barras de cobre",2,"Armazena feno","Silo"),
 b("pond","Lago de peixes","Produção",5000,"200 pedra · 5 algas marinhas · 5 algas verdes",2,"Criação de peixes","Fish_Pond"),
 b("mill","Moinho","Produção",2500,"150 madeira · 50 pedra · 4 tecidos",2,"Processamento de grãos","Mill"),
 b("shed","Galpão","Produção",15000,"300 madeira",2,"Espaço para máquinas e decoração","Shed"),
 b("big-shed","Galpão grande","Produção",20000,"550 madeira · 300 pedra",2,"Melhora o galpão existente","Shed"),
 b("slime","Criatório de gosmas","Animais",10000,"500 pedra · 10 quartzos refinados · 1 barra de irídio",2,"Criação de gosmas","Slime_Hutch"),
 b("stable","Estábulo","Infraestrutura",10000,"100 madeira de lei · 5 barras de ferro",2,"Inclui cavalo","Stable"),
 b("well","Poço","Infraestrutura",1000,"75 pedra",2,"Encher regador","Well"),
 b("cabin","Cabana","Infraestrutura",100,"Sem materiais",0,"Moradia para jogador convidado","Cabin"),
 b("shipping","Caixa de remessa extra","Infraestrutura",250,"150 madeira",0,"Caixa de envio adicional","Shipping_Bin"),
 b("pet","Tigela de animal extra","Infraestrutura",5000,"25 madeira de lei",0,"Espaço adicional para animal","Pet_Bowl"),
 b("greenhouse","Estufa","Especiais",null,"Conjuntos da despensa ou projeto Joja",null,"Reparo da estufa","Greenhouse"),
 b("junimo","Cabana de Junimos","Especiais",20000,"200 pedra · 9 carambolas · 100 fibra",0,"Feiticeiro; colheita por Junimos","Junimo_Hut"),
 b("earth","Obelisco da Terra","Especiais",500000,"10 barras de irídio · 10 cristais de terra",0,"Feiticeiro; montanhas","Earth_Obelisk",["obelisks","Obelisco da Terra"]),
 b("water","Obelisco da Água","Especiais",500000,"5 barras de irídio · 10 mariscos · 10 corais",0,"Feiticeiro; praia","Water_Obelisk",["obelisks","Obelisco da Água"]),
 b("desert","Obelisco do Deserto","Especiais",1000000,"20 barras de irídio · 10 cocos · 10 frutas de cacto",0,"Feiticeiro; deserto","Desert_Obelisk",["obelisks","Obelisco do Deserto"]),
 b("island","Obelisco da Ilha","Especiais",1000000,"10 barras de irídio · 10 dentes de dragão · 10 bananas",0,"Feiticeiro; Ilha Gengibre","Island_Obelisk",["obelisks","Obelisco da Ilha"]),
 b("clock","Relógio de Ouro","Especiais",10000000,"Sem materiais",0,"Feiticeiro; protege a fazenda da deterioração","Gold_Clock",["clock","Relógio de Ouro"])];
export const house=[
 b("house1","Casa — cozinha","Casa",10000,"450 madeira",3,"Primeira melhoria","Farmhouse"),
 b("house2","Casa — ampliação","Casa",65000,"100 madeira de lei",3,"Segunda melhoria","Farmhouse"),
 b("house3","Casa — porão","Casa",100000,"Sem materiais",3,"Terceira melhoria","Farmhouse")];
export const renovations=[
 b("crib","Retirar berço","Reformas",0,"Sem materiais",0,"Reversível","Farmhouse"),
 b("bedroom","Abrir quarto","Reformas",10000,"Sem materiais",0,"Reversível","Farmhouse"),
 b("south","Quarto sul","Reformas",30000,"Sem materiais",0,"Reversível","Farmhouse"),
 b("corner","Quarto de canto","Reformas",20000,"Sem materiais",0,"Reversível","Farmhouse"),
 b("dining","Sala de jantar","Reformas",150000,"Sem materiais",0,"Reversível","Farmhouse"),
 b("cubby","Nicho da entrada","Reformas",10000,"Sem materiais",0,"Reversível","Farmhouse"),
 b("attic","Sótão","Reformas",60000,"Sem materiais",0,"Reversível","Farmhouse"),
 b("cornerbig","Ampliar quarto de canto","Reformas",100000,"Sem materiais",0,"Requer quarto de canto","Farmhouse"),
 b("diningopen","Abrir sala de jantar","Reformas",10000,"Sem materiais",0,"Requer sala de jantar","Farmhouse")];
const a=(id,name,group,detail,platform=false)=>({id,name,group,detail,platform});
export const achievements=[
 a("greenhorn","Dedo verde","Economia","Ganhe 15.000g."),a("cowpoke","Vaqueiro","Economia","Ganhe 50.000g."),a("homesteader","Autossuficiência","Economia","Ganhe 250.000g."),a("millionaire","Milionário","Economia","Ganhe 1.000.000g."),a("legend","Lenda","Economia","Ganhe 10.000.000g."),
 a("museum","Coleção Completa","Coleções","Complete o museu."),a("newfriend","Um novo amigo","Amizade","Alcance 5 corações com uma pessoa."),a("bestfriends","Melhores amigos","Amizade","Alcance 10 corações com uma pessoa."),a("beloved","Amado Fazendeiro","Amizade","Alcance 10 corações com 8 pessoas."),a("cliques","Grupinhos","Amizade","Alcance 5 corações com 4 pessoas."),a("network","Rede de contatos","Amizade","Alcance 5 corações com 10 pessoas."),a("popular","Popular","Amizade","Alcance 5 corações com 20 pessoas."),
 a("cook","Cozinheiro","Coleções","Prepare 10 pratos diferentes."),a("sous","Vice-chefe","Coleções","Prepare 25 pratos diferentes."),a("gourmet","Chefe gourmet","Coleções","Prepare todas as receitas."),
 a("moving","Subindo de vida","Fazenda","Faça a primeira melhoria da casa."),a("living","Grande vida","Fazenda","Faça a segunda melhoria da casa."),
 a("diy","Faça você mesmo","Coleções","Fabrique 15 itens diferentes."),a("artisan","Artesão","Coleções","Fabrique 30 itens diferentes."),a("craft","Mestre do Artesanato","Coleções","Fabrique todos os itens exigidos."),
 a("fisher","Pescador","Coleções","Capture 10 tipos de peixe."),a("mariner","Velho marinheiro","Coleções","Capture 24 tipos de peixe."),a("angler","Velho pescador","Coleções","Complete a coleção de pesca."),a("mother","Deus pescador","Coleções","Capture 100 peixes ao todo."),
 a("treasure","Cova do tesouro","Coleções","Doe 40 itens distintos ao museu."),a("gofer","Autônomo","Missões","Complete 10 pedidos de ajuda."),a("bighelp","Uma grande ajuda","Missões","Complete 40 pedidos de ajuda."),
 a("poly","Policultura","Fazenda","Envie 15 de cada um dos 28 cultivos exigidos."),a("mono","Monocultura","Fazenda","Envie 300 de um cultivo elegível."),a("shipment","Envio completo","Coleções","Envie cada item da coleção de remessa."),
 a("prairie","Rei da Pradaria","Exploração","Vença o arcade Jornada do Rei da Pradaria."),a("bottom","No Fundo","Exploração","Chegue ao piso 120 das minas."),a("local","Lenda Local","Missões","Restaure o Centro Comunitário."),a("joja","Joja Co. Membro do Ano","Missões","Conclua os projetos de desenvolvimento Joja."),
 a("stardrops","Mistério das Frutas-estrela","Coleções","Obtenha as sete frutas-estrela.",true),a("fullhouse","Casa Cheia","Fazenda","Tenha a família exigida pelo jogo.",true),a("talent","Talento Único","Habilidades","Alcance nível 10 em uma habilidade.",true),a("five","Mestre das Cinco Técnicas","Habilidades","Alcance nível 10 nas cinco habilidades.",true),a("protector","Protetor do Vale","Exploração","Conclua todas as metas de monstros.",true),a("fector","Desafio do Fector","Exploração","Vença o arcade Rei da Pradaria sem perder uma vida virtual.",true),
 a("shore","Uma Praia Distante","Exploração","Chegue à Ilha Gengibre."),a("read","Estudioso","Coleções","Leia os 19 livros de poder."),a("movie","Dois Joinhas","Exploração","Assista a um filme."),a("ribbon","Fita Azul","Exploração","Vença a competição da Feira do Vale."),a("soup","Uma Sopa Inesquecível","Exploração","Agrade o governador no luau."),a("neighbors","Boa Vizinhança","Missões","Ajude a família de guaxinins a crescer."),a("deep","Perigo nas Profundezas","Exploração","Chegue ao fundo das minas perigosas."),a("infinite","Poder Infinito","Exploração","Obtenha uma arma do Infinito no jogo."),a("perfect","Perfeição","Exploração","Chegue ao cume.")];
export const int=(n,max)=>Math.min(max,Math.max(0,Math.trunc(Number(n)||0)));
const selected=(x,items)=>Array.isArray(x)?[...new Set(x.filter(id=>items.some(y=>y.id===id)))]:[];
export function normalizeExtras(raw){
 const masteries=selected(raw?.masteries,mastery);
 const xp=Math.max(masteryThresholds[masteries.length],int(raw?.masteryXP,100000));
 return {masteries,masteryXP:xp,books:selected(raw?.books,books),powers:selected(raw?.powers,powers),achievements:selected(raw?.achievements,achievements),house:int(raw?.house,3),renovations:selected(raw?.renovations,renovations),buildings:Object.fromEntries(buildings.filter(b=>!b.shared).map(b=>[b.id,int(raw?.buildings?.[b.id],b.id==="greenhouse"?1:999)])),qi:Object.fromEntries(qi.map(q=>[q.id,{attempt:q.objectives.map((o,i)=>int(raw?.qi?.[q.id]?.attempt?.[i],o.max)),completed:int(raw?.qi?.[q.id]?.completed,9999)}]))};
}
export const qiReady=(q,record)=>q.objectives.every((o,i)=>record.attempt[i]>=o.max);
export const qiRegister=(q,record)=>{if(!qiReady(q,record)||record.completed>=9999)return false;record.completed++;record.attempt=q.objectives.map(()=>0);return true};
