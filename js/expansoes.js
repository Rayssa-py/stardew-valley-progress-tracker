import {expansionEN} from "./idioma-v1.js?v=1";
import {dualText} from "./guias-en.js?v=28";
import {language} from "./idioma.js?v=28";
import {mastery,masteryThresholds,books,powers,qi,buildings,house,renovations,achievements,int,qiReady,qiRegister} from "./expansoes-dados.js?v=15";
import {toggleCatalog,catalogTotal} from "./catalogos.js?v=9";
const $=id=>document.getElementById(id);
const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)dualText(x,String(txt),t(String(txt)));return x};
const t=s=>expansionEN[s]??s;
const pair=(x,pt,en)=>dualText(x,pt,en);
const searchText=(...parts)=>clean(parts.flatMap(v=>[v,t(v)]).join(" "));
const clean=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const num=n=>n.toLocaleString("pt-BR"),enNum=n=>n.toLocaleString("en-US");
const coin=n=>n==null?"Reparo / desbloqueio":num(n)+"g";
const link=(page)=>{const a=el("a","guide-link","Wiki ↗");a.href="https://stardewvalleywiki.com/"+page;a.target="_blank";a.rel="noopener noreferrer";return a};
function checkbox(label,ready,change){const wrapper=el("label","exp-check"),input=el("input");input.type="checkbox";input.disabled=!ready;input.addEventListener("change",()=>change(input.checked));wrapper.append(input,el("span","",label));return {wrapper,input}}
function inputNumber(label,value,max,ready,change,en=t(label)){const wrapper=el("label","exp-number"),input=el("input");input.type="number";input.min=0;input.max=max;input.step=1;input.value=value;input.disabled=!ready;input.addEventListener("change",()=>{input.value=int(input.value,max);change(Number(input.value))});wrapper.append(pair(el("span"),label,en),input);return {wrapper,input}}
function toggle(list,id,checked){const s=new Set(list);if(checked)s.add(id);else s.delete(id);return [...s]}
export function mountExtras({state,ready,onChange,thumb,goalCount,goals}){
 const s=state.extras,refreshers=[];
 const goal=id=>goalCount(goals.find(x=>x.id===id),state);
 function selection(key,id,value){s[key]=toggle(s[key],id,value);onChange()}
 // Maestrias e experiência acumulada
 const mroot=$("mastery-cards"),xp=inputNumber("Pontos de maestria acumulados",s.masteryXP,100000,ready,n=>{s.masteryXP=Math.max(n,masteryThresholds[s.masteries.length]);xp.input.value=s.masteryXP;onChange()});$("mastery-xp-field").append(xp.wrapper);
 const masterRows=mastery.map(m=>{const card=el("article","exp-card"),control=checkbox("Maestria resgatada",ready,v=>{s.masteries=toggle(s.masteries,m.id,v);s.masteryXP=Math.max(s.masteryXP,masteryThresholds[s.masteries.length]);xp.input.value=s.masteryXP;onChange()});card.append(pair(el("h3"),m.source+" "+m.name,m.source+" "+t(m.name)),el("p","",m.detail),control.wrapper);mroot.append(card);return {card,control,m}});
 refreshers.push(()=>{
  const n=s.masteries.length,levels=Object.values(state.skills.levels).filter(x=>x===10).length,max=masteryThresholds[n+1]??100000;
  pair($("mastery-count"),n+"/5 maestrias",n+"/5 masteries");pair($("mastery-gate"),levels===5?"Caverna de Maestria liberada pelos níveis informados.":levels+"/5 habilidades no nível 10 · informe os níveis acima para conferir o desbloqueio.",levels===5?t("Caverna de Maestria liberada pelos níveis informados."):levels+"/5 skills at level 10 · enter levels above to check the unlock.");
  $("mastery-meter").max=100000;$("mastery-meter").value=s.masteryXP;
  pair($("mastery-next"),n===5?"Todas as maestrias resgatadas.":num(s.masteryXP)+" / "+num(max)+" pontos acumulados para a próxima maestria · "+num(Math.max(0,max-s.masteryXP))+" restantes.",n===5?t("Todas as maestrias resgatadas."):enNum(s.masteryXP)+" / "+enNum(max)+" points toward the next mastery · "+enNum(Math.max(0,max-s.masteryXP))+" remaining.");
  for(const {card,control,m} of masterRows){control.input.checked=s.masteries.includes(m.id);card.classList.toggle("complete",control.input.checked)}
 });
 // Coleções pesquisáveis
 function collection({root,list,key,groupFn,detailFn,progressHint}){
  const container=$(root),search=container.querySelector("input[type=search]"),select=container.querySelector("select[data-status]"),group=container.querySelector("select[data-group]"),grid=container.querySelector(".exp-grid"),counter=container.querySelector(".exp-count"),bar=container.querySelector("progress"),empty=container.querySelector(".exp-empty");
  if(group)for(const g of new Set(list.map(groupFn))){const o=el("option","",g);o.value=g;group.append(o)}
  const rows=list.map(x=>{
   const card=el("article","exp-card"),header=el("div","exp-heading");header.append(thumb(x.name,key==="achievements"?"":"museum"),el("h3","",x.name));card.append(header,el("p","",x.detail));
   if(x.source)card.append(el("small","",x.source));if(x.platform)card.append(el("small","","Conquista de plataforma compatível."));
   const hint=el("small","exp-hint");if(progressHint)card.append(hint);
   const control=checkbox(key==="books"?"Lido":"Registrado como obtido",ready,v=>selection(key,x.id,v));card.append(control.wrapper);grid.append(card);return {x,card,control,hint};
  });
  const refresh=()=>{counter.textContent=s[key].length+"/"+list.length;bar.max=list.length;bar.value=s[key].length;let visible=0;
   for(const {x,card,control,hint} of rows){const found=s[key].includes(x.id);control.input.checked=found;card.classList.toggle("complete",found);if(progressHint){const p=progressHint(x);pair(hint,p?.pt||"",p?.en||"")};card.hidden=!(searchText(x.name,x.detail,x.source||"",groupFn?groupFn(x):"").includes(clean(search.value.trim()))&&(select.value==="all"||(select.value==="done"?found:!found))&&(!group||group.value==="all"||group.value===groupFn(x)));if(!card.hidden)visible++}
   empty.hidden=visible>0;
  };search.addEventListener("input",refresh);select.addEventListener("change",refresh);group?.addEventListener("change",refresh);refreshers.push(refresh);
 }
 collection({root:"power-books",list:books,key:"books"});
 collection({root:"power-items",list:powers,key:"powers"});
 // Construções por quantidade atual, sem duplicar catálogo da perfeição.
 const bgrid=$("building-grid"),brows=[],filter=$("building-filter"),search=$("building-search");
 for(const group of new Set(buildings.map(b=>b.group))){const o=el("option","",group);o.value=group;filter.append(o)}
 for(const b of buildings){
  const card=el("article","exp-card");card.append(el("h3","",b.name),el("small","",b.group),pair(el("p"),"Custo: "+coin(b.price)+" · "+b.materials,"Cost: "+(b.price===null?t("Reparo / desbloqueio"):enNum(b.price)+"g")+" · "+t(b.materials)),pair(el("small"),b.days===null?b.detail:(b.days?b.days+" dias · ":"Imediato · ")+b.detail,b.days===null?t(b.detail):(b.days?b.days+" days · ":"Immediate · ")+t(b.detail)));
  let control;if(b.shared){const [key,name]=b.shared;control=checkbox("Construído · Perfeição",ready,v=>{toggleCatalog(state.catalogs[key],name,v);state.counts[key]=catalogTotal(state.catalogs[key]);onChange()})}
  else if(b.id==="greenhouse")control=checkbox("Estufa restaurada",ready,v=>{s.buildings[b.id]=Number(v);onChange()});
  else control=inputNumber("Quantidade atual",s.buildings[b.id],999,ready,n=>{s.buildings[b.id]=n;onChange()});
  card.append(control.wrapper,link(b.wiki));bgrid.append(card);brows.push({b,card,control});
 }
 function refreshBuildings(){
  let total=0,unique=0,visible=0;
  for(const {b,card,control} of brows){const n=b.shared?Number(state.catalogs[b.shared[0]].selected.includes(b.shared[1])):s.buildings[b.id];if(control.input.type==="checkbox")control.input.checked=!!n;else if(document.activeElement!==control.input)control.input.value=n;total+=n;unique+=Number(n>0);card.classList.toggle("complete",n>0);card.hidden=!(filter.value==="all"||filter.value===b.group)||!searchText(b.name,b.group,b.materials,b.detail).includes(clean(search.value.trim()));if(!card.hidden)visible++}
  pair($("building-total"),total+" construções registradas · "+unique+"/"+buildings.length+" tipos",total+" recorded buildings · "+unique+"/"+buildings.length+" types");
  const legacy=state.catalogs.obelisks.unassigned+state.catalogs.clock.unassigned;pair($("building-legacy"),legacy?legacy+" construção(ões) na contagem antiga ainda sem identificação. Marque o tipo correto para converter esse saldo.":"Obeliscos e relógio de ouro sincronizados com a Perfeição.",legacy?legacy+" unidentified legacy buildings. Mark the correct type to convert that balance.":t("Obeliscos e relógio de ouro sincronizados com a Perfeição."));
  $("building-empty").hidden=visible>0;
 }
 search.addEventListener("input",refreshBuildings);filter.addEventListener("change",refreshBuildings);refreshers.push(refreshBuildings);
 const houseSelect=$("house-level");houseSelect.disabled=!ready;houseSelect.value=s.house;houseSelect.addEventListener("change",()=>{s.house=int(houseSelect.value,3);onChange()});
 const hrows=house.map((b,i)=>{const card=el("article","exp-card");card.append(el("h3","",b.name),pair(el("p"),coin(b.price)+" · "+b.materials,enNum(b.price)+"g · "+t(b.materials)),pair(el("small"),"Prazo: "+b.days+" dias","Time: "+b.days+" days"));$("house-grid").append(card);return {card,i}});
 const rrows=renovations.map(b=>{const card=el("article","exp-card"),c=checkbox("Reforma instalada",ready,v=>selection("renovations",b.id,v));card.append(el("h3","",b.name),pair(el("small"),coin(b.price)+" · "+b.detail,enNum(b.price)+"g · "+t(b.detail)),c.wrapper);$("renovation-grid").append(card);return {card,c,b}});
 refreshers.push(()=>{houseSelect.value=s.house;hrows.forEach(({card,i})=>card.classList.toggle("complete",s.house>i));for(const {card,c,b} of rrows){c.input.checked=s.renovations.includes(b.id);card.classList.toggle("complete",c.input.checked)}});
 // Missões repetíveis de Qi: objetivos da tentativa atual, histórico separado.
 const qrows=qi.map(q=>{
  const rec=s.qi[q.id],card=el("article","exp-card");const title=el("h3","",q.name),count=el("small",""),status=el("p","exp-hint");
  card.append(title,pair(el("small"),q.days+" dias (máximo) · "+q.gems+" gemas Qi",q.days+" days (max) · "+q.gems+" Qi Gems"),el("p","",q.detail),count,status);
  const controls=q.objectives.map((o,i)=>{
   const c=o.max===1?checkbox(o.label,ready,v=>{rec.attempt[i]=Number(v);onChange()}):inputNumber(o.label+" / "+num(o.max),rec.attempt[i],o.max,ready,v=>{rec.attempt[i]=v;onChange()},t(o.label)+" / "+enNum(o.max));card.append(c.wrapper);return c;
  });
  const actions=el("div","exp-actions"),complete=el("button","primary","Registrar conclusão"),reset=el("button","secondary","Limpar tentativa"),undo=el("button","secondary","Desfazer última conclusão");
  for(const b of [complete,reset,undo])b.type="button";
  complete.addEventListener("click",()=>{if(ready&&qiRegister(q,rec))onChange()});reset.addEventListener("click",()=>{if(ready&&confirm(language()==="en"?t("Limpar apenas a tentativa atual?"):"Limpar apenas a tentativa atual?")){rec.attempt=q.objectives.map(()=>0);onChange()}});undo.addEventListener("click",()=>{if(ready&&rec.completed&&confirm(language()==="en"?t("Remover uma conclusão do histórico?"):"Remover uma conclusão do histórico?")){rec.completed--;onChange()}});
  actions.append(complete,reset,undo);card.append(actions);$("qi-grid").append(card);return {q,rec,card,count,status,controls,complete,reset,undo}
 });
 refreshers.push(()=>{let unique=0,total=0,gems=0;for(const {q,rec,card,count,status,controls,complete,reset,undo} of qrows){unique+=Number(rec.completed>0);total+=rec.completed;gems+=rec.completed*q.gems;pair(count,rec.completed+" conclusão(ões) registrada(s)",rec.completed+" recorded completions");const n=q.objectives.filter((o,i)=>rec.attempt[i]>=o.max).length;pair(status,"Tentativa atual: "+n+"/"+q.objectives.length+" objetivos completos","Current attempt: "+n+"/"+q.objectives.length+" completed objectives");card.classList.toggle("complete",rec.completed>0);controls.forEach((c,i)=>{if(c.input.type==="checkbox")c.input.checked=!!rec.attempt[i];else if(document.activeElement!==c.input)c.input.value=rec.attempt[i]});complete.disabled=!ready||!qiReady(q,rec)||rec.completed>=9999;reset.disabled=!ready||!rec.attempt.some(Boolean);undo.disabled=!ready||!rec.completed} $("qi-summary").textContent=unique+"/10 tipos concluídos · "+total+" conclusões · "+num(gems)+" gemas obtidas nessas missões (não é o saldo atual)";$("qi-gate").textContent=state.counts.walnuts+"/100 nozes para liberar a sala (a contagem pode ultrapassar 100)."});
 // Conquistas oficiais: marcação explícita, indicadores de metas já registradas.
 const progressHint=x=>{const m={museum:[state.museum.length,95],treasure:[state.museum.length,40],cook:[goal("cooking"),10],sous:[goal("cooking"),25],gourmet:[goal("cooking"),81],diy:[goal("crafting"),15],artisan:[goal("crafting"),30],craft:[goal("crafting"),149],fisher:[goal("fishing"),10],mariner:[goal("fishing"),24],angler:[goal("fishing"),72],shipment:[goal("shipping"),154],stardrops:[goal("stardrops"),7],protector:[goal("monsters"),12],read:[s.books.length,19],moving:[s.house,1],living:[s.house,2],talent:[Math.max(...Object.values(state.skills.levels)),10],five:[Object.values(state.skills.levels).filter(n=>n===10).length,5]};
 const p=m[x.id];return p?{pt:"Referência no tracker: "+Math.min(p[0],p[1])+"/"+p[1]+" · confirme a conquista no jogo.",en:"Tracker reference: "+Math.min(p[0],p[1])+"/"+p[1]+" · confirm the achievement in-game."}:null};
 collection({root:"achievement-panel",list:achievements,key:"achievements",groupFn:x=>x.group,progressHint});
 function refresh(){refreshers.forEach(fn=>fn())}document.getElementById("nav-language")?.addEventListener("change",refresh);refresh();return {refresh};
}
