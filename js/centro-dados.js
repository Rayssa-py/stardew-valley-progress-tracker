// Conjuntos alternativos do jogo 1.6; os itens são selecionáveis conforme o save.
const b=(id,name,items,required=items.length,draw=items.length,groups=null)=>({id:"r-"+id,name,items,required,draw,groups});
export function makeRemix(rooms){
 const original=id=>rooms.flatMap(r=>r.bundles).find(x=>x.id===id);
 const copy=(id,extra=[],required,draw)=>{const x=original(id);return b(id,x.name,[...x.items,...extra],required??x.required,draw??x.items.length+extra.length)};
 const slot=(id,...options)=>({id,options});
 const fixed=(...ids)=>ids.map(id=>slot(id,copy(id)));
 const quality=b("quality","Cultivos de qualidade",["Chirívia","Vagem","Batata","Couve-flor","Melão","Mirtilo","Pimenta","Abóbora","Inhame","Berinjela","Milho"].map(n=>n+" ×5 (ouro)"),3,4,[[0,1,2,3],[4,5,6],[7,8,9],[10]]);
 const dye=b("dye","Corantes",["Cogumelo vermelho","Beterraba","Ouriço-do-mar","Amaranto","Girassol","Carambola","Pena de pato","Fruta de cacto","Água-marinha","Mirtilo","Repolho-roxo","Barra de irídio"],6,6,[[0,1],[2,3],[4,5],[6,7],[8,9],[10,11]]);
 const boiler=[copy("blacksmith"),copy("geology"),copy("adventurer",["Fragmento de osso ×10"],2,4),b("treasure","Caçador de tesouros",["Ametista","Água-marinha","Diamante","Esmeralda","Rubi","Topázio"],5),b("engineer","Engenheiro",["Minério de irídio","Conjunto de pilhas","Quartzo refinado ×5"])];
 const bulletin=[copy("chef"),dye,copy("field"),copy("fodder"),copy("enchanter"),b("children","Crianças",["Amora-silvestre ×10","Biscoitos","Boneco antigo","Sorvete"],3),b("forager","Coletor",["Amora-silvestre ×50","Amora ×50","Ameixa selvagem ×15"],2),b("homecook","Cozinheiro caseiro",["Ovo ×10","Leite ×10","Farinha de trigo ×100"]),b("helper","Ajudante",["Bilhete de prêmio","Caixa misteriosa ×5"]),b("spirit","Véspera dos Espíritos",["Cabeça de abóbora","Milho ×10","Asa de morcego ×10"]),b("winterstar","Estrela Invernal",["Azevinho ×5","Pudim de ameixa","Recheio","Melão-poeira ×5"],3)];
 const slots={
 crafts:[slot("spring-forage",copy("spring-forage",["Cebolinha"],4,4)),...fixed("summer-forage","fall-forage"),slot("winter-forage",copy("winter-forage",["Azevinho"],4,4)),slot("construction",copy("construction"),b("sticky","Pegajoso",["Seiva ×500"]),b("forest","Floresta",["Musgo ×10","Fibra ×200","Bolota ×10","Semente de ácer ×10"],3,3)),slot("exotic",copy("exotic"),b("medicine","Medicina selvagem",["Cogumelo roxo ×5","Broto de samambaia ×5","Algas brancas ×5","Lúpulo ×5"],3))],
 pantry:[slot("spring-crops",copy("spring-crops",["Couve","Cenoura"],4,4)),slot("summer-crops",copy("summer-crops",["Abobrinha de verão"],4,4)),slot("fall-crops",copy("fall-crops",["Brócolis"],4,4)),slot("quality",quality,b("rare","Cultivos raros",["Fruta antiga","Cereja de joia doce"],1)),slot("animal",copy("animal"),b("fishfarmer","Piscicultor",["Ovas ×15","Ovas maturadas ×15","Tinta de lula"],2),b("garden","Jardim",["Tulipa","Jasmim-azul","Flor-miçanga","Girassol","Rosa-de-fada"],4)),slot("artisan",copy("artisan"),b("brewer","Bebidas",["Hidromel","Pale Ale","Vinho","Suco","Chá verde"],4))],
 fish:[...fixed("river","lake","ocean","night","crab"),slot("specialty",copy("specialty"),b("qualityfish","Peixes de qualidade",["Achigã","Alocine","Atum","Picão-verde"].map(n=>n+" (ouro)")),b("masterfish","Mestre pescador",["Enguia de lava","Carpa escorpiônica","Polvo","Peixe-bolha"],2))],
 boiler:Array.from({length:3},(_,i)=>slot("boiler-"+i,...boiler)),
 bulletin:Array.from({length:5},(_,i)=>slot("bulletin-"+i,...bulletin)),
 vault:fixed("vault2500","vault5000","vault10000","vault25000")};
 return rooms.map(r=>({...r,slots:slots[r.id]}));
}
export const lost=b("lost","Conjunto perdido",["Vinho (prata ou superior)","Maionese de dinossauro","Fragmento prismático","Fruta antiga ×5 (ouro)","Salmão nulo (ouro ou superior)","Caviar"],5);
export const joja=[["carts","Vagonetes",15000],["panning","Peneiração",20000],["bridge","Ponte",25000],["greenhouse","Estufa",35000],["bus","Ônibus",40000]];
export const rewards={crafts:"Ponte da pedreira",pantry:"Estufa",fish:"Peneiração",boiler:"Vagonetes",bulletin:"Amizade com moradores",vault:"Ônibus para o deserto"};
const valid=(x,n)=>Array.isArray(x)?[...new Set(x.filter(i=>Number.isInteger(i)&&i>=0&&i<n))]:[];
export function chosenItems(b,c){return c.config[b.id]||b.items.map((_,i)=>i)}
export function activeRemix(rooms,c){return rooms.flatMap(r=>r.slots.map(s=>s.options.find(b=>b.id===c.choices[s.id])))}
export function normalizeCenter(raw,rooms){
 const c={mode:["standard","remixed","joja"].includes(raw?.mode)?raw.mode:"standard",choices:{},config:{},deliveries:{},lost:valid(raw?.lost,lost.items.length),joja:joja.map(x=>x[0]).filter(id=>raw?.joja?.includes?.(id)),jojaCinema:raw?.jojaCinema===true};
 for(const r of rooms){const used=new Set();for(const s of r.slots){const choice=s.options.find(b=>b.id===raw?.choices?.[s.id]&&!used.has(b.id))||s.options.find(b=>!used.has(b.id));c.choices[s.id]=choice.id;used.add(choice.id);
 for(const b of s.options){if(c.config[b.id])continue;const old=valid(raw?.config?.[b.id],b.items.length);let selected;
 if(b.groups)selected=b.groups.map(g=>g.find(i=>old.includes(i))??g[0]);
 else selected=[...old,...b.items.map((_,i)=>i).filter(i=>!old.includes(i))].slice(0,b.draw);
 c.config[b.id]=selected;c.deliveries[b.id]=valid(raw?.deliveries?.[b.id],b.items.length).filter(i=>selected.includes(i));}}}
 return c;
}
export const remixDone=(b,c)=>c.deliveries[b.id].filter(i=>chosenItems(b,c).includes(i)).length>=b.required;
