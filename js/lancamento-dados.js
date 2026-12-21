// Dados importados: apenas campos reconhecidos; o XML nunca é enviado.
export const seasonNames=["Primavera","Verão","Outono","Inverno"];
const skillFields={cultivo:"farmingLevel",pesca:"fishingLevel",coleta:"foragingLevel",mineracao:"miningLevel",combate:"combatLevel"};
const child=(node,name)=>Array.from(node?.children||[]).find(x=>x.localName===name);
const value=(node,name)=>child(node,name)?.textContent?.trim();
const number=(v,min,max)=>/^\d+$/.test(v??"")?Math.min(max,Math.max(min,Number(v))):null;
export function normalizeDay(raw){return {season:seasonNames.includes(raw?.season)?raw.season:"Primavera",day:number(String(raw?.day??""),1,28)??1,year:number(String(raw?.year??""),1,9999)??1}}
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
 if(!Object.keys(levels).length&&!Object.keys(hearts).length&&house===null&&!date&&!seen)throw Error("Nenhum campo compatível encontrado.");
 return {name:value(player,"name")||"Fazendeiro",farm:value(player,"farmName")||"Fazenda",levels,hearts,house,date,recados,diario};
}
export function mergeGameSave(current,parsed,normalize){const s=normalize(current);for(const [k,v] of Object.entries(parsed.levels))s.skills.levels[k]=Math.max(s.skills.levels[k],v);
 if(Object.keys(parsed.levels).length===5&&Math.floor(Object.values(s.skills.levels).reduce((sum,n)=>sum+n,0)/2)>=s.skills.legacy)s.skills.confirmed=true;
 for(const [k,v] of Object.entries(parsed.hearts))s.hearts[k]=Math.max(s.hearts[k]||0,v);
 if(parsed.house!==null)s.extras.house=Math.max(s.extras.house,parsed.house);
 if(parsed.date)s.gameDay=parsed.date;
 s.notes.secret=[...new Set([...s.notes.secret,...parsed.recados])];s.notes.journal=[...new Set([...s.notes.journal,...parsed.diario])];return normalize(s)}
export function readBackup(text,normalize){if(text.length>2_000_000)throw Error("Backup muito grande.");let file;try{file=JSON.parse(text)}catch{throw Error("JSON inválido.")}if(file?.format!=="stardew-tracker-progress"||file.version!==1||!file.progress||typeof file.progress!=="object"||Array.isArray(file.progress))throw Error("Este não é um backup compatível do Stardew Tracker.");if(JSON.stringify(file.progress).length>262144)throw Error("Progresso excede o limite.");return normalize(file.progress)}
export function backupFile(state){return {format:"stardew-tracker-progress",version:1,exportedAt:new Date().toISOString(),progress:state}}
