import {saveCatalogs,standardBundleSpecs} from "./save-catalogos.js?v=18";
import {readSaveProfile} from "./save-perfil.js?v=1";
// Dados importados: apenas campos reconhecidos; o XML nunca é enviado.
export const seasonNames=["Primavera","Verão","Outono","Inverno"];
const skillFields={cultivo:"farmingLevel",pesca:"fishingLevel",coleta:"foragingLevel",mineracao:"miningLevel",combate:"combatLevel"};
const child=(node,name)=>Array.from(node?.children||[]).find(x=>x.localName===name);
const value=(node,name)=>child(node,name)?.textContent?.trim();
const number=(v,min,max)=>/^\d+$/.test(v??"")?Math.min(max,Math.max(min,Number(v))):null;
export function normalizeDay(raw){return {season:seasonNames.includes(raw?.season)?raw.season:"Primavera",day:number(String(raw?.day??""),1,28)??1,year:number(String(raw?.year??""),1,9999)??1}}
const children=node=>Array.from(node?.children||[]);
const dict=node=>children(node).filter(n=>n.localName==="item").map(n=>[child(n,"key"),child(n,"value")]);
const scalar=node=>children(node).length===1?children(node)[0].textContent.trim():null;
const objectId=id=>typeof id==="string"?(id.startsWith("(O)")?id.slice(3):id.startsWith("(")?null:id):null;
const craftKey=s=>s?.trim().replace(/[’‘]/g,"'").toLowerCase();
const craftNames=new Map(Object.entries(saveCatalogs.crafting).map(([id,name])=>[craftKey(id),name]));
// Nomes internos legados que diferem do nome do objeto.
for(const [key,name] of Object.entries({"Wild Seeds (Sp)":"Sementes Silvestres (Prim)","Wild Seeds (Su)":"Sementes Silvestres (Ver)","Wild Seeds (Fa)":"Sementes Silvestres (Out)","Wild Seeds (Wi)":"Sementes Silvestres (Inv)","Ancient Seeds":"Sementes Antigas"}))craftNames.set(craftKey(key),name);
const triples=text=>{const parts=(text||"").trim().split(/\s+/);if(parts.length%3||!parts.every(p=>/^[\w() -]+$/.test(p)))return [];return Array.from({length:parts.length/3},(_,i)=>[objectId(parts[i*3]),parts[i*3+1],parts[i*3+2]].join(" "))};
function readCollections(root,player){
 const found={shipping:[],fishing:[],cooking:[],crafting:[]},unknown={},unknownIds={},outsideShipping=new Map();
 const fields={shipping:"basicShipped",fishing:"fishCaught",cooking:"recipesCooked",crafting:"craftingRecipes"};
 for(const [cat,field] of Object.entries(fields)){
  const names=new Set(),unmapped=new Set();let ignored=0;
  for(const [key,val] of dict(child(player,field))){
   const id=scalar(key),node=children(val)[0];
   const count=cat==="fishing"&&node?.localName==="ArrayOfInt"?number(children(node)[0]?.textContent.trim(),0,Number.MAX_SAFE_INTEGER):number(scalar(val),0,Number.MAX_SAFE_INTEGER);
   if(!id||!count)continue;
   const object=objectId(id),name=cat==="crafting"?craftNames.get(craftKey(id)):object&&Object.hasOwn(saveCatalogs[cat],object)?saveCatalogs[cat][object]:null;
   if(name)names.add(name);
   // Uma venda não equivale a uma captura; só a coleção de remessas define sua meta.
   else if(cat==="shipping"&&object&&Object.hasOwn(saveCatalogs.fishing,object))outsideShipping.set(object,saveCatalogs.fishing[object]);
   else{ignored++;if(unmapped.size<50&&/^[\w .()\-]{1,100}$/.test(id))unmapped.add(id)}
  }
  found[cat]=[...names];unknown[cat]=ignored;unknownIds[cat]=[...unmapped];
 }
 const locations=children(child(root,"locations"));
 const flags=new Set(children(child(player,"mailReceived")).map(e=>e.textContent.trim()));
 const starFlags={CF_Fair:"Feira do Vale",CF_Mines:"Minas — andar 100",CF_Spouse:"Presente do cônjuge ou colega de casa",CF_Sewer:"Krobus — esgoto",CF_Statue:"Velho Mestre Cannoli — Bosque Secreto",CF_Fish:"Conquista Mestre Pescador",museumComplete:"Doação completa do museu"};
 found.stardrops=Object.entries(starFlags).filter(([flag])=>flags.has(flag)).map(([,name])=>name);
 const farm=locations.find(l=>value(l,"name")==="Farm");
 const buildings=children(child(farm,"buildings")).map(b=>value(b,"buildingType"));
 const buildingNames={"Earth Obelisk":"Obelisco da Terra","Water Obelisk":"Obelisco da Água","Desert Obelisk":"Obelisco do Deserto","Island Obelisk":"Obelisco da Ilha"};
 found.obelisks=Object.entries(buildingNames).filter(([name])=>buildings.includes(name)).map(([,name])=>name);
 found.clock=buildings.includes("Gold Clock")?["Relógio de Ouro"]:[];

 const museum=locations.find(l=>value(l,"name")==="ArchaeologyHouse"||value(l,"name")==="LibraryMuseum");
 const donated=new Set();
 for(const [,val] of dict(child(museum,"museumPieces"))){const id=objectId(scalar(val));if(id&&Object.hasOwn(saveCatalogs.museum,id))donated.add(saveCatalogs.museum[id]);}
 // Só o total histórico de nozes, nunca o saldo disponível para gastar.
 const walnuts=number(value(root,"goldenWalnutsFound")??value(child(root,"team"),"goldenWalnutsFound")??value(child(player,"team"),"goldenWalnutsFound"),0,130);
 const center=locations.find(l=>value(l,"name")==="CommunityCenter");
 const definitions=new Map();
 for(const [key,val] of [...dict(child(root,"bundleData")),...dict(child(center,"bundleData"))]){
  const id=scalar(key)?.match(/\/(\d+)$/)?.[1],data=scalar(val);
  if(id&&data)definitions.set(id,data.split("/")[2]);
 }
 const deliveries={};
 for(const [key,val] of dict(child(center,"bundles"))){
  const id=scalar(key),raw=definitions.get(id),actual=triples(raw),flags=children(children(val)[0]);
  if(!raw||actual.length!==flags.length||flags.some(f=>f.localName!=="boolean"||!["true","false"].includes(f.textContent.trim())))continue;
  const match=Object.entries(standardBundleSpecs).find(([,spec])=>String(spec[0])===id);
  if(!match)continue;
  const [name,spec]=match,expected=triples(spec[1]);
  if(expected.length!==actual.length||[...expected].sort().join("|")!==[...actual].sort().join("|"))continue;
  const remaining=expected.map((t,i)=>({t,i})),marked=[];
  actual.forEach((t,i)=>{const j=remaining.findIndex(e=>e.t===t);const slot=remaining.splice(j,1)[0];if(flags[i].textContent.trim()==="true")marked.push(slot.i)});
  deliveries[name]=marked;
 }
 return {collections:found,unknown,unknownIds,outsideShipping:[...outsideShipping].map(([id,name])=>({id,name})),museum:[...donated],walnuts,bundles:deliveries};
}
export function readGameSave(text,ids,Parser=DOMParser){
 if(text.length>30_000_000||/<!DOCTYPE|<!ENTITY/i.test(text))throw Error("Arquivo XML muito grande ou não suportado.");
 const doc=new Parser().parseFromString(text,"application/xml"),root=doc.documentElement;
 if(root.localName!=="SaveGame"||doc.querySelector("parsererror"))throw Error("Selecione o save completo do Stardew Valley, não SaveGameInfo.");
 const player=child(root,"player");if(!player)throw Error("Jogador não encontrado no arquivo.");
 const levels={};for(const [id,tag] of Object.entries(skillFields)){const v=number(value(player,tag),0,10);if(v!==null)levels[id]=v}
 const hearts={};const dictionary=child(player,"friendshipData");
 for(const entry of Array.from(dictionary?.children||[])){const name=value(child(entry,"key"),"string"),friend=child(child(entry,"value"),"Friendship"),points=number(value(friend,"Points"),0,3500);if(ids.includes(name)&&points!==null)hearts[name]=Math.floor(points/250)}
 const house=number(value(player,"houseUpgradeLevel"),0,3),year=number(value(root,"year"),1,9999),day=number(value(root,"dayOfMonth"),1,28);
 const season=({spring:"Primavera",summer:"Verão",fall:"Outono",winter:"Inverno"})[value(root,"currentSeason")];
 const seen=child(player,"secretNotesSeen");const recados=[],diario=[];
 if(seen)for(const item of Array.from(seen.children)){const n=number(item.textContent.trim(),0,2000);if(n>=1&&n<=27)recados.push(n);if(n>=1001&&n<=1011)diario.push(n-1000)}
 const date=year&&day&&season?{year,day,season}:null;
 const extra=readCollections(root,player);
 if(!Object.keys(levels).length&&!Object.keys(hearts).length&&house===null&&!date&&!seen&&!Object.values(extra.collections).some(a=>a.length)&&!extra.museum.length&&extra.walnuts===null&&!Object.keys(extra.bundles).length)throw Error("Nenhum campo compatível encontrado.");
 const profile=readSaveProfile(root,player);
 return {...extra,name:profile.playerName||"Fazendeiro",farm:profile.farmName||"Fazenda",profile,levels,hearts,house,date,recados,diario};
}
export function mergeGameSave(current,parsed,normalize){const s=normalize(current);for(const [k,v] of Object.entries(parsed.levels))s.skills.levels[k]=Math.max(s.skills.levels[k],v);
 if(Object.keys(parsed.levels).length===5&&Math.floor(Object.values(s.skills.levels).reduce((sum,n)=>sum+n,0)/2)>=s.skills.legacy)s.skills.confirmed=true;
 for(const [k,v] of Object.entries(parsed.hearts))s.hearts[k]=Math.max(s.hearts[k]||0,v);
 if(parsed.house!==null)s.extras.house=Math.max(s.extras.house,parsed.house);
 if(parsed.date)s.gameDay=parsed.date;
 s.notes.secret=[...new Set([...s.notes.secret,...parsed.recados])];s.notes.journal=[...new Set([...s.notes.journal,...parsed.diario])];
 for(const [key,names] of Object.entries(parsed.collections||{})){
  const entry=s.catalogs?.[key];if(!entry)continue;
  for(const name of names)if(!entry.selected.includes(name)){entry.selected.push(name);entry.unassigned=Math.max(0,entry.unassigned-1)}
 }
 if(s.museum)s.museum=[...new Set([...s.museum,...(parsed.museum||[])])];
 if(s.walnuts&&parsed.walnuts!==null&&parsed.walnuts!==undefined){
  const identified=Object.values(s.walnuts.items).reduce((a,b)=>a+b,0);
  s.walnuts.unassigned=Math.max(s.walnuts.unassigned,parsed.walnuts-identified);
 }
 // Não trocar a rota escolhida nem atribuir entregas incertas.
 if(s.center?.mode==="standard")for(const [id,slots] of Object.entries(parsed.bundles||{}))if(Array.isArray(s.bundles[id]))s.bundles[id]=[...new Set([...s.bundles[id],...slots])];
 return normalize(s)}
export function readBackup(text,normalize){if(text.length>2_000_000)throw Error("Backup muito grande.");let file;try{file=JSON.parse(text)}catch{throw Error("JSON inválido.")}if(file?.format!=="stardew-tracker-progress"||file.version!==1||!file.progress||typeof file.progress!=="object"||Array.isArray(file.progress))throw Error("Este não é um backup compatível do Stardew Tracker.");if(JSON.stringify(file.progress).length>262144)throw Error("Progresso excede o limite.");return normalize(file.progress)}
export function backupFile(state){return {format:"stardew-tracker-progress",version:1,exportedAt:new Date().toISOString(),progress:state}}

