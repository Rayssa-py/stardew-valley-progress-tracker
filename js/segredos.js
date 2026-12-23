import {localText,translate} from "./idioma.js?v=28";
import {secretNotes,journalScraps,waiverCount,waiverPrice,waiverTotal} from "./segredos-dados.js?v=14";
const $=id=>document.getElementById(id);
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)localText(e,txt);return e};
const clean=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const fmt=n=>Math.min(n<100?99.9:100,n).toLocaleString("pt-BR",{maximumFractionDigits:1})+"%";
const gold=n=>n.toLocaleString("pt-BR")+"g";
export function mountSecrets({state,ready,onChange,openWalnut}){
 $("journal-shortcut").addEventListener("click",()=>$("journal-heading").scrollIntoView({behavior:"smooth",block:"start"}));
 const types={secret:{label:"Recado secreto",entries:secretNotes,path:"Secret_Notes#Secret_Note_"},journal:{label:"Fragmento do diário",entries:journalScraps,path:"Journal_Scraps#Journal_Scrap_"}};
 const collections=[];
 function update(list,id,checked){const set=new Set(state.notes[list]);if(checked)set.add(id);else set.delete(id);state.notes[list]=[...set];onChange()}
 function mountCollection(type,prefix){
  const get=id=>$(prefix+"-"+id),rows=[],cfg=types[type];
 function render(){
  get("list").replaceChildren();rows.length=0;
  localText(get("help"),type==="secret"?"Encontrados no Vale após obter a lupa: no inverno, vá da fazenda ao ponto de ônibus entre 06:00 e 16:00 e siga a pista até o arbusto perto do parquinho.":"Encontrados na Ilha Gengibre em atividades como coleta, pesca e mineração. São descobertos em ordem e não exigem a lupa.");
  for(const item of cfg.entries){
   const row=el("article","secret-card"),head=el("div","secret-card-heading"),id=el("span","secret-number",String(item.id).padStart(2,"0")),text=el("div");
   text.append(el("h3","",item.title),el("small","",cfg.label+" "+item.id+" · "+item.area));head.append(id,text);row.append(head);
   const found=el("label","secret-check");const box=el("input");box.type="checkbox";box.disabled=!ready;found.append(box,el("span","","Encontrado e lido"));box.addEventListener("change",()=>update(type,item.id,box.checked));row.append(found);
   let solved=null;if(type==="secret"&&item.action===true){const label=el("label","secret-check");solved=el("input");solved.type="checkbox";solved.disabled=!ready;solved.addEventListener("change",()=>update("solved",item.id,solved.checked));label.append(solved,el("span","","Pista resolvida"));row.append(label)}
   const details=el("details","secret-spoiler");details.append(el("summary","","Revelar pista / solução"),el("p","",item.hint));
   if(item.walnut){const btn=el("button","secondary","Abrir ponto das nozes →");btn.type="button";btn.addEventListener("click",()=>openWalnut(item.walnut));details.append(btn)}
   const a=el("a","", "Ficha completa na Wiki ↗");a.href="https://stardewvalleywiki.com/"+cfg.path+".23"+item.id;a.target="_blank";a.rel="noopener noreferrer";details.append(a);row.append(details);
   get("list").append(row);rows.push({item,row,box,solved});
  }
  refresh();
 }
 function refresh(){
  const cfg=types[type],list=state.notes[type],q=clean(get("search").value.trim()),f=get("filter").value;
  if(type==="secret"){$("secret-home-count").textContent=list.length+"/27";$("secret-home-progress").value=list.length;}
  localText(get("current"),list.length+" de "+cfg.entries.length+" encontrados");get("progress").max=cfg.entries.length;get("progress").value=list.length;
  localText(get("resolved"),type==="secret"?state.notes.solved.length+" de "+secretNotes.filter(n=>n.action===true).length+" pistas com objetivo concluídas":"As nozes continuam contabilizadas no mapa acima.");
  let visible=0;
  for(const {item,row,box,solved} of rows){const done=list.includes(item.id);box.checked=done;if(solved)solved.checked=state.notes.solved.includes(item.id);row.classList.toggle("complete",done);row.hidden=!(clean([item.title,item.area,item.id,cfg.label].flatMap(x=>[x,translate(String(x),"en")]).join(" ")).includes(q)&&(f==="all"||(f==="found"?done:!done)));if(!row.hidden)visible++}
  get("empty").hidden=visible>0;
 }
 $("nav-language").addEventListener("change",refresh);get("search").addEventListener("input",refresh);get("filter").addEventListener("change",refresh);render();return {refresh};
 }
 collections.push(mountCollection("secret","secrets"),mountCollection("journal","journal"));
 return {refresh(){collections.forEach(c=>c.refresh())}};
}

export function mountWaivers({state,ready,onChange,basePerfection}){
 const input=$("waiver-count"),save=$("waiver-save");input.value=state.waivers;input.disabled=!ready;save.disabled=!ready;
 $("waiver-form").addEventListener("submit",e=>{e.preventDefault();if(!ready)return;state.waivers=waiverCount(input.value);input.value=state.waivers;onChange()});
 function refresh(){
  const base=basePerfection(state),total=waiverTotal(base,state.waivers),remaining=Math.max(0,Math.ceil(100-base-state.waivers-1e-9));
  $("waiver-base").textContent=fmt(base);$("waiver-added").textContent="+"+state.waivers+" p.p.";$("waiver-final").textContent=fmt(total);$("waiver-cost").textContent=gold(state.waivers*waiverPrice);
  $("waiver-remaining").textContent=remaining?remaining+" isenção(ões) para chegar a 100% mantendo as metas atuais · "+gold(remaining*waiverPrice)+" no jogo.":"100% alcançáveis com o progresso registrado.";
 }
 refresh();return {refresh};
}
