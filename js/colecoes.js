import {localText} from "./idioma.js?v=24";
import {craftGuide,craftOrigins,museumItems,seasons} from "./colecoes-dados.js?v=12";
import {fishGuide,ingredientOrigins,guideMatch,fold} from "./guias-dados.js?v=11";
import {catalogTotal,toggleCatalog} from "./catalogos.js?v=9";
import {pixelItem,genericPortrait} from "./pixel-icons.js?v=24";
import {englishItem,bilingualLabel,bilingualAria} from "./catalogos-en.js?v=24";
const $=id=>document.getElementById(id);
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const art=(name,group)=>{const box=el("span","guide-thumb");box.setAttribute("aria-hidden","true");box.append(pixelItem(name,group));return box};
const link=(name)=>{const a=localText(el("a"),"Consultar na Wiki ↗");a.href="https://pt.stardewvalleywiki.com/"+encodeURIComponent(name.replaceAll(" ","_"));a.target="_blank";a.rel="noopener noreferrer";return a};
const selectOption=(target,value,label)=>{const o=el("option","",label);o.value=value;target.append(o)};
const museumByName=Object.fromEntries(museumItems.map(m=>[m.name,m]));
export function mountCollections({state,ready,onChange,openGuide,openGifts}){
 let craftRows=[],museumRows=[],activeSeason="Primavera",activeDay=1,detailStack=[];
 const detail=$("collection-dialog");
 function dialogTitle(name,group){$("collection-title").removeAttribute("data-en");$("collection-title").removeAttribute("data-pt");$("collection-title").textContent=name;bilingualLabel($("collection-title"),group,name);$("collection-icon").replaceChildren(art(name,group==="museum"?"shipping":group));$("collection-body").replaceChildren();$("collection-back").hidden=detailStack.length===0;}
 function showDialog(){if(!detail.open)detail.showModal();else $("collection-title").focus()}
 function recipeType(unlock){if(/maestria/i.test(unlock))return "maestria";if(/nível/i.test(unlock))return "habilidade";if(/pedido especial|missão|carta|correio|evento|corações|doar|coleção/i.test(unlock))return "missao";if(/início/i.test(unlock))return "inicio";return "outro"}
 function materialSource(name){const match=guideMatch(name);const museum=museumByName[name];if(match?.kind==="fishing"){const f=fishGuide[match.name];return f.place+" · "+f.time+" · "+f.seasons.join(", ")+" · "+f.weather+(f.note?". "+f.note:"")}if(museum)return museum.where;if(craftGuide[name])return "Fabrique este item primeiro.";return craftOrigins[name]||ingredientOrigins[name]||"Consulte a ficha na Wiki."}
 function open(kind,name,nested=false){
 if(nested)detailStack.push(current);else detailStack=[];current={kind,name};renderDetail();
 }
 let current=null;
 function renderDetail(){
 const {kind,name}=current;dialogTitle(name,kind==="craft"?"crafting":"museum");const body=$("collection-body");
 if(kind==="craft"){
 const c=craftGuide[name];const dl=el("dl","guide-facts");for(const [k,v] of [["Categoria",c.category],["Desbloqueio",c.unlock],["Quantidade por fabricação",String(c.count)]])dl.append(localText(el("dt"),k),el("dd","",v));body.append(dl);
 function materials(title,items){body.append(el("h3","",title));const ul=el("ul","guide-ingredients");for(const [material,n] of items){const li=el("li"),txt=el("div");txt.append(el("strong","",n+" × "+material),el("p","",materialSource(material)));
 if(craftGuide[material]||museumByName[material]){const btn=localText(el("button","guide-link"),"Ver ficha →");btn.type="button";btn.addEventListener("click",()=>open(craftGuide[material]?"craft":"museum",material,true));txt.append(btn)}
 else{const match=guideMatch(material);if(match){const btn=el("button","guide-link","Abrir ficha de "+material+" →");btn.type="button";btn.addEventListener("click",()=>{detail.close();openGuide(match.kind,match.name)});txt.append(btn)}}
 li.append(art(material,"shipping"),txt);ul.append(li)}body.append(ul)}
 materials("Materiais necessários no jogo",c.materials);if(c.alternative)materials("Alternativa: "+c.alternative.unlock,c.alternative.materials);body.append(link(name));
 }else{
 const m=museumByName[name];const dl=el("dl","guide-facts");for(const [k,v] of [["Tipo",m.category],["Onde conseguir",m.where],["Valor base",m.price+" ouros"]])dl.append(localText(el("dt"),k),el("dd","",v));body.append(dl);
 if(m.category==="Artefato")body.append(el("p","guide-tip","Procure pontos de artefato com a enxada nas áreas indicadas. Muitos artefatos também aparecem em Tesouros de Artefatos abertos pelo ferreiro."));
 if(m.category==="Mineral de geodo")body.append(el("p","guide-tip","Leve o geodo ao Clint para abrir, ou use o esmagador de geodos no jogo."));
 body.append(link(m.wikiName||name));
 }
 showDialog();
 }
 $("collection-close").addEventListener("click",()=>detail.close());$("collection-back").addEventListener("click",()=>{if(detailStack.length){current=detailStack.pop();renderDetail()}});detail.addEventListener("close",()=>{current=null;detailStack=[]});
 function card(name,group,meta,chips,checkText,callback,openDetail){const box=el("article","guide-card"),head=el("div","guide-head"),title=el("button","guide-title",name);title.type="button";bilingualLabel(title,group,name);title.addEventListener("click",openDetail);head.append(art(name,group==="museum"?"shipping":group),title);box.append(head,el("p","guide-meta",meta));
 const tags=el("div","guide-chips");chips.forEach(s=>tags.append(el("span","",s)));box.append(tags);
 const actions=el("div","guide-actions"),details=localText(el("button","secondary"),"Ver detalhes");details.type="button";details.addEventListener("click",openDetail);const label=el("label","guide-check"),input=el("input");input.type="checkbox";input.disabled=!ready;const enCheck=group==="museum"?"Donated":"Crafted";bilingualAria(input,checkText+": "+name,enCheck+": "+englishItem(group,name));input.addEventListener("change",()=>callback(input.checked));const caption=el("span","",checkText);caption.dataset.pt=checkText;caption.dataset.en=enCheck;let lang="pt";try{lang=localStorage.getItem("stardew-nav-lang")==="en"?"en":"pt"}catch{}caption.textContent=lang==="en"?enCheck:checkText;label.append(input,caption);actions.append(details,label);box.append(actions);return {box,input};}
 for(const category of [...new Set(Object.values(craftGuide).map(c=>c.category))].sort((a,b)=>a.localeCompare(b,"pt-BR")))selectOption($("fabricacao-category"),category,category);
 for(const name of Object.keys(craftGuide).sort((a,b)=>a.localeCompare(b,"pt-BR"))){const c=craftGuide[name];const view=card(name,"crafting",c.materials.map(([n,q])=>q+"× "+n).join(" · "),[c.category,c.unlock],"Fabricado",checked=>{if(!ready)return;toggleCatalog(state.catalogs.crafting,name,checked);state.counts.crafting=catalogTotal(state.catalogs.crafting);onChange()},()=>open("craft",name));$("fabricacao-items").append(view.box);craftRows.push({name,c,...view})}
 for(const m of [...museumItems].sort((a,b)=>a.name.localeCompare(b.name,"pt-BR"))){const view=card(m.name,"museum",m.where,[m.category],"Doado",checked=>{if(!ready)return;const items=new Set(state.museum);if(checked)items.add(m.name);else items.delete(m.name);state.museum=[...items];onChange()},()=>open("museum",m.name));$("museu-items").append(view.box);museumRows.push({m,...view})}
 const craftEntry=state.catalogs.crafting;$("fabricacao-clear").disabled=!ready;$("fabricacao-clear").addEventListener("click",()=>{if(ready&&craftEntry.unassigned&&confirm("Remover a contagem antiga não identificada?")){craftEntry.unassigned=0;state.counts.crafting=catalogTotal(craftEntry);onChange()}});
 for(const input of document.querySelectorAll("[data-collection-filter]"))input.addEventListener(input.tagName==="INPUT"?"input":"change",refresh);
 function refresh(){
 const selected=state.catalogs.crafting.selected,total=catalogTotal(craftEntry);$("fabricacao-total").textContent=total+"/149";$("fabricacao-bar").value=total;$("fabricacao-legacy").hidden=craftEntry.unassigned===0;$("fabricacao-legacy-text").textContent=craftEntry.unassigned+" itens da contagem antiga ainda sem identificação. Marcar uma receita correta reduz esse saldo.";
 let shown=0;const query=fold($("fabricacao-search").value.trim()),category=$("fabricacao-category").value,unlock=$("fabricacao-unlock").value,status=$("fabricacao-status").value;
 for(const {name,c,box,input} of craftRows){const done=selected.includes(name);input.checked=done;box.classList.toggle("complete",done);box.hidden=!(fold(name+" "+englishItem("crafting",name)+" "+c.materials.map(m=>m[0]).join(" ")+" "+c.unlock).includes(query)&&(!category||c.category===category)&&(!unlock||recipeType(c.unlock)===unlock)&&(status==="all"||(status==="done"?done:!done)));if(!box.hidden)shown++}
 $("fabricacao-result").textContent=shown+" resultado(s)";$("fabricacao-empty").hidden=shown>0;
 const donated=new Set(state.museum),artifacts=museumItems.filter(m=>m.category==="Artefato"&&donated.has(m.name)).length,mineral=donated.size-artifacts;
 $("museum-artifacts").textContent=artifacts+"/42";$("museum-minerals").textContent=mineral+"/53";$("museu-total").textContent=donated.size+"/95";$("museu-bar").value=donated.size;
 $("museum-reward").textContent=donated.size>=95?"Coleção completa! Resgate a fruta-estrela com Gunther e marque na Perfeição.":donated.size>=60?"Marco da chave enferrujada alcançado. Faltam "+(95-donated.size)+" doações para completar.":"Faltam "+(60-donated.size)+" doações para o marco da chave enferrujada.";
 const q=fold($("museu-search").value.trim()),type=$("museu-category").value,ms=$("museu-status").value;shown=0;
 for(const {m,box,input} of museumRows){const done=donated.has(m.name);input.checked=done;box.classList.toggle("complete",done);box.hidden=!(fold(m.name+" "+englishItem("museum",m.name)+" "+m.where).includes(q)&&(!type||(type==="minerais"?m.category!=="Artefato":m.category===type))&&(ms==="all"||(ms==="done"?done:!done)));if(!box.hidden)shown++}
 $("museu-result").textContent=shown+" resultado(s)";$("museu-empty").hidden=shown>0;
 }
 const eventNames=(list,day)=>list.filter(e=>day>=e[0]&&day<=e[1]);
 const seasonButtons=[];for(const [name,s] of Object.entries(seasons)){const button=el("button","season-button",s.icon+" "+name);button.type="button";button.addEventListener("click",()=>{activeSeason=name;activeDay=1;renderCalendar()});$("calendar-seasons").append(button);seasonButtons.push({name,button})}
 let calendarDays=[];
 function renderCalendar(){const s=seasons[activeSeason];$("calendar-title").textContent=s.icon+" "+activeSeason;for(const {name,button} of seasonButtons)button.setAttribute("aria-pressed",String(name===activeSeason));$("calendar-grid").replaceChildren();calendarDays=[];
 for(let day=1;day<=28;day++){const b=el("button","calendar-day");b.type="button";b.append(el("strong","",String(day)));const birthday=s.birthdays[day],events=eventNames(s.events,day),activities=eventNames(s.activities,day);if(birthday)b.append(el("span","calendar-birthday","🎂 "+birthday));for(const e of events)b.append(el("span","calendar-festival","★ "+e[2]));for(const a of activities)b.append(el("span","calendar-activity","🌿 "+a[2]));b.setAttribute("aria-label",day+" de "+activeSeason+(birthday?", aniversário de "+birthday:"")+events.map(e=>", "+e[2]).join(""));b.addEventListener("click",()=>{activeDay=day;showDay()});$("calendar-grid").append(b);calendarDays.push({day,b})}
 const chips=(id,values)=>{$(id).replaceChildren();for(const name of values.split("|")){const chip=el("div","calendar-chip");chip.append(art(name,"shipping"),el("span","",name));$(id).append(chip)}};
 chips("calendar-crops",s.crops);chips("calendar-forage",s.forage);
 $("calendar-fish").replaceChildren();const list=Object.entries(fishGuide).filter(([n,f])=>!f.extra&&f.method!=="Covo"&&f.seasons.includes(activeSeason)).sort(([a],[b])=>a.localeCompare(b,"pt-BR"));
 for(const [name] of list){const b=el("button","calendar-chip");b.type="button";b.append(art(name,"fishing"),el("span","",name));b.addEventListener("click",()=>openGuide("fishing",name));$("calendar-fish").append(b)}
 showDay();
 }
 function showDay(){const s=seasons[activeSeason],box=$("calendar-day-detail");box.replaceChildren(el("h3","",activeDay+" de "+activeSeason));for(const {day,b} of calendarDays)b.setAttribute("aria-pressed",String(day===activeDay));const birthday=s.birthdays[activeDay],events=eventNames(s.events,activeDay),activities=eventNames(s.activities,activeDay);
 if(birthday){const row=el("div","calendar-detail-row");row.append(el("strong","","🎂 Aniversário: "+birthday));const btn=el("button","secondary","Ver presentes");btn.type="button";btn.addEventListener("click",()=>openGifts(birthday));row.append(btn);box.append(row);}
 for(const e of events)box.append(el("strong","","★ "+e[2]),el("p","",e[3]));for(const a of activities)box.append(el("strong","","🌿 "+a[2]),el("p","",a[3]));if(!birthday&&!events.length&&!activities.length)box.append(el("p","","Nenhum evento fixo nesta data."));
 }
 renderCalendar();refresh();return {refresh,open,setDate(season,day){if(!Object.hasOwn(seasons,season))return;activeSeason=season;activeDay=Math.max(1,Math.min(28,Number(day)||1));renderCalendar()}};
}
