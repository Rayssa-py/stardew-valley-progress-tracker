// Situational reference, not live tracking or a complete simulation.
// Factual summaries: individual Wiki Schedule sections, Night Market, Desert Festival, Weather, Ginger Island.
export const nightVisitors={15:["Abigail","Clint","Emily","Harvey","Jas","Leah","Leo","Linus","Penny","Shane"],16:["Caroline","Demetrius","Haley","Lewis","Marnie","Maru","Robin","Sebastian","Vincent"],17:["Alex","Elliott","Evelyn","George","Jodi","Sam"]};
export const desertVisitors={15:["Abigail","Alex","Caroline","Elliott","Gus","Haley","Leah","Pierre","Sam","Sebastian"],16:["Clint","Demetrius","Haley","Leo","Linus","Maru","Pam","Penny","Robin"],17:["Evelyn","George","Jas","Jodi","Kent","Marnie","Shane","Vincent"]};
const desertDaily=["Emily","Harvey","Lewis","Sandy","Willy"];
const marriageCandidates=["Abigail","Alex","Elliott","Emily","Haley","Harvey","Leah","Maru","Penny","Sam","Sebastian","Shane"];
const green={
 Abigail:"— Sala do Armazém do Pierre",Elliott:"— Saloon",Haley:"— Saloon",Harvey:"— Saloon",Jodi:"— Sala da casa de Jodi",Lewis:"— Saloon",
 Maru:"— Quarto de Sebastian",Sebastian:"— Quarto",Shane:"— Cozinha do rancho",
 Demetrius:"— Pesquisa ao lado da carpintaria",Leah:"06:10 Fora da cabana;13:00 Cabana;22:00 Descansa"
};
const leoLake="06:30 Casa na árvore;09:40 Oeste do lago da montanha;13:00 Árvore próxima ao lago;16:00 Leste da casa na árvore;20:00 Casa na árvore";
const leoMoved={
 mon:"— Pode estar na Ilha Gengibre ou na montanha, conforme a estação.",
 tue:"06:00 Casa na árvore;09:00 Museu e biblioteca;14:00 Sul do museu;16:20 Leste da casa na árvore;20:00 Casa na árvore",
 wed:"06:00 Casa na árvore;09:00 Museu e biblioteca;14:00 Sul do museu;16:20 Leste da casa na árvore;20:00 Casa na árvore",
 thu:leoLake,fri:leoLake,
 sat:"09:40 Casa de Haley e Emily;12:00 Parquinho;17:00 Leste da casa na árvore;19:00 Casa na árvore",
 sun:"— Ilha Gengibre;10:30 Cais ao sul da ilha;13:30 Fora da cabana;17:00 Leste do comerciante da ilha;20:00 Cabana"
};
const specific={
 Sandy:{fall:{15:"09:00 Oásis, balcão;13:00 Passeio no deserto com Emily"}},
 Abigail:{summer:{6:"09:00 Cozinha;10:30 Armazém do Pierre;15:00 Lago da montanha;20:00 Sai para casa",16:"09:00 Cozinha;10:30 Armazém do Pierre;15:00 Lago da montanha;20:00 Sai para casa"}},
 Lewis:{summer:{1:"08:00 Cozinha;10:00 Peixaria;16:00 Sai para casa",3:"08:00 Cozinha;10:00 Rancho da Marnie;16:00 Sai para casa",6:"08:00 Cozinha;10:00 Ferreiro;13:00 Museu;16:00 Sai para casa",15:"08:00 Cozinha;10:00 Carpintaria;16:00 Sai para casa",20:"08:00 Cozinha;10:00 Ferreiro;13:00 Museu;16:00 Sai para casa",24:"08:00 Cozinha;10:00 Rancho da Marnie;16:00 Sai para casa"}},
};
const marriedRoutes={
 Abigail:{mon:"08:30 Sai para Pierre;09:30 Armazém do Pierre;13:40 Cemitério;17:30 Saloon;20:30 Sai para casa",fri:"08:30 Sai para Pierre;11:40 Oeste do lago da montanha;15:00 Sai para o Saloon;20:30 Sai para casa"},
 Alex:{mon:"08:30 Sai para a casa dos avós;18:00 Sai para casa"},
 Elliott:{mon:"08:30 Sai para a praia"},
 Leah:{mon:"08:30 Sai para a floresta;15:00 Fora da cabana;17:30 Sai para casa"},
 Sam:{mon:"08:00 Sai de casa;09:30 Casa de Jodi;15:00 Sai para casa;16:00 Casa da fazenda",fri:"08:00 Sai de casa;09:30 Casa de Jodi;11:50 Perto do Saloon"},
 Shane:{mon:"09:30 Sai de casa;10:30 Rancho da Marnie;11:50 Floresta Cinzaseiva;17:00 Sai para casa",fri:"08:30 Sai de casa;10:00 Rio da vila;13:00 Sai para Pierre"},
 Harvey:{tue:"— Trabalho na clínica",thu:"— Trabalho na clínica"},
 Maru:{tue:"— Trabalho na clínica",thu:"— Trabalho na clínica"},
 Penny:{tue:"— Aulas no museu",wed:"— Aulas no museu",fri:"— Aulas no museu"}
};
const rainRoutes={
 Harvey:"08:00 Quarto;08:40 Balcão da clínica;12:00 Quarto;16:00 Estante;17:30 Sai para o Saloon;22:00 Casa",
 Demetrius:"07:50 Laboratório;11:00 Microscópio;15:00 Balcão da carpintaria;15:40 Laboratório;18:00 Cozinha",
 Jodi:"08:00 Cozinha;11:30 Sala;16:00 Cozinha;19:30 Sala;22:00 Descansa",
 Maru:"09:00 Quarto;12:30 Carpintaria;14:30 Laboratório;16:30 Quarto",
 Haley:"10:30 Quarto;12:00 Cozinha;16:00 Quarto;19:00 Sala;22:00 Descansa",
 Robin:"— Casa e carpintaria",
 Abigail:"09:00 Quarto;11:00 Armazém do Pierre;13:00 Cozinha;15:00 Quarto;22:00 Descansa"
};
const result=(route,label,note,alternatives=[],eventPage=null)=>({route,label,note,noteParts:[note],alternatives,eventPage});
const regularLabel="Trechos de uma rotina especial registrada";
const check="Confira os detalhes e as exceções na ficha da Wiki.";
export function scenariosFor(id){
 const options=["regular"];
 if(marriageCandidates.includes(id))options.push("married");
 if(id==="Robin")options.push("construction");
 if(id==="Leo")options.push("moved");
 if(id==="Krobus")options.push("roommate");
 if(id==="Abigail"||id==="Haley")options.push("lowFriendship");
 if(!["Dwarf","Krobus","Wizard","Leo","Sandy"].includes(id))options.push("resort","vendor");
 return options;
}
export function specialSchedule(id,{season,weekday,weather,day,year,bus,scenario="regular"}){
 const desertDay=season==="spring"&&day>=15&&day<=17;
 const marketDay=season==="winter"&&day>=15&&day<=17;
 if(scenario==="construction"&&id==="Robin")return result("— Obra na fazenda","Obra confirmada","A carpintaria fica fechada durante os dias de construção. Não use a rotina normal de Robin.");
 if(scenario==="roommate"&&id==="Krobus")return result(weather==="rain"?"— Varanda da fazenda":"— Dentro da casa da fazenda","Krobus mora na fazenda",check);
 if(weather==="green"){
  if(season!=="summer")return result("— Selecione o verão para consultar chuva verde.","Combinação de clima indisponível",check);
  if(year===1){const route=green[id];return result(route||"— Local específico não confirmado. Consulte a rotina individual.","Chuva verde · primeiro ano",route?check:"No primeiro ano, a chuva verde muda a rotina de muitos moradores. Não é seguro usar os horários comuns.",[],"Weather#Green_Rain")}
  return result("— Consulte a rotina de chuva verde ou chuva da ficha individual.","Chuva verde · anos seguintes","O comportamento do primeiro ano não deve ser aplicado automaticamente aos outros anos.",[],"Weather#Green_Rain");
 }
 if(scenario==="vendor"&&(!desertDay||bus==="no"))return result("— Selecione os dias 15 a 17 da primavera com acesso ao deserto.","Combinação de evento indisponível",check,[],"Desert_Festival");
 if(scenario==="vendor"&&desertDay&&bus!=="no")return result("— Barraca do morador no Festival do Deserto","Vendedor confirmado no festival","A banca escolhida no jogo substitui a rotina normal; veja a ficha para deslocamento e horário individual.",[],"Desert_Festival");
 if(scenario==="resort"){
  const excluded=(id==="Robin"&&weekday!=="tue"&&weekday!=="typical")||(id==="Harvey"&&["tue","thu"].includes(weekday))||(id==="Penny"&&["tue","wed","fri"].includes(weekday))||(id==="Emily"&&season==="fall"&&day===15);
  if(weather!=="normal"||excluded)return result("— A visita informada não corresponde às condições conhecidas.","Visita ao resort não garantida",check,[],"Ginger_Island#Beach_Resort");
  return result("11:00 Resort da Ilha Gengibre;18:00 Saída da ilha","Visita ao resort confirmada","Apenas se o personagem estiver entre os visitantes escolhidos pelo jogo. A presença é aleatória; confirme na partida.",[],"Ginger_Island#Beach_Resort");
 }
 if(scenario==="married"&&marriageCandidates.includes(id)){
  const work=(["Harvey","Maru","Penny"].includes(id)&&marriedRoutes[id]?.[weekday]);
  const route=(weather==="normal"||work)&&!desertDay?marriedRoutes[id]?.[weekday]:null;
  return result(route||"— Casa da fazenda e saídas específicas do cônjuge","Rotina após casamento","A agenda de solteiro não se aplica. Consulte a seção de casamento na Wiki individual; trabalho e dias de visita variam.");
 }
 if(scenario==="moved"&&id==="Leo"){
  let route=weather==="rain"?"07:00 Casa na árvore;10:00 Tenda do Linus;15:00 Leste da casa na árvore;19:00 Casa na árvore":leoMoved[weekday];
  if(weather==="normal"&&[9,23].includes(day)&&["summer","fall"].includes(season))route="06:30 Casa na árvore;09:30 Oeste do lago da montanha;14:00 Leste da casa na árvore;19:00 Casa na árvore";
  if(marketDay&&day===15)route="— Casa na árvore;16:00 Sai para o Mercado Noturno";
  return result(route||"— Casa na árvore ou Ilha Gengibre, conforme o dia.","Leo já mudou para a montanha","Trechos de referência; o dia 9 ou 23 e outras exceções sazonais podem mudar o percurso.");
 }
 if(desertDay&&bus==="yes"&&(desertDaily.includes(id)||desertVisitors[day].includes(id)))return result(id==="Harvey"?"07:20 Ônibus para o deserto;08:40 Posto médico do festival":"— Festival do Deserto · presença prevista no dia","Festival do Deserto — presença prevista","O horário de chegada é individual. Barracas de moradores e outras condições podem alterar a presença.",[],"Desert_Festival");
 if(marketDay&&nightVisitors[day].includes(id)){
  const route= id==="Leah"&&day===15?"09:00 Escultura na cabana;12:00 Pintura em casa;14:00 Estante da cabana;16:00 Sai para o Mercado Noturno;23:40 Sai para casa":id==="Shane"&&day===15?"15:00 Sai para o Mercado Noturno;23:00 Sai para casa":id==="Sebastian"&&day===16?"17:00 Sai para o Mercado Noturno;23:30 Sai para casa":"— Mercado Noturno na praia, à tarde ou à noite";
  return result(route,"Mercado Noturno — presença prevista","A hora de chegada varia. Cônjuges e Robin durante obras têm outras rotinas.",[],"Night_Market");
 }
 if(scenario==="lowFriendship"&&id==="Abigail"&&season==="summer"&&[11,25].includes(day))return result("09:00 Quarto;10:30 Sai de casa;12:00 Quarto de Sebastian;17:00 Sai para casa",regularLabel,"Aplica-se quando nenhum jogador atingiu seis corações com Abigail ou Sebastian.");
 if(scenario==="lowFriendship"&&id==="Haley"&&season==="summer"&&weekday==="wed"&&weather==="normal")return result("09:00 Quarto;12:10 Sala;16:30 Cozinha;20:00 Quarto",regularLabel,"Aplica-se quando nenhum jogador atingiu seis corações com Haley ou Alex.");
 if(id==="Sandy"&&bus==="no")return result("— Deserto ainda não liberado pelo ônibus","Acesso condicionado",check);
 if(id==="Emily"&&season==="fall"&&day===15&&bus==="yes")return result("— Visita a Sandy no deserto",regularLabel,"Aniversário de Sandy; consulte a ficha de Emily para o percurso.");
 if(weather==="normal"&&specific[id]?.[season]?.[day])return result(specific[id][season][day],regularLabel,check);
 if(weather==="rain"&&rainRoutes[id]){
  const alternatives=id==="Abigail"?["09:00 Cozinha;11:00 Armazém do Pierre;14:00 Sai para o Saloon"]:[];
  return result(rainRoutes[id],alternatives.length?"Duas rotinas possíveis em dia chuvoso; confirme no jogo":regularLabel,check,alternatives);
 }
 if(id==="Leah"&&weekday!=="typical"&&["fri","sat"].includes(weekday)&&season==="spring"&&weather==="normal")return result("09:00 Escultura na cabana;12:00 Pintura em casa;14:00 Estante da cabana;16:00 Sai para o Saloon;23:40 Casa",regularLabel,check);
 return null;
}

// English display of the situational fields; existing common locations use idioma.js.
export const specialEN={
 "Rotina habitual / não informado":"Usual schedule / unspecified",
 "Casamento no jogo":"In-game marriage",
 "Obra na fazenda confirmada":"Farm construction confirmed",
 "Leo já mora na montanha":"Leo has moved to the mountain",
 "Krobus mora na fazenda":"Krobus lives on the farm",
 "Nenhum jogador tem 6 corações com a dupla indicada":"No player has 6 hearts with either specified villager",
 "Visita ao resort confirmada no jogo":"Resort visit confirmed in-game",
 "Vendedor do Festival do Deserto confirmado":"Desert Festival vendor confirmed",
 "A agenda de solteiro não se aplica. Consulte a seção de casamento na Wiki individual; trabalho e dias de visita variam.":"The unmarried routine does not apply. See the individual Wiki marriage schedule; work and visiting days vary.",
 "A banca escolhida no jogo substitui a rotina normal; veja a ficha para deslocamento e horário individual.":"The assigned in-game booth overrides the normal routine; see the individual entry for travel and times.",
 "A carpintaria fica fechada durante os dias de construção. Não use a rotina normal de Robin.":"The carpenter's shop closes on construction days. Do not use Robin's usual schedule.",
 "A hora de chegada varia. Cônjuges e Robin durante obras têm outras rotinas.":"Arrival time varies. Spouses and Robin during construction follow other schedules.",
 "A visita informada não corresponde às condições conhecidas.":"The selected visit does not match known conditions.",
 "Aniversário de Sandy; consulte a ficha de Emily para o percurso.":"Sandy's birthday; see Emily's entry for the route.",
 "Apenas se o personagem estiver entre os visitantes escolhidos pelo jogo. A presença é aleatória; confirme na partida.":"Only if the villager is among the game's selected visitors. Attendance is random; confirm in-game.",
 "Aplica-se quando nenhum jogador atingiu seis corações com Abigail ou Sebastian.":"Applies when no player has reached six hearts with Abigail or Sebastian.",
 "Aplica-se quando nenhum jogador atingiu seis corações com Haley ou Alex.":"Applies when no player has reached six hearts with Haley or Alex.",
 "Barraca do morador no Festival do Deserto":"Villager booth at the Desert Festival",
 "Casa da fazenda e saídas específicas do cônjuge":"Farmhouse and spouse-specific outings",
 "Casa e carpintaria":"Home and Carpenter's Shop",
 "Casa na árvore":"Treehouse",
 "Casa na árvore ou Ilha Gengibre, conforme o dia.":"Treehouse or Ginger Island, depending on the day.",
 "Chuva verde · primeiro ano":"Green rain · Year 1",
 "Chuva verde · anos seguintes":"Green rain · later years",
 "Combinação de clima indisponível":"Unavailable weather combination",
 "Combinação de evento indisponível":"Unavailable event combination",
 "Confira os detalhes e as exceções na ficha da Wiki.":"See the individual Wiki entry for details and exceptions.",
 "Consulte a rotina de chuva verde ou chuva da ficha individual.":"See the individual green rain or rain schedule.",
 "Dentro da casa da fazenda":"Inside the farmhouse",
 "Estante":"Bookcase",
 "Festival do Deserto · presença prevista no dia":"Desert Festival · expected attendance today",
 "Festival do Deserto — presença prevista":"Desert Festival — expected attendance",
 "Leo já mudou para a montanha":"Leo has moved to the mountain",
 "Leste da casa na árvore":"East of the treehouse",
 "Local específico não confirmado. Consulte a rotina individual.":"Specific location unconfirmed. See the individual schedule.",
 "Mercado Noturno na praia, à tarde ou à noite":"Night Market at the beach, afternoon or evening",
 "Mercado Noturno — presença prevista":"Night Market — expected attendance",
 "Museu":"Museum",
 "No primeiro ano, a chuva verde muda a rotina de muitos moradores. Não é seguro usar os horários comuns.":"In Year 1, green rain changes many villagers' routines. Ordinary schedules may not apply.",
 "O comportamento do primeiro ano não deve ser aplicado automaticamente aos outros anos.":"Year 1 behavior should not be assumed in later years.",
 "O horário de chegada é individual. Barracas de moradores e outras condições podem alterar a presença.":"Arrival times vary. Villager booths and other conditions may change attendance.",
 "Obra confirmada":"Construction confirmed",
 "Obra na fazenda":"Construction site on the farm",
 "Oeste do lago da montanha":"West of the mountain lake",
 "Parquinho":"Playground",
 "Passeio no deserto com Emily":"Desert outing with Emily",
 "Pesquisa ao lado da carpintaria":"Research near the Carpenter's Shop",
 "Pode estar na Ilha Gengibre ou na montanha, conforme a estação.":"May be on Ginger Island or in the mountain area, depending on the season.",
 "Posto médico do festival":"Festival medical tent",
 "Quarto de Sebastian":"Sebastian's room",
 "Resort da Ilha Gengibre":"Ginger Island Resort",
 "Rotina após casamento":"Marriage schedule",
 "Sai para o Mercado Noturno":"Leaves for the Night Market",
 "Sala da casa de Jodi":"Living room at Jodi's house",
 "Sala do Armazém do Pierre":"Living room at Pierre's",
 "Saída da ilha":"Leaves the island",
 "Selecione o verão para consultar chuva verde.":"Select summer to view green rain.",
 "Selecione os dias 15 a 17 da primavera com acesso ao deserto.":"Select Spring 15–17 with desert access.",
 "Sul do museu":"South of the museum",
 "Tenda do Linus":"Linus's tent",
 "Trechos de referência; o dia 9 ou 23 e outras exceções sazonais podem mudar o percurso.":"Reference excerpts; the 9th or 23rd and other seasonal exceptions may change the route.",
 "Trechos de uma rotina especial registrada":"Excerpts of a recorded special schedule",
 "Varanda da fazenda":"Farmhouse porch",
 "Vendedor confirmado no festival":"Festival vendor confirmed",
 "Visita a Sandy no deserto":"Visits Sandy in the desert",
 "Visita ao resort confirmada":"Resort visit confirmed",
 "Visita ao resort não garantida":"Resort visit not guaranteed",
 "Árvore próxima ao lago":"Tree near the lake",
 "Ônibus para o deserto":"Bus to the desert",
 "Leste do comerciante da ilha":"East of the Island Trader",
 "Deserto ainda não liberado pelo ônibus":"Desert bus not yet unlocked",
 "Acesso condicionado":"Conditional access",
 "Sai para a casa dos avós":"Leaves for the grandparents' house",
 "Sai para a floresta":"Leaves for the forest",
 "Casa da fazenda":"Farmhouse",
 "Perto do Saloon":"Near the Saloon",
 "Rio da vila":"Town river",
 "Trabalho na clínica":"Work at the clinic",
 "Aulas no museu":"Lessons at the museum"
};
