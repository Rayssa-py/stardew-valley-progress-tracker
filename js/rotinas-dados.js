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
export function mountSchedules({wiki}){
 const dialog=document.getElementById("schedule-dialog"),season=document.getElementById("schedule-season"),body=document.getElementById("schedule-body");
 let active;const weekday=document.getElementById("schedule-weekday"),weather=document.getElementById("schedule-weather");
 function draw(){
  if(!active)return;const data=schedules[active.id];
  document.getElementById("schedule-title").textContent="Horários e locais: "+active.name;
  document.getElementById("schedule-home").textContent="Residência: "+data.home;
  document.getElementById("schedule-notes").textContent=data.notes;
  document.getElementById("schedule-source").href=wiki(active.id);
  const variant=weather.value==="normal"?weekly[active.id]?.[weekday.value]:null;const rain=weather.value==="rain"?rainy[active.id]:null;const route=rain?"—     "+rain:variant||data.seasons[season.value]||data.base;
  body.replaceChildren();
  for(const entry of route.split(";")){const row=document.createElement("li"),time=document.createElement("strong"),place=document.createElement("span");time.textContent=entry.slice(0,5);place.textContent=entry.slice(6);row.append(time,place);body.append(row)}
  document.getElementById("schedule-reference").textContent=rain?"Local provável em dia chuvoso (sem horário exato)":variant?"Trechos confirmados da rotina semanal":weather.value==="rain"||weekday.value!=="typical"?"Sem rotina específica registrada para esta condição; abaixo, referência geral.":data.seasons[season.value]||season.value==="spring"?"Rotina típica da estação":"Rotina de referência; confirme as variações da estação na Wiki.";
 }
 season.addEventListener("change",draw);weekday.addEventListener("change",draw);weather.addEventListener("change",draw);document.getElementById("schedule-close").addEventListener("click",()=>dialog.close());
 return {open(v){active=v;draw();dialog.showModal()}};
}
