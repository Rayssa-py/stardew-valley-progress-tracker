import {localText,translate,localLabel} from "./idioma.js?v=28";
import {islandRegions,walnutMethods,walnuts,walnutTotal,walnutIdentified,setWalnut} from "./ilha-dados.js?v=10";
const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)localText(e,text);return e};
const search=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
export function mountIsland({state,ready,onChange}){
 let active="west",rows=[],pins=[],regions=[];
 const s=state.walnuts;
 const sum=region=>walnuts.filter(w=>w.region===region).reduce((a,w)=>a+s.items[w.id],0);
 const max=region=>walnuts.filter(w=>w.region===region).reduce((a,w)=>a+w.max,0);
 for(const r of islandRegions){
 const b=el("button","island-region");b.type="button";b.dataset.region=r.id;
 const count=el("small");b.append(el("span","region-icon",r.icon),el("strong","",r.name),count);b.addEventListener("click",()=>{active=r.id;$("ilha-search").value="";$("ilha-filter").value="all";render()});$("ilha-map").append(b);regions.push({r,b,count});
 }
 for(const [id,m] of Object.entries(walnutMethods)){const item=el("span","legend-item");const symbol=el("span","walnut-pin",m.icon);symbol.dataset.method=id;item.append(symbol,el("span","",m.name));$("ilha-legend").append(item)}
 function render(){
 const r=islandRegions.find(x=>x.id===active);localText($("ilha-region-title"),r.icon+" "+r.name);
 $("ilha-zones").replaceChildren();$("ilha-items").replaceChildren();rows=[];pins=[];
 for(const zone of r.zones){
 const box=el("div","island-zone");box.append(el("h3","",zone));const markerBox=el("div","island-pins");
 for(const w of walnuts.filter(x=>x.region===active&&x.zone===zone)){
 const num=walnuts.indexOf(w)+1,m=walnutMethods[w.method];
 const marker=el("button","walnut-pin",m.icon+" "+num);marker.type="button";marker.dataset.method=w.method;marker.title=translate(w.title);localLabel(marker,w.title);
 marker.addEventListener("click",()=>{$("ilha-search").value="";$("ilha-filter").value="all";refresh();const row=rows.find(x=>x.w.id===w.id).row;row.scrollIntoView({block:"center",behavior:"smooth"});row.focus()});
 markerBox.append(marker);pins.push({w,marker});
 const row=el("article","walnut-row");row.tabIndex=-1;
 const info=el("div");const title=el("h3","",num+". "+w.title);info.append(title,el("small","",m.name+" · "+zone),el("p","",w.where));
 const label=el("label","walnut-control");const control=el(w.max===1?"input":"select");
 if(w.max===1){control.type="checkbox"}else for(let n=0;n<=w.max;n++){const option=el("option","",n+" / "+w.max);option.value=n;control.append(option)}
 control.disabled=!ready;localLabel(control,"Nozes obtidas: "+w.title);const count=el("strong");
 control.addEventListener("change",()=>{if(!ready)return;setWalnut(s,w.id,w.max===1?Number(control.checked):Number(control.value));state.counts.walnuts=walnutTotal(s);onChange()});
 label.append(count,control);row.append(info,label);$("ilha-items").append(row);rows.push({w,row,control,count});
 }
 box.append(markerBox);$("ilha-zones").append(box);
 }
 refresh();
 }
 function refresh(){
 const n=walnutTotal(s);$("ilha-total").textContent=n+"/130";$("ilha-progress").value=n;localText($("ilha-identified"),walnutIdentified(s)+" localizadas de 130");
 $("ilha-old").hidden=!s.unassigned;localText($("ilha-old-text"),s.unassigned+" nozes da contagem antiga ainda não identificadas. Ao marcar as fontes corretas, o saldo diminui sem duplicar a contagem.");
 $("ilha-clear").disabled=!ready;
 for(const {r,b,count} of regions){count.textContent=sum(r.id)+"/"+max(r.id);b.setAttribute("aria-pressed",String(active===r.id))}
 localText($("ilha-region-progress"),sum(active)+"/"+max(active)+" nozes");
 for(const {w,marker} of pins){marker.classList.toggle("done",s.items[w.id]===w.max);marker.title=translate(w.title);localLabel(marker,w.title+": "+s.items[w.id]+" de "+w.max+" nozes")}
 const q=search($("ilha-search").value.trim()),f=$("ilha-filter").value;let visible=0;
 for(const {w,row,control,count} of rows){const n=s.items[w.id],done=n===w.max;count.textContent=n+"/"+w.max;row.classList.toggle("complete",done);if(w.max===1)control.checked=done;else control.value=n;row.hidden=!(search([w.title,w.where,w.zone,walnutMethods[w.method].name].flatMap(x=>[x,translate(x,"en")]).join(" ")).includes(q)&&(f==="all"||(f==="done"?done:!done)));if(!row.hidden)visible++}
 $("ilha-empty").hidden=visible>0;
 }
 $("ilha-search").addEventListener("input",refresh);$("ilha-filter").addEventListener("change",refresh);
 $("ilha-clear").addEventListener("click",()=>{if(ready&&s.unassigned&&confirm(translate("Remover apenas a contagem antiga não identificada?"))){s.unassigned=0;state.counts.walnuts=walnutTotal(s);onChange()}});
 $("nav-language").addEventListener("change",refresh);render();return {refresh,openWalnut(id){const w=walnuts.find(x=>x.id===id);if(!w)return false;active=w.region;$("ilha-search").value="";$("ilha-filter").value="all";render();const row=rows.find(x=>x.w.id===id)?.row;if(row){row.focus({preventScroll:true});row.scrollIntoView({block:"center",behavior:"smooth"})}return !!row}};
}