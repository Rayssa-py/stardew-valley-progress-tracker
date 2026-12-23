import {localText} from "./idioma.js?v=24";
import {fishGuide,recipeGuide,ingredientOrigins,guideMatch,fold,matchesHour} from "./guias-dados.js?v=11";
import {toggleCatalog,catalogTotal} from "./catalogos.js?v=9";
import {pixelItem} from "./pixel-icons.js?v=24";
import {englishItem,bilingualLabel,bilingualAria} from "./catalogos-en.js?v=24";
const $=id=>document.getElementById(id);
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const thumb=(name,kind)=>{const e=make("span","guide-thumb");e.setAttribute("aria-hidden","true");e.append(pixelItem(name,kind));return e};
const wiki=name=>{const a=localText(make("a"),"Consultar na Wiki ↗");a.href="https://pt.stardewvalleywiki.com/"+encodeURIComponent(name.replaceAll(" ","_"));a.target="_blank";a.rel="noopener noreferrer";return a};
const allSeasons=["Primavera","Verão","Outono","Inverno"];
export function mountGuides({state,ready,onChange}){
 const sections={fishing:"pesca",cooking:"receitas"},data={fishing:fishGuide,cooking:recipeGuide},rows={fishing:[],cooking:[]};
 let active=null;
 function mark(kind,name,checked){if(!ready)return;const entry=state.catalogs[kind];toggleCatalog(entry,name,checked);state.counts[kind]=catalogTotal(entry);onChange()}
 function open(kind,name){const v=data[kind][name];if(!v)return;active={kind,name};const dialog=$("guide-dialog");$("guide-detail-title").removeAttribute("data-en");$("guide-detail-title").removeAttribute("data-pt");$("guide-detail-title").textContent=name;bilingualLabel($("guide-detail-title"),kind,name);$("guide-detail-icon").replaceChildren(thumb(name,kind));const body=$("guide-detail-content");body.replaceChildren();
 const list=make("dl","guide-facts");
 function fact(label,value){list.append(localText(make("dt"),label),make("dd","",value))}
 if(kind==="fishing"){
 fact("Local",v.place);fact("Horário",v.time);fact("Estação no vale",v.seasons.length===4?"Todas":v.seasons.join(" · "));fact("Clima",v.weather);fact("Método",v.method);
 if(v.island)fact("Ilha Gengibre","Todas as estações, conforme local e demais condições.");
 body.append(list);if(v.note)body.append(make("p","guide-tip",v.note));
 }else{
 fact("Como aprender",v.unlock);fact("Venda",v.price+" ouros");fact("Energia no jogo","+"+v.energy);fact("Saúde no jogo","+"+v.health);fact("Bônus",v.buff?v.buff+(v.duration?" · "+v.duration:""):"Nenhum");body.append(list);
 body.append(localText(make("h3"),"Ingredientes e onde conseguir"));const ingredients=make("ul","guide-ingredients");
 for(const [ingredient,quantity] of v.ingredients){const li=make("li");const info=make("div");info.append(make("strong","",quantity+" × "+ingredient));
 const match=guideMatch(ingredient);let origin=ingredientOrigins[ingredient];
 if(match?.kind==="fishing"){const f=fishGuide[match.name];origin=f.place+" · "+f.time+" · "+f.seasons.join(", ")+" · "+f.weather+(f.note?". "+f.note:"")}
 if(match?.kind==="cooking")origin="Prepare primeiro esta receita na cozinha.";
 info.append(make("p","",origin||"Consulte a Wiki para detalhes."));
 if(match){const btn=localText(make("button","guide-link"),"Ver ficha →");btn.type="button";btn.addEventListener("click",()=>open(match.kind,match.name));info.append(btn)}
 li.append(thumb(ingredient,match?.kind||"shipping"),info);ingredients.append(li)}
 body.append(ingredients)
 }
 body.append(wiki(name));$("guide-open-tab").hidden=false;
 $("guide-open-tab").textContent=kind==="fishing"?"Abrir guia de pesca →":"Abrir guia de receitas →";
 if(!dialog.open)dialog.showModal();else $("guide-detail-title").focus();
 }
 $("guide-detail-close").addEventListener("click",()=>$("guide-dialog").close());
 $("guide-open-tab").addEventListener("click",()=>{if(!active)return;const {kind,name}=active;$("guide-dialog").close();const tab=sections[kind];$(tab+"-search").value=name;$(tab+"-status").value="all";if(kind==="fishing"){for(const id of ["pesca-season","pesca-weather","pesca-method","pesca-hour"])$(id).value=""}else $("receitas-unlock").value="";location.hash=tab;refresh();window.scrollTo(0,0);});
 $("guide-dialog").addEventListener("close",()=>{active=null});
 for(const season of allSeasons){const o=make("option","",season);o.value=season;$("pesca-season").append(o)}
 for(let h=6;h<26;h++){const value=h%24,o=make("option","",String(value).padStart(2,"0")+":00");o.value=value;$("pesca-hour").append(o)}
 function unlockType(r){return r.unlock.includes("Rainha do Molho")?"tv":/corações/.test(r.unlock)?"friends":/Nível/.test(r.unlock)?"skill":"other"}
 for(const kind of Object.keys(sections)){
 const tab=sections[kind],root=$(tab+"-items");
 for(const name of Object.keys(data[kind]).sort((a,b)=>a.localeCompare(b,"pt-BR"))){
 const v=data[kind][name],card=make("article","guide-card"),head=make("div","guide-head"),title=make("button","guide-title",name);
 title.type="button";bilingualLabel(title,kind,name);title.addEventListener("click",()=>open(kind,name));head.append(thumb(name,kind),title);card.append(head);
 const meta=make("p","guide-meta",kind==="fishing"?v.place+" · "+v.time: v.ingredients.map(([n,q])=>q+"× "+n).join(" · "));card.append(meta);
 const chips=make("div","guide-chips");
 const tags=kind==="fishing"?[v.seasons.length===4?"Todas as estações":v.seasons.join(" / "),v.weather,v.method,...(v.island?["Ilha: todas"]:[])]:[v.buff||"Sem bônus",v.unlock];
 for(const tag of tags)chips.append(make("span","",tag));card.append(chips);
 const footer=make("div","guide-actions"),details=localText(make("button","secondary"),"Ver detalhes");details.type="button";details.addEventListener("click",()=>open(kind,name));footer.append(details);
 let input=null;if(!v.extra){const label=make("label","guide-check"),check=make("input");check.type="checkbox";check.disabled=!ready;bilingualAria(check,(kind==="fishing"?"Capturado: ":"Preparado: ")+name,(kind==="fishing"?"Caught: ":"Cooked: ")+englishItem(kind,name));check.addEventListener("change",()=>mark(kind,name,check.checked));const markLabel=make("span","",kind==="fishing"?"Capturado":"Preparado");markLabel.dataset.pt=markLabel.textContent;markLabel.dataset.en=kind==="fishing"?"Caught":"Cooked";label.append(check,markLabel);footer.append(label);input=check}else footer.append(localText(make("small"),"Fora da perfeição"));
 card.append(footer);root.append(card);rows[kind].push({name,v,card,input});
 }
 for(const control of document.querySelectorAll('[data-guide-filter="'+kind+'"]'))control.addEventListener(control.tagName==="INPUT"?"input":"change",refresh);
 $(tab+"-clear").disabled=!ready;$(tab+"-clear").addEventListener("click",()=>{const entry=state.catalogs[kind];if(ready&&entry.unassigned&&confirm("Remover apenas o saldo antigo não identificado?")){entry.unassigned=0;state.counts[kind]=catalogTotal(entry);onChange()}})
 }
 function refresh(){
 for(const [kind,tab] of Object.entries(sections)){
 const entry=state.catalogs[kind],query=fold($(tab+"-search").value.trim()),status=$(tab+"-status").value;
 const selected=new Set(entry.selected),count=catalogTotal(entry),max=kind==="fishing"?72:81;$(tab+"-total").textContent=count+"/"+max;$(tab+"-bar").value=count;
 $(tab+"-legacy").hidden=!entry.unassigned;$(tab+"-legacy-text").textContent=entry.unassigned+" itens da contagem anterior ainda não identificados. Marque os itens corretos para baixar este saldo sem duplicar o total.";
 let visible=0;
 for(const {name,v,card,input} of rows[kind]){const done=selected.has(name);if(input)input.checked=done;card.classList.toggle("complete",done);
 let match=fold(name+" "+englishItem(kind,name)+" "+(kind==="fishing"?v.place:v.ingredients.map(i=>i[0]).join(" ")+" "+v.unlock+" "+v.buff)).includes(query);
 if(status==="pending")match=match&&!v.extra&&!done;else if(status==="done")match=match&&done;
 if(kind==="fishing"){
 const season=$("pesca-season").value,weather=$("pesca-weather").value,method=$("pesca-method").value,hour=$("pesca-hour").value;
 match=match&&(!season||v.seasons.includes(season)||v.island)&&(!weather||v.weather==="Qualquer"||fold(v.weather).includes(fold(weather)))&&(!method||v.method===method)&&matchesHour(v.time,hour);
 }else{const unlock=$("receitas-unlock").value;match=match&&(!unlock||unlockType(v)===unlock)}
 card.hidden=!match;if(match)visible++;
 }
 $(tab+"-empty").hidden=visible>0;localText($(tab+"-result"),visible+" resultado(s)");
 }
 }
 refresh();return {open,refresh,guideMatch};
}
