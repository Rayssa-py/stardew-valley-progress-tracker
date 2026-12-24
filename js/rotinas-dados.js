import {dualText} from "./guias-en.js?v=28";
import {specialSchedule,scenariosFor,specialEN} from "./rotinas-especiais.js?v=1";
import {localText,translate,language} from "./idioma.js?v=28";
const st=(v,lang=language())=>lang==="en"?(specialEN[v]??translate(v,"en")):v;
// Rotinas típicas diurnas. Horas do relógio do jogo; não representam GPS em tempo real.
const s=(home,base,notes,seasons={})=>({home,base,notes,seasons});
export const schedules={
Abigail:s("Armazém do Pierre","09:00 Cozinha;10:30 Armazém;13:30 Ponte perto do Joja;16:30 Casa","Quarta-feira pode visitar o cemitério; chuva e eventos de amizade mudam a rotina.",{summer:"09:00 Cozinha;11:00 Ferrovia;13:00 Plataforma;15:00 Lago da montanha;17:30 Casa",fall:"09:00 Cozinha;10:30 Armazém;14:20 Ponto de ônibus;17:00 Casa",winter:"09:00 Cozinha;10:30 Carpintaria;14:30 Casa"}),
Alex:s("Casa de George e Evelyn","08:00 Árvore perto de casa;13:00 Quarto;16:00 Canil;18:30 Casa","Na chuva, costuma ficar em casa. Amizade e casamento alteram a rotina.",{summer:"07:50 Praia;12:00 Barraca de sorvete;17:00 Casa",winter:"08:00 Quarto;09:00 Spa;15:00 Casa;18:00 Canil;19:30 Casa"}),
Elliott:s("Cabana da praia","08:00 Cabana;12:00 Praia ao sul da casa;13:30 Cabana;15:00 Ponte da praia;18:00 Casa","Em dias chuvosos costuma ficar na cabana. Visitas à cidade variam por dia e amizade.",{summer:"08:00 Cabana;11:30 Floresta ao sul da cabana de Leah;18:00 Casa",fall:"08:00 Cabana;11:30 Biblioteca;17:30 Casa",winter:"08:00 Cabana;11:30 Biblioteca;17:30 Casa"}),
Emily:s("Casa de Emily e Haley","09:00 Quarto;12:00 Sala;15:30 Sai para o Saloon;00:30 Volta para casa","Terça-feira sem chuva: aula de exercícios no Armazém do Pierre. Trabalha no Saloon à tarde."),
Haley:s("Casa de Emily e Haley","09:00 Quarto;11:00 Sai de casa;12:20 Fonte a oeste do Centro Comunitário;16:30 Casa","Com chuva costuma ficar em casa.",{summer:"09:00 Quarto;10:30 Sai para a praia;11:50 Praia;14:30 Barraca de sorvete;17:00 Casa",winter:"10:30 Quarto;12:00 Cozinha;16:00 Quarto;19:00 Sala"}),
Harvey:s("Clínica","07:00 Quarto;08:30 Balcão da clínica;12:00 Parque perto da praça;17:30 Clínica","Terças e quintas: permanece na clínica atendendo pacientes. Chuva altera a saída.",{summer:"07:00 Clínica;08:30 Balcão;12:00 Fonte perto do Centro Comunitário;17:30 Clínica",fall:"07:00 Clínica;08:30 Balcão;12:00 Árvore a oeste da ponte da praia;17:30 Clínica",winter:"08:00 Quarto;08:40 Balcão;12:00 Quarto;17:50 Saloon;22:00 Casa"}),
Leah:s("Cabana na Floresta Cinzaseiva","09:00 Cabana;12:00 Rio ao sudoeste;15:00 Píer do lago da floresta;18:30 Oeste do lago;19:30 Cabana","Segunda-feira costuma visitar Pierre. Chuva: cabana ou Saloon.",{summer:"09:00 Cabana;12:00 Praia;19:00 Cabana",fall:"09:00 Cabana;12:00 Rio acima do ferreiro;19:00 Cabana",winter:"09:00 Cabana;12:00 Pintura em casa;16:00 Saloon;23:40 Casa"}),
Maru:s("Carpintaria","09:00 Quarto;10:20 Laboratório;14:00 Sai de casa;15:00 Banco a leste do Centro Comunitário;18:00 Casa","Terças e quintas: trabalha na clínica de Harvey.",{summer:"09:00 Quarto;10:20 Laboratório;14:40 Lago a leste da casa;19:00 Casa",winter:"09:00 Quarto;10:20 Laboratório;14:40 Banco da cidade;18:00 Casa"}),
Penny:s("Trailer","08:00 Cemitério;12:30 Trailer;16:00 Banco perto do Saloon;18:40 Casa","Terças, quartas e sextas: ensina Jas e Vincent no museu. Sábado costuma ir ao parquinho. Rotina de primavera como referência; outras estações e chuva podem alterar os locais."),
Sam:s("Casa de Jodi","10:00 Quarto;10:40 Guitarra em casa;13:40 Perto da mansão do prefeito;18:30 Casa","Segundas e quartas: trabalha no Joja; após o fechamento, visita o museu.",{summer:"10:00 Quarto;10:40 Casa;13:40 Praia;19:00 Casa",fall:"10:00 Quarto;13:20 Floresta perto da cabana de Leah;19:00 Casa",winter:"10:00 Quarto;13:20 Saloon;19:00 Casa"}),
Sebastian:s("Carpintaria, porão","09:00 Quarto;10:30 Computador;15:00 Cozinha;15:30 Quarto;18:30 Sai para lago da montanha","Sextas: costuma encontrar Sam no Saloon. Chuva e amizade mudam as saídas.",{fall:"09:00 Quarto;10:30 Computador;12:00 Lago da montanha;14:00 Entrada das minas;15:30 Lago perto da ponte"}),
Shane:s("Rancho da Marnie","07:10 Sai para o Joja;17:00 Sai para o Saloon;23:10 Volta ao rancho","Após fechar o Joja: 09:00 cozinha do rancho, 11:00 quarto, 12:00 lareira, 14:00 Saloon, 23:00 rancho. Sábado: Pierre ao meio-dia e Saloon às 17:00; domingo: rancho e Saloon às 18:00."),
Caroline:s("Armazém do Pierre","08:00 Cozinha;10:00 Jardim de chá;12:00 Armazém;13:30 Praça perto de Jodi;16:00 Sala;21:00 Quarto","Terças: aula de exercícios. Chuva pode mantê-la em casa."),
Clint:s("Ferreiro","09:00 Balcão;17:00 Bigorna;19:00 Sai da oficina;20:20 Saloon;00:00 Casa","Depois da restauração do Centro, a sexta-feira pode ser diferente."),
Demetrius:s("Carpintaria","07:50 Cozinha;11:00 Laboratório;14:30 Fora da garagem;15:30 Penhasco a sudeste da casa;19:00 Casa","Chuva e dias de eventos podem alterar a pesquisa.",{summer:"07:50 Cozinha;11:00 Fonte do Centro Comunitário;19:00 Casa",fall:"07:50 Cozinha;11:00 Norte do lago da montanha;19:00 Casa",winter:"07:50 Laboratório;11:00 Microscópio;15:00 Balcão da carpintaria;15:40 Laboratório;18:00 Cozinha"}),
Dwarf:s("Entrada das minas","06:00 Entrada das minas, passagem leste","Desbloqueie a passagem das minas; para conversar, doe os quatro pergaminhos anões ao museu."),
Evelyn:s("Casa de George e Evelyn","08:00 Cozinha;10:40 Sala;12:10 Cozinha;13:00 Flores perto da praça;16:30 Cozinha;19:00 Sala","Em dias chuvosos fica em casa."),
George:s("Casa de George e Evelyn","06:30 Sala com TV;12:00 Mesa da cozinha;15:00 Sala com TV;20:00 Quarto","Consultas na clínica e festivais podem mudar a rotina."),
Gus:s("Saloon Fruta Estelar","08:00 Quarto;12:00 Balcão do Saloon;16:30 Balcão;00:00 Quarto","Eventos, visitas ao armazém e à Ilha Gengibre podem mudar a rotina."),
Jas:s("Rancho da Marnie","09:00 Quarto;11:00 Árvore a oeste do rancho;15:00 Entrada do rancho;19:00 Quarto","Terças, quartas e sextas: aulas no museu com Penny e Vincent."),
Jodi:s("Casa de Jodi","09:00 Cozinha;11:30 Sala;13:30 Praça;16:00 Casa;16:30 Cozinha;19:30 Sala","Terças: exercícios no Armazém do Pierre."),
Kent:s("Casa de Jodi","07:00 Árvore entre esgoto e ponte da praia;10:30 Sala;14:00 Árvore ao norte da casa;17:00 Entrada;19:00 Cozinha;21:00 Frente da casa;23:00 Casa","Chega ao vale no segundo ano. Não está disponível no primeiro."),
Krobus:s("Esgotos","06:00 Esgotos, em seu balcão","Acesso pela chave enferrujada obtida após 60 doações ao museu; se morar com o jogador, a rotina muda."),
Leo:s("Ilha Gengibre, cabana","09:00 Cabana;10:30 Fora da cabana;12:00 Cais ao sul da ilha;15:00 Norte da ilha, a oeste do vulcão;20:00 Cabana","Com seis corações pode mudar para a casa na árvore da montanha, com outra rotina; alguns dias retorna à ilha."),
Lewis:s("Mansão do prefeito","08:30 Cozinha;10:10 Jardim;11:40 Praça;12:30 Árvore perto da clínica;14:00 Quadro do Armazém do Pierre","Em outros dias verifica estabelecimentos da vila; confira a ficha para dias específicos."),
Linus:s("Tenda na montanha","06:00 Tenda;06:30 Arbusto a oeste;07:00 Fogueira;09:30 Oeste do lago;14:00 Fogueira;19:00 Tenda","Chuva: permanece sobretudo dentro ou perto da tenda.",{summer:"06:30 Penhasco a leste da tenda;09:40 Oeste do lago, perto da cerca;13:00 Oeste do lago;16:00 Fogueira;20:20 Tenda",fall:"07:40 Fogueira;09:00 Leste do spa;14:00 Oeste do lago;18:00 Tenda",winter:"06:00 Tenda;11:00 Fogueira;14:00 Entrada do spa;18:00 Tenda"}),
Marnie:s("Rancho","06:00 Quarto;09:00 Balcão;16:00 Quarto;17:00 Saloon;23:00 Rancho","Segundas e terças: normalmente não atende no balcão; terça participa de exercícios em Pierre."),
Pam:s("Trailer","08:00 Trailer;12:00 Joja;16:00 Saloon;00:00 Trailer","Com ônibus reparado: 08:00 trailer, 08:30 sai, 10:00 ponto de ônibus, 17:00 Saloon."),
Pierre:s("Armazém do Pierre","06:00 Balcão;07:00 Corredores;08:30 Balcão;17:00 Corredores;19:00 Cozinha;21:00 Quarto","Quarta-feira: loja fechada antes de restaurar o Centro Comunitário."),
Robin:s("Carpintaria","06:00 Quarto;08:00 Balcão;17:00 Montanha;19:30 Quarto;21:00 Casa","Terças: exercícios no Armazém do Pierre; sextas: Saloon. Obras na fazenda substituem a rotina."),
Sandy:s("Oásis, deserto","09:00 Oásis, balcão;23:50 Oásis","É necessário liberar o deserto. Em 15 de outono (aniversário), tem rotina diferente com Emily."),
Vincent:s("Casa de Jodi","09:00 Casa;11:00 Casa;14:00 Praça;17:00 Volta para casa;19:00 Casa;22:00 Quarto","Terças, quartas e sextas: aulas no museu com Penny e Jas."),
Willy:s("Peixaria","06:10 Pesca do lado de fora da loja;08:50 Volta à loja;09:00 Balcão;17:00 Praia;22:00 Casa","Sábados pode sair para pescar. Festivais e visitas à ilha alteram os horários."),
Wizard:s("Torre do Feiticeiro","06:00 Torre;23:00 Fim do acesso habitual","Acesso inicial após a carta do Feiticeiro; algumas missões e festivais mudam a disponibilidade.")
};
const weekly={
 Emily:{tue:"09:00 Quarto;10:20 Sai para Pierre;11:00 Armazém do Pierre;13:00 Exercícios;16:00 Sai do armazém;16:50 Saloon;00:30 Volta para casa"},
 Penny:{tue:"09:00 Sai do trailer para o museu;10:00 Museu e biblioteca",wed:"09:00 Sai do trailer para o museu;10:00 Museu e biblioteca",fri:"09:00 Sai do trailer para o museu;10:00 Museu e biblioteca"},
 Robin:{tue:"13:00 Aula de exercícios em Pierre;16:00 Fim da aula"},
 Caroline:{tue:"13:00 Aula de exercícios em Pierre;16:00 Fim da aula"},
 Jodi:{tue:"13:00 Aula de exercícios em Pierre;16:00 Fim da aula"},
 Marnie:{tue:"13:00 Aula de exercícios em Pierre;16:00 Fim da aula"},
 Jas:{tue:"10:00 Museu e biblioteca",wed:"10:00 Museu e biblioteca",fri:"10:00 Museu e biblioteca"},
 Vincent:{tue:"10:00 Museu e biblioteca",wed:"10:00 Museu e biblioteca",fri:"10:00 Museu e biblioteca"}
};
const rainy={Alex:"Casa de George e Evelyn",Haley:"Casa de Haley e Emily",Elliott:"Cabana da praia",Evelyn:"Casa de George e Evelyn",Linus:"Tenda e arredores"};
// Consultas com datas registradas na Wiki da clínica; os horários incluem deslocamento.
const clinicDates={
 spring:{2:{Evelyn:"10:30–16:00"},4:{Abigail:"12:30–16:00"},9:{Willy:"10:10–16:00"},11:{Vincent:"11:30–16:00",Jodi:"11:30–16:00"},16:{Leah:"10:30–16:00"},18:{Jodi:"11:30–16:00"},23:{George:"10:30–16:00",Evelyn:"10:40–16:10"},25:{Pam:"11:30–16:00"}},
 summer:{2:{Evelyn:"10:30–16:00"},4:{Sebastian:"10:00–16:00"},9:{Elliott:"10:30–16:00"},16:{Alex:"10:30–16:00"},18:{Robin:"08:00–16:00"},23:{George:"10:30–16:00",Evelyn:"10:40–16:10"},25:{Demetrius:"08:20–16:00"}},
 fall:{2:{Evelyn:"10:30–16:00"},4:{Gus:"10:30–16:00"},9:{Lewis:"10:30–16:00"},11:{Sam:"11:30–16:00"},18:{Marnie:"10:30–16:00"},23:{George:"10:30–16:00",Evelyn:"10:40–16:10"},25:{Caroline:"12:00–16:00"}},
 winter:{2:{Evelyn:"10:30–16:00"},4:{Penny:"11:30–16:00"},9:{Haley:"10:30–16:00"},11:{Emily:"10:30–16:00"},16:{Clint:"10:30–16:00"},18:{Jas:"10:30–16:00",Marnie:"10:40–16:00"},23:{George:"10:30–16:00",Evelyn:"11:00–16:00"}}
};
const festivals={spring:{13:"Festival do Ovo",24:"Dança das Flores"},summer:{11:"Luau",28:"Dança das Medusas-da-Lua"},fall:{16:"Feira do Vale",27:"Véspera dos Espíritos"},winter:{8:"Festival do Gelo",25:"Festa da Estrela Invernal"}};
const week=["mon","tue","wed","thu","fri","sat","sun"];
const clinicWork="07:30 Consultório da clínica;12:50 Sala de espera;13:30 Consultório;16:30 Balcão;18:00 Quarto;23:00 Descansa";
weekly.Harvey={tue:clinicWork,thu:clinicWork,fri:"07:00 Quarto;08:30 Balcão;12:00 Armazém do Pierre;15:00 Quarto;22:00 Descansa",sat:"08:30 Sai para o museu;15:00 Sai do museu rumo à clínica"};
weekly.Robin.tue="06:00 Quarto;09:30 Vai para Pierre;13:00 Exercícios;16:00 Conversa com as amigas;18:00 Sai para casa;19:30 Quarto;21:00 Descansa";
weekly.Maru={tue:"09:00–15:00 Clínica (horário de abertura)",thu:"09:00–15:00 Clínica (horário de abertura)"};
// Exceções verificadas nas fichas individuais da Wiki. Não pressupõem desbloqueios.
const rainAlternatives={Sebastian:[
 "09:00 Quarto;10:30 Sai para a praia;13:30 Cais longo da praia;17:00 Sai para casa;19:40 Casa",
 "09:00 Quarto;10:30 Computador;15:00 Sai para o Saloon;17:20 Sala de jogos do Saloon;21:10 Volta para casa"
]};
// Conditional excerpts, not a full route simulator: see each villager's Wiki schedule.
const restoredFriday="08:50 Sai para a sala da caldeira do Centro Comunitário;17:00 Sai para o Saloon;00:00 Casa";
const repairedBus="08:00 Trailer;08:30 Sai para o ponto de ônibus;10:00 Ponto de ônibus;17:00 Sai para o Saloon;00:00 Sai para casa";
const closedJoja="09:00 Cozinha do rancho;11:00 Quarto;12:00 Lareira;14:00 Sai para o Saloon;23:00 Rancho";
const leahRain="09:00 Escultura na cabana;12:00 Pintura em casa;14:00 Estante da cabana;16:00 Sai para o Saloon;23:40 Casa";
weekly.Leah={mon:"09:00 Escultura na cabana;11:00 Armazém do Pierre;17:00 Cabana;22:00 Mesa da cabana;00:00 Descansa"};
const weeklyHints={Abigail:{wed:"Pode visitar o cemitério; depende de estação e amizade."},Sam:{mon:"Trabalho no Joja ou museu, conforme a situação do Centro.",wed:"Trabalho no Joja ou museu, conforme a situação do Centro."},Sebastian:{fri:"Encontro com Sam no Saloon."},Marnie:{mon:"O balcão normalmente não funciona às segundas.",tue:"Exercícios em Pierre."},Pierre:{wed:"Loja fechada até restaurar o Centro Comunitário."},Willy:{sat:"Pode sair para pescar, em vez de atender na loja."},Robin:{fri:"Carpintaria fecha mais cedo; visita ao Saloon."}};
export const specialResidents=[
 {id:"Birdie",name:"Passarinha",home:"Oeste da Ilha Gengibre",notes:"Perto da cabana na praia; o encontro depende de acesso à ilha e clima.",hours:"Diurno · sem hora garantida"},
 {id:"Bouncer",name:"Segurança",home:"Oásis, deserto",notes:"Habitante de encontro especial, sem amizade.",hours:"Não há agenda de amizade"},
 {id:"Fizz",name:"Fizz",home:"Caverna de cogumelos da Ilha Gengibre",notes:"Aparece após o progresso necessário e a carta de convite.",hours:"Após desbloqueio"},
 {id:"Gil",name:"Gil",home:"Guilda dos Aventureiros",notes:"Atende a partir do desbloqueio da Guilda.",hours:"14:00–02:00 · Guilda"},
 {id:"Governor",name:"Governador",home:"Visita ao Vale",notes:"Encontro no Luau, dia 11 do verão.",hours:"Durante o festival"},
 {id:"Grandpa",name:"Avô",home:"Fazenda",notes:"Aparece em cenas e na avaliação do terceiro ano.",hours:"Eventos específicos"},
 {id:"Gunther",name:"Gunther",home:"Museu da vila",notes:"Aceita doações, não presentes de amizade.",hours:"08:00–18:00 · Museu"},
 {id:"Henchman",name:"Ajudante",home:"Pântano da Bruxa",notes:"Encontro condicionado à missão correspondente.",hours:"Sem horário regular"},
 {id:"Marlon",name:"Marlon",home:"Guilda dos Aventureiros",notes:"Horário normal de abertura da Guilda, com exceções de eventos.",hours:"14:00–02:00 · Guilda"},
 {id:"Morris",name:"Morris",home:"Mercado Joja",notes:"Disponível enquanto a loja estiver aberta no save.",hours:"Durante o funcionamento do Joja"},
 {id:"Mr._Qi",name:"Sr. Qi",home:"Sala de Nozes da Ilha Gengibre",notes:"Acesso condicionado ao progresso da ilha.",hours:"Após desbloqueio"},
 {id:"Professor_Snail",name:"Professor Caracol",home:"Tenda de pesquisa na Ilha",notes:"Após resgate, fica no escritório de campo.",hours:"Após resgate"}
];
export function resolveSchedule(id,{season="spring",weekday="typical",weather="normal",day=0,year=0,center="unknown",bus="unknown",joja="unknown",scenario="regular"}={}){
 const data=schedules[id];if(!data)return null;
 if(day>=1&&day<=28)weekday=week[(day-1)%7];
 if(id==="Kent"&&year===1)return {route:"—     Ainda não chegou ao Vale",label:"Indisponível no primeiro ano",note:data.notes};
 const festival=festivals[season]?.[day];
 if(festival)return {route:"—     "+festival+" · consulte a programação do evento",label:"Dia de festival: rotina normal não garantida",note:data.notes};
 const ctx={season,weekday,weather,day,year,bus,scenario};
 // Explicit confirmed exceptions and green rain may change ordinary appointments.
 if(weather==="green"||["construction","roommate","vendor","married"].includes(scenario)){
  const special=specialSchedule(id,ctx);if(special)return special;
 }
 const clinic=clinicDates[season]?.[day]?.[id];
 if(clinic)return {route:"—     "+clinic+" · deslocamento e consulta na clínica",label:"Consulta marcada no calendário (intervalo aproximado)",note:data.notes};
 const special=specialSchedule(id,ctx);if(special)return special;
 let conditionNote="";
 const conditionRoutes=[];
 let conditionRoute=null;
 if(id==="Clint"&&weekday==="fri"&&weather==="normal"){
  if(center==="yes")conditionRoute=restoredFriday;
  if(center==="unknown"){conditionRoutes.push(restoredFriday);conditionNote="Alternativa: Centro Comunitário restaurado."}
 }
 if(id==="Pam"&&weather==="normal"){
  if(bus==="yes")conditionRoute=repairedBus;
  if(bus==="unknown"){conditionRoutes.push(repairedBus);conditionNote="Alternativa: ônibus reparado."}
 }
 if(id==="Shane"&&(weather==="rain"||weather==="normal"&&["mon","tue","wed","thu","fri"].includes(weekday))){
  if(joja==="closed")conditionRoute=closedJoja;
  if(joja==="unknown"){conditionRoutes.push(closedJoja);conditionNote="Alternativa: Joja fechado."}
 }
 if(id==="Pierre"&&weekday==="wed"){
  conditionNote=center==="yes"?"Loja aberta das 09:00 às 17:00 após a restauração.":center==="no"?"Loja fechada antes da restauração.":"Loja fecha às quartas antes da restauração e abre depois.";
 }
 if(id==="Leah"&&weather==="rain")conditionRoute=leahRain;
 const variant=conditionRoute||(weather==="normal"?weekly[id]?.[weekday]:null),rain=weather==="rain"?rainy[id]:null;
 const hint=id==="Pierre"&&weekday==="wed"?null:weeklyHints[id]?.[weekday];
 const alternativeRain=weather==="rain"?rainAlternatives[id]:null;
 const route=alternativeRain?alternativeRain[0]:rain?"—     "+rain:variant||data.seasons[season]||data.base;
 const label=conditionRoute?"Trechos da rotina conforme os desbloqueios e clima":rain?"Local provável em dia chuvoso (sem horário exato)":variant?"Trechos registrados da rotina semanal":weather==="rain"||weekday!=="typical"?"Sem rotina específica registrada para esta condição; abaixo, referência geral.":data.seasons[season]||season==="spring"?"Rotina típica da estação":"Rotina de referência; confirme as variações da estação na Wiki.";
 const marketHint=({Marnie:weekday==="mon"||weekday==="tue"?"Rancho: o balcão normalmente fecha na segunda e terça; chuva, livros de poder e eventos podem mudar a disponibilidade.":"",Robin:weekday==="fri"?"Na sexta a carpintaria fecha mais cedo.":"",Willy:weekday==="sat"?(weather==="rain"?"Em sábado chuvoso a peixaria costuma funcionar; eventos podem mudar o horário.":"Em sábado sem chuva, Willy costuma pescar e a loja pode ficar fechada."):""})[id];
 const eventHint=(season==="spring"&&day>=15&&day<=17)?"Festival do Deserto, se o ônibus estiver disponível.":(season==="winter"&&day>=15&&day<=17)?"Mercado Noturno: alguns horários podem variar.":"";
 return {route,label:alternativeRain?"Duas rotinas possíveis em dia chuvoso; confirme no jogo":label,note:[data.notes,hint,marketHint,eventHint,conditionNote].filter(Boolean).join(" "),noteParts:[data.notes,hint,marketHint,eventHint,conditionNote].filter(Boolean),alternatives:[...(alternativeRain?.slice(1)||[]),...conditionRoutes]};
}
export function mountSchedules({wiki,getDate}){
 const dialog=document.getElementById("schedule-dialog"),season=document.getElementById("schedule-season"),body=document.getElementById("schedule-body");
 let active;const weekday=document.getElementById("schedule-weekday"),weather=document.getElementById("schedule-weather"),day=document.getElementById("schedule-day"),year=document.getElementById("schedule-year");
 const draw=()=>{
  if(!active)return;
  const data=schedules[active.id],extra=specialResidents.find(v=>v.id===active.id);
  if(!data&&!extra)return;
  document.getElementById("schedule-title").textContent=(language()==="en"?"Schedules and locations: ":"Horários e locais: ")+translate(active.name);
  document.getElementById("schedule-home").textContent=(language()==="en"?"Usual location: ":"Local habitual: ")+translate((data||extra).home);
  document.getElementById("schedule-source").href=data?wiki(active.id):"https://stardewvalleywiki.com/"+extra.id;
  document.getElementById("schedule-filters").hidden=!data;
  const center=document.getElementById("schedule-center"),bus=document.getElementById("schedule-bus"),joja=document.getElementById("schedule-joja");
  const scenario=document.getElementById("schedule-scenario");
  const selectedDay=Number(day.value);weekday.disabled=selectedDay>=1&&selectedDay<=28;
  if(weekday.disabled)weekday.value=week[(selectedDay-1)%7];
  const result=data?resolveSchedule(active.id,{season:season.value,weekday:weekday.value,weather:weather.value,day:selectedDay,year:Number(year.value),center:center.value,bus:bus.value,joja:joja.value,scenario:scenario.value}):{route:"—     "+extra.hours,label:"Disponibilidade habitual",note:extra.notes};
  document.getElementById("schedule-event").hidden=!result.eventPage;if(result.eventPage)document.getElementById("schedule-event").href="https://stardewvalleywiki.com/"+result.eventPage;
  document.getElementById("schedule-notes").textContent=(result.noteParts||[result.note]).map(x=>st(x)).join(" ");
  body.replaceChildren();
  for(const entry of [result.route,...(result.alternatives||[]).map((r,i)=>"—     "+(language()==="en"?"Alternative ":"Alternativa ")+(i+2)+";"+r)].join(";").split(";")){const row=document.createElement("li"),time=document.createElement("strong"),place=document.createElement("span");const parts=entry.match(/^(\d\d:\d\d(?:–\d\d:\d\d)?|—)\s+(.*)$/);time.textContent=parts?.[1]||"—";dualText(place,parts?.[2]||entry,st(parts?.[2]||entry,"en"));row.append(time,place);body.append(row)}
  dualText(document.getElementById("schedule-reference"),result.label,st(result.label,"en"));
 };
 document.getElementById("nav-language")?.addEventListener("change",draw);
 for(const e of [season,weekday,weather,day,year,...["schedule-center","schedule-bus","schedule-joja","schedule-scenario"].map(id=>document.getElementById(id))])e.addEventListener("change",draw);
 document.getElementById("schedule-close").addEventListener("click",()=>dialog.close());
 function open(v){active=v;const select=document.getElementById("schedule-scenario");select.replaceChildren();for(const id of scenariosFor(v.id)){const labels={regular:"Rotina habitual / não informado",married:"Casamento no jogo",construction:"Obra na fazenda confirmada",moved:"Leo já mora na montanha",roommate:"Krobus mora na fazenda",lowFriendship:"Nenhum jogador tem 6 corações com a dupla indicada",resort:"Visita ao resort confirmada no jogo",vendor:"Vendedor do Festival do Deserto confirmado"};const o=document.createElement("option");o.value=id;dualText(o,labels[id],st(labels[id],"en"));select.append(o)}select.value="regular";for(const id of ["schedule-center","schedule-bus","schedule-joja"])document.getElementById(id).value="unknown";const date=getDate?.();if(date){season.value=({Primavera:"spring",Verão:"summer",Outono:"fall",Inverno:"winter"})[date.season]||"spring";day.value=date.day;year.value=date.year}draw();dialog.showModal()}
 const residents=document.getElementById("special-residents");
 if(residents)for(const v of specialResidents){const card=document.createElement("article");card.className="exp-card";const h=document.createElement("h3");localText(h,v.name);const p=document.createElement("p");localText(p,v.home);const b=document.createElement("button");b.type="button";b.className="secondary";localText(b,"Horários e locais →");b.addEventListener("click",()=>open(v));card.append(h,p,b);residents.append(card)}
 return {open};
}
