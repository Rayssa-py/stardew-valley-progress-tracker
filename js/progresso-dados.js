import {normalizeDay} from "./lancamento-dados.js?v=18";
import {normalizeExtras} from "./expansoes-dados.js?v=15";
import {normalizeNotes,waiverCount,waiverTotal} from "./segredos-dados.js?v=14";
import {makeRemix,normalizeCenter,activeRemix,remixDone} from "./centro-dados.js?v=13";
import {normalizeSkills,skillLevel} from "./habilidades.js?v=13";
import {normalizeMuseum} from "./colecoes-dados.js?v=12";
import {normalizeWalnuts,walnutTotal} from "./ilha-dados.js?v=10";
import {catalogs,normalizeCatalog,catalogTotal} from "./catalogos.js?v=6";
// Stardew Valley 1.6 — informações factuais, sem sprites do jogo.
const b = (id, name, items, required = items.length) => ({id,name,items,required});
export const rooms = [
{id:"crafts",name:"Sala de artesanato",icon:"🌿",bundles:[
b("spring-forage","Coleta da primavera",["Raiz-forte","Narciso","Alho-poró","Dente-de-leão"]),
b("summer-forage","Coleta do verão",["Uva","Café de jardim","Ervilha-de-cheiro"]),
b("fall-forage","Coleta do outono",["Cogumelo comum","Ameixa selvagem","Avelã","Amora"]),
b("winter-forage","Coleta do inverno",["Raiz de inverno","Fruta de cristal","Inhame da neve","Flor de açafrão"]),
b("construction","Construção",["Madeira ×99 (1ª entrega)","Madeira ×99 (2ª entrega)","Pedra ×99","Madeira de lei ×10"]),
b("exotic","Coleta exótica",["Coco","Fruta de cacto","Cenoura subterrânea","Cogumelo vermelho","Cogumelo roxo","Xarope de ácer","Resina de carvalho","Alcatrão de pinheiro","Cogumelo morel"],5)]},
{id:"pantry",name:"Despensa",icon:"🥕",bundles:[
b("spring-crops","Cultivos da primavera",["Chirívia","Vagem","Couve-flor","Batata"]),
b("summer-crops","Cultivos do verão",["Tomate","Pimenta","Mirtilo","Melão"]),
b("fall-crops","Cultivos do outono",["Milho","Berinjela","Abóbora","Inhame"]),
b("quality","Cultivos de qualidade",["Chirívia ×5 (ouro)","Melão ×5 (ouro)","Abóbora ×5 (ouro)","Milho ×5 (ouro)"],3),
b("animal","Animais",["Leite grande","Ovo grande marrom","Ovo grande branco","Leite de cabra grande","Lã","Ovo de pato"],5),
b("artisan","Artesão",["Óleo de trufa","Tecido","Queijo de cabra","Queijo","Mel","Geleia","Maçã","Damasco","Laranja","Pêssego","Romã","Cereja"],6)]},
{id:"fish",name:"Aquário",icon:"🐟",bundles:[
b("river","Peixes de rio",["Peixe-sol","Bagre","Alocine (Shad)","Truta-tigre"]),
b("lake","Peixes de lago",["Achigã","Carpa","Bagre-cabeçudo","Esturjão"]),
b("ocean","Peixes de oceano",["Sardinha","Atum","Cioba","Tilápia"]),
b("night","Pesca noturna",["Picão-verde","Brema","Enguia"]),
b("crab","Covo",["Lagosta","Lagostim","Caranguejo","Berbigão","Mexilhão","Camarão","Caracol","Caramujo","Ostra","Marisco"],5),
b("specialty","Peixes especiais",["Baiacu","Peixe-fantasma","Areinha (Sandfish)","Madeirão (Woodskip)"])]},
{id:"boiler",name:"Sala da caldeira",icon:"⛏️",bundles:[
b("blacksmith","Ferreiro",["Barra de cobre","Barra de ferro","Barra de ouro"]),
b("geology","Geólogo",["Quartzo","Cristal de terra","Lágrima congelada","Quartzo de fogo"]),
b("adventurer","Aventureiro",["Gosma ×99","Asa de morcego ×10","Essência solar","Essência nula"],2)]},
{id:"bulletin",name:"Quadro de avisos",icon:"📌",bundles:[
b("chef","Chef",["Xarope de ácer","Samambaia","Trufa","Papoula","Hossomaki (Maki Roll)","Ovo frito"]),
b("dye","Corantes",["Cogumelo vermelho","Ouriço-do-mar","Girassol","Pena de pato","Água-marinha","Repolho-roxo"]),
b("field","Pesquisa de campo",["Cogumelo roxo","Concha de náutilo","Chub (peixe)","Geodo congelado"]),
b("fodder","Forragem",["Trigo ×10","Feno ×10","Maçã ×3"]),
b("enchanter","Encantador",["Resina de carvalho","Vinho","Pé de coelho","Romã"])]},
{id:"vault",name:"Cofre",icon:"🪙",bundles:[
b("vault2500","2.500 ouros",["Pagamento de 2.500g"]),
b("vault5000","5.000 ouros",["Pagamento de 5.000g"]),
b("vault10000","10.000 ouros",["Pagamento de 10.000g"]),
b("vault25000","25.000 ouros",["Pagamento de 25.000g"])]}
];
export const remixRooms=makeRemix(rooms);
export const bundles = rooms.flatMap(r=>r.bundles);
const romance = "Abigail Alex Elliott Emily Haley Harvey Leah Maru Penny Sam Sebastian Shane".split(" ");
const others = "Caroline Clint Demetrius Dwarf Evelyn George Gus Jas Jodi Kent Krobus Leo Lewis Linus Marnie Pam Pierre Robin Sandy Vincent Willy Wizard".split(" ");
export const villagers = [...romance,...others].map(id=>({id,name:({Dwarf:"Anão",Wizard:"Feiticeiro"})[id]||id,target:romance.includes(id)?8:10,max:romance.includes(id)?14:10})).sort((a,b)=>a.name.localeCompare(b.name,"pt-BR"));
export const goals = [
{id:"shipping",name:"Itens enviados",max:154,weight:15,icon:"📦",wiki:"Shipping"},
{id:"obelisks",name:"Obeliscos na fazenda",max:4,weight:4,icon:"🗿",wiki:"Obelisks"},
{id:"clock",name:"Relógio de ouro",max:1,weight:10,icon:"⏳",wiki:"Gold_Clock"},
{id:"monsters",name:"Metas de monstros",max:12,weight:10,all:true,icon:"⚔️",wiki:"Adventurer%27s_Guild"},
{id:"friendship",name:"Amizades no máximo",max:34,weight:11,icon:"💗",wiki:"Friendship"},
{id:"level",name:"Nível do fazendeiro",max:25,weight:5,icon:"🌱",wiki:"Skills"},
{id:"stardrops",name:"Frutas-estrela",max:7,weight:10,all:true,icon:"⭐",wiki:"Stardrop"},
{id:"cooking",name:"Receitas preparadas",max:81,weight:10,icon:"🍲",wiki:"Cooking"},
{id:"crafting",name:"Receitas fabricadas",max:149,weight:10,icon:"🛠️",wiki:"Crafting"},
{id:"fishing",name:"Peixes capturados",max:72,weight:10,icon:"🎣",wiki:"Fish"},
{id:"walnuts",name:"Nozes douradas",max:130,weight:5,icon:"🌰",wiki:"Golden_Walnut"}
];
export const clamp = (value,max) => Math.min(max, Math.max(0, Math.trunc(Number(value)||0)));
export function normalize(raw) {
 const state={bundles:{},hearts:{},counts:{},catalogs:{}};
 for(const b of bundles) {
 const list=raw?.bundles?.[b.id];
 state.bundles[b.id]=Array.isArray(list)?[...new Set(list.filter(i=>Number.isInteger(i)&&i>=0&&i<b.items.length))]:[];
 }
 for(const v of villagers) state.hearts[v.id]=clamp(raw?.hearts?.[v.id],v.max);
 for(const g of goals) if(g.id!=="friendship")state.counts[g.id]=clamp(raw?.counts?.[g.id],g.max);
 for(const [id,names] of Object.entries(catalogs)) state.catalogs[id]=normalizeCatalog(raw?.catalogs?.[id],state.counts[id],names);
 state.walnuts=normalizeWalnuts(raw?.walnuts,state.counts.walnuts);
 state.counts.walnuts=walnutTotal(state.walnuts);
 state.museum=normalizeMuseum(raw?.museum);
 state.center=normalizeCenter(raw?.center,remixRooms);
 state.skills=normalizeSkills(raw?.skills,state.counts.level);
 state.counts.level=skillLevel(state.skills);
 state.notes=normalizeNotes(raw?.notes);
 state.waivers=waiverCount(raw?.waivers);
 state.extras=normalizeExtras(raw?.extras);
 state.gameDay=normalizeDay(raw?.gameDay);
 return state;
}
export const bundleCount=(b,s)=>Math.min(b.required,s.bundles[b.id].length);
export const centerMax=s=>s.center.mode==="joja"?5:30;
export const centerCount=s=>s.center.mode==="joja"?s.center.joja.length:s.center.mode==="remixed"?activeRemix(remixRooms,s.center).filter(b=>remixDone(b,s.center)).length:bundles.filter(b=>bundleCount(b,s)===b.required).length;
export const friendshipCount=s=>villagers.filter(v=>s.hearts[v.id]>=v.target).length;
export const goalCount=(g,s)=>g.id==="friendship"?friendshipCount(s):g.id==="walnuts"?walnutTotal(s.walnuts):catalogs[g.id]?catalogTotal(s.catalogs[g.id]):s.counts[g.id];
export const basePerfection=s=>goals.reduce((sum,g)=>{const n=goalCount(g,s);return sum+g.weight*(g.all?(n===g.max?1:0):n/g.max)},0);

export const perfection=s=>waiverTotal(basePerfection(s),s.waivers);

