import {backupFile,readBackup,readGameSave,mergeGameSave,normalizeDay} from "./lancamento-dados.js?v=27";
import {fishGuide,guideMatch} from "./guias-dados.js?v=11";
import {seasons} from "./colecoes-dados.js?v=12";
const $=id=>document.getElementById(id);
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const route=(tab)=>{location.hash=tab;window.scrollTo(0,0)};
export function mountLaunch({state,ready,onChange,normalize,villagers,activeBundles,guide,replaceProgress,deleteAccount,perfection,calendar}){
 const form=$("game-date"),season=$("game-season"),day=$("game-day"),year=$("game-year");season.value=state.gameDay.season;day.value=state.gameDay.day;year.value=state.gameDay.year;for(const e of form.elements)e.disabled=!ready;
 form.addEventListener("submit",e=>{e.preventDefault();if(!ready)return;state.gameDay=normalizeDay({season:season.value,day:day.value,year:year.value});calendar.setDate(state.gameDay.season,state.gameDay.day);onChange()});
 calendar.setDate(state.gameDay.season,state.gameDay.day);
 const dateLabel=()=>"Dia "+state.gameDay.day+" · "+state.gameDay.season+" · Ano "+state.gameDay.year;
 function refresh(){
  $("daily-date").textContent=dateLabel();const box=$("daily-recommendations");box.replaceChildren();const date=state.gameDay,s=seasons[date.season],birth=s.birthdays[date.day];
  const add=(title,description,tab,action)=>{const card=el("article","suggestion-card");card.append(el("strong","",title),el("p","",description));const b=el("button","secondary","Consultar →");b.type="button";b.addEventListener("click",action||(()=>route(tab)));card.append(b);box.append(card)};
  if(birth&&(birth!=="Kent"||date.year>=2))add("🎂 Aniversário de "+birth,"Confira os presentes preferidos na ficha do morador.","relacionamentos");
  for(const e of s.events.filter(e=>date.day>=e[0]&&date.day<=e[1]))add("📅 "+e[2],e[3],"calendario");
  const missing=Object.entries(fishGuide).filter(([n,f])=>!f.extra&&f.method==="Vara"&&f.seasons.includes(date.season)&&!state.catalogs.fishing.selected.includes(n));for(const [name,f] of missing.slice(0,3))add("🎣 "+name,f.place+" · "+f.time+" · "+f.weather,"pesca",()=>guide.open("fishing",name));
  const near=villagers.filter(v=>state.hearts[v.id]<v.target&&state.hearts[v.id]>=v.target-2).slice(0,3);if(near.length)add("💗 Amizades próximas da meta",near.map(v=>v.name+" ("+state.hearts[v.id]+"/"+v.target+")").join(" · "),"relacionamentos");
  const pending=activeBundles().slice(0,3);if(pending.length)add("🌿 Entregas pendentes",pending.join(" · "),"centro");
  if(!box.children.length)add("⭐ Revise sua perfeição","Confira seus objetivos restantes.","perfeicao");
 }
 const message=(t)=>{$("transfer-status").textContent=t};const file=$("progress-file"),apply=$("apply-import"),download=$("download-progress");let pending=null,readVersion=0;
 function exportData(){const blob=new Blob([JSON.stringify(backupFile(state),null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download="stardew-tracker-progresso-"+new Date().toISOString().slice(0,10)+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 download.disabled=!ready;download.addEventListener("click",exportData);file.disabled=!ready;apply.disabled=true;
 file.addEventListener("change",async()=>{
  const request=++readVersion;pending=null;apply.disabled=true;$("import-preview").replaceChildren();$("import-preview").hidden=true;const selected=file.files[0];if(!selected)return;
  try{if(selected.size>30_000_000)throw Error("Arquivo maior que 30 MB.");const content=await selected.text();if(request!==readVersion)return;
   if(content.trimStart().startsWith("{")){pending={kind:"backup",data:readBackup(content,normalize)};message("Backup válido · perfeição estimada "+perfection(pending.data).toFixed(1)+"%. Restaurar substituirá o progresso da fazenda atual. Exporte antes para guardar o estado atual.")}
   else{const data=readGameSave(content,villagers.map(v=>v.id));pending={kind:"game",data};message("Save: "+data.name+" · "+data.farm+". Confira os dados antes de aplicar. A importação combina o progresso e preserva as marcações existentes.");const summary=$("import-preview");const labels={shipping:"Remessas",fishing:"Peixes",cooking:"Pratos",crafting:"Fabricação",stardrops:"Frutas-estrela",obelisks:"Obeliscos",clock:"Relógio de ouro"};for(const [key,names] of Object.entries(data.collections)){const row=el("li","",labels[key]+": "+names.length+" reconhecidos"+(data.unknown[key]?" · "+data.unknown[key]+" códigos não reconhecidos":"")+(key==="shipping"&&data.outsideShipping?.length?" · "+data.outsideShipping.length+" itens da coleção de pesca fora da meta de remessas":""));summary.append(row);if(key==="shipping"&&data.outsideShipping?.length){const details=el("details","");details.append(el("summary","","Ver itens de pesca fora da meta de remessas"),el("p","",data.outsideShipping.map(({id,name})=>name+" ("+id+")").join(", ")),el("p","","Essas vendas não contam para a meta de remessas nem comprovam a captura. O progresso de pesca é importado dos registros de captura do jogo."));row.append(details)}if(data.unknownIds?.[key]?.length){const details=el("details","");details.append(el("summary","","Ver códigos não reconhecidos"),el("p","",data.unknownIds[key].join(", ")));row.append(details)}}for(const row of [Object.keys(data.levels).length+" habilidades",Object.keys(data.hearts).length+" amizades",data.museum.length+" doações ao museu",Object.values(data.bundles).reduce((sum,items)=>sum+items.length,0)+" entregas padrão reconhecidas",data.walnuts===null?"Total de nozes não encontrado":data.walnuts+" nozes históricas (sem localizar individualmente)",data.recados.length+" recados e "+data.diario.length+" fragmentos"])summary.append(el("li","",row));summary.hidden=false}
   apply.disabled=false;
  }catch(e){if(request===readVersion)message(e.message)}
 });
 apply.addEventListener("click",async()=>{if(!ready||!pending)return;const candidate=pending.kind==="game"?mergeGameSave(state,pending.data,normalize):pending.data;
  if(!confirm(pending.kind==="backup"?"Substituir o progresso da fazenda atual pelo backup? O perfil e as outras fazendas não mudam.":"Importar progressos reconhecidos do save "+pending.data.farm+" para a fazenda atual? O arquivo original não será modificado."))return;
  apply.disabled=true;file.disabled=true;try{await replaceProgress(candidate)}catch(e){message(e.message);apply.disabled=false;file.disabled=false}
 });
 const remove=$("delete-account");remove.disabled=!ready;
 remove.addEventListener("click",async()=>{if(!ready)return;const phrase=prompt("Esta ação exclui a conta e todas as fazendas, de forma irreversível. Exporte seus backups primeiro. Digite EXCLUIR para confirmar.");if(phrase!=="EXCLUIR")return;remove.disabled=true;try{await deleteAccount()}catch(e){$("account-status").textContent=e.message;remove.disabled=false}});
 refresh();return {refresh};
}

