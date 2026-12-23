import {localText} from "./idioma.js?v=27";
import {chosenItems,remixDone,lost,joja,rewards} from "./centro-dados.js?v=13";
import {remixRooms} from "./progresso-dados.js?v=17";
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
export function mountCenter({state,ready,onChange,thumb,guideMatch,openGuide}){
 const c=state.center,root=document.getElementById("advanced-center"),mode=document.getElementById("center-mode"),standard=document.getElementById("standard-center"),filter=document.getElementById("room-filter"),extra=document.getElementById("center-extra");
 mode.value=c.mode;mode.disabled=!ready;
 const toggle=(arr,i,checked)=>checked?[...new Set([...arr,i])]:arr.filter(x=>x!==i);
 function itemRow(name,group,checked,change){
  const row=el("div","bundle-guide-row"),label=el("label"),input=el("input");input.type="checkbox";input.checked=checked;input.disabled=!ready;input.addEventListener("change",()=>{change(input.checked);onChange()});
  label.append(input,thumb(name,group),el("span","",name));row.append(label);
  const match=guideMatch(name);if(match){const button=el("button","guide-info","Ver ficha");button.type="button";button.addEventListener("click",()=>openGuide(match.kind,match.name));row.append(button)}
  return row;
 }
 function resetConfig(b,next){c.config[b.id]=next;c.deliveries[b.id]=c.deliveries[b.id].filter(i=>next.includes(i));onChange();draw()}
 function drawBundle(b,room){
  const box=el("article","bundle");const header=el("div","bundle-header"),badge=el("span");header.append(el("h3","",b.name),badge);box.append(header);
  const current=chosenItems(b,c);
  if(b.groups||b.draw<b.items.length){
   const details=el("details","center-config"),sum=el("summary","","Ajustar itens sorteados no seu jogo");details.append(sum,el("p","note","Escolha as opções que aparecem no seu save. Trocar um item desmarca apenas a entrega desse item."));
   const groups=b.groups||Array.from({length:b.draw},(_,i)=>b.items.map((_,j)=>j));
   groups.forEach((group,i)=>{const label=el("label");label.append("Opção "+(i+1)+": ");const select=el("select");select.disabled=!ready;for(const n of group){const opt=el("option","",b.items[n]);opt.value=n;opt.disabled=!b.groups&&current.includes(n)&&current[i]!==n;select.append(opt)}select.value=current[i];select.addEventListener("change",()=>{const next=[...current];next[i]=Number(select.value);resetConfig(b,next)});label.append(select);details.append(label)});
   box.append(details);
  }
  box.append(el("small","","Entregue "+b.required+" de "+current.length+" itens"));
  const update=()=>{const n=Math.min(b.required,c.deliveries[b.id].length);badge.textContent=n+"/"+b.required;box.classList.toggle("complete",remixDone(b,c));const container=box.closest(".room");if(container){const counter=container.querySelector(".remix-room-count");const roomData=remixRooms.find(r=>r.id===container.dataset.room);counter.textContent=roomData.slots.filter(s=>remixDone(s.options.find(x=>x.id===c.choices[s.id]),c)).length+"/"+roomData.slots.length}};
  for(const i of current)box.append(itemRow(b.items[i],room.id,c.deliveries[b.id].includes(i),checked=>{c.deliveries[b.id]=toggle(c.deliveries[b.id],i,checked);update()}));
  update();return box;
 }
 function draw(){
  standard.hidden=c.mode!=="standard";root.replaceChildren();extra.replaceChildren();
  localText(document.getElementById("center-unit"),c.mode==="joja"?"Projetos concluídos":"Conjuntos concluídos");delete document.getElementById("center-unit").dataset.pt;delete document.getElementById("center-unit").dataset.en;
  if(c.mode==="remixed"){
   root.append(el("p","note","Selecione em cada sala os conjuntos que aparecem no seu jogo e ajuste os itens sorteados. Os conjuntos padrão continuam salvos separadamente."));
   for(const room of remixRooms){
    const details=el("details","room");details.open=true;details.dataset.room=room.id;
    const summary=el("summary"),count=el("span","remix-room-count");
    count.textContent=room.slots.filter(s=>remixDone(s.options.find(b=>b.id===c.choices[s.id]),c)).length+"/"+room.slots.length;summary.append(el("span","",room.icon+" "+room.name+" · "+rewards[room.id]),count);details.append(summary);
    const grid=el("div","bundle-grid");
    for(const slot of room.slots){const wrap=el("div","remix-slot");const b=slot.options.find(x=>x.id===c.choices[slot.id]);if(slot.options.length>1){const label=el("label","remix-choice","Conjunto no seu save");const select=el("select");select.disabled=!ready;for(const x of slot.options){const option=el("option","",x.name);option.value=x.id;option.disabled=room.slots.some(other=>other.id!==slot.id&&c.choices[other.id]===x.id);select.append(option)}select.value=b.id;select.addEventListener("change",()=>{c.choices[slot.id]=select.value;onChange();draw()});label.append(select);wrap.append(label)}wrap.append(drawBundle(b,room));grid.append(wrap)}
    details.append(grid);root.append(details);
   }
  }else if(c.mode==="joja"){
   root.append(el("p","note","Rota alternativa ao Centro Comunitário. A associação custa 5.000g no jogo; marque os projetos já concluídos."));
   const box=el("article","bundle");for(const [id,name,price] of joja)box.append(itemRow(name+" — "+price.toLocaleString("pt-BR")+"g","vault",c.joja.includes(id),checked=>{c.joja=toggle(c.joja,id,checked)}));root.append(box);
   const movie=el("article","bundle");movie.append(el("h3","","Cinema (opcional)"),itemRow("Cinema — 500.000g","vault",c.jojaCinema,checked=>{c.jojaCinema=checked}));extra.append(movie);
  }
  if(c.mode!=="joja"){
   const box=el("article","bundle");const badge=el("span"),header=el("div","bundle-header");header.append(el("h3","","Conjunto perdido — cinema"),badge);box.append(header,el("p","note","Depois da restauração do Centro, entregue 5 dos 6 itens na antiga loja Joja. Não conta nos 30 conjuntos."));
   const update=()=>{badge.textContent=Math.min(5,c.lost.length)+"/5";box.classList.toggle("complete",c.lost.length>=5)};
   for(const [i,name] of lost.items.entries())box.append(itemRow(name,"",c.lost.includes(i),checked=>{c.lost=toggle(c.lost,i,checked);update()}));update();extra.append(box);
  }
 }
 mode.addEventListener("change",()=>{if(!ready)return;c.mode=mode.value;onChange();draw()});draw();
}
