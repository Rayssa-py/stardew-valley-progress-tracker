import {giftEN,giftRuleEN} from "./idioma-v1.js?v=1";
import {dualText} from "./guias-en.js?v=28";
import {englishItem,bilingualLabel} from "./catalogos-en.js?v=26";
import {chooseLanguage,language,localText,refreshLocalized,translate} from "./idioma.js?v=28";
import {mountLaunch} from "./lancamento.js?v=27";
import {mountExtras} from "./expansoes.js?v=16";
import {mountSecrets,mountWaivers} from "./segredos.js?v=17";
import {mountSkills} from "./habilidades.js?v=15";
import {mountCenter} from "./centro-avancado.js?v=19";
import {mountSchedules} from "./rotinas-dados.js?v=21";
import {rewards} from "./centro-dados.js?v=13";
import {supabase} from "./supabase.js";
import {buscarPerfil,mensagemPerfil,tiposFazenda,animais,farmIdFromURL,editFarmURL,minhasFazendasURL} from "./perfil.js?v=18";
import {mountCollections} from "./colecoes.js?v=28";
import {mountGuides} from "./guias.js?v=28";
import {guideMatch} from "./guias-dados.js?v=11";
import {mountIsland} from "./ilha.js?v=15";
import {desenharAvatar,normalizarAvatar} from "./avatar.js?v=5";
import {rooms,bundles,villagers,goals,normalize,clamp,bundleCount,centerCount,centerMax,friendshipCount,goalCount,basePerfection,perfection} from "./progresso-dados.js?v=18";
import {catalogs,toggleCatalog,catalogTotal} from "./catalogos.js?v=9";
import {pixelItem,genericPortrait} from "./pixel-icons.js?v=24";
import {giftTastes,universalGifts,giftLevels,individualGiftItems,villagerWiki} from "./presentes.js?v=10";

const $=id=>document.getElementById(id);
const create=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined){if(typeof txt==="string"&&translate(txt,"en")!==txt)localText(el,txt);else el.textContent=txt}return el};
const wiki=(page,label="Consultar na Wiki ↗")=>{const a=create("a","",label);a.href="https://stardewvalleywiki.com/"+page;a.target="_blank";a.rel="noopener noreferrer";return a};
const login=new URL("../index.html",location.href).href;
const tabs={inicio:"Início",perfil:"Meu perfil",centro:"Centro Comunitário",perfeicao:"Perfeição",relacionamentos:"Relacionamentos",ilha:"Ilha Gengibre",recados:"Recados secretos",pesca:"Pesca",receitas:"Receitas",fabricacao:"Fabricação",calendario:"Calendário",museu:"Museu",canais:"Canais"};
const farmId=farmIdFromURL();let islandUI=null,guideUI=null,collectionsUI=null,secretsUI=null,waiversUI=null,extrasUI=null,launchUI=null;
let serverUpdatedAt=null,userId,state=normalize(),ready=false,rev=0,saved=0,timer,activeSave=null;
const trackingControls=[],bundleViews=[],roomViews=[],villagerViews=[],goalViews=[];
function notice(text){localText($("mensagem-dashboard"),text);$("mensagem-dashboard").hidden=!text}
let conflictVisible=false;
function status(text,retry=false){localText($("save-status"),text);$("retry").hidden=!retry}
function showSaveConflict(){conflictVisible=true;$("save-conflict").hidden=false}
$("conflict-export").addEventListener("click",()=>$("download-progress").click());
function thumb(name,group){const el=create("span","item-thumb");el.append(pixelItem(name,group));el.setAttribute("aria-hidden","true");return el}
function track(el){trackingControls.push(el);el.disabled=!ready;return el}
const englishTabs={inicio:"Home",perfil:"My profile",centro:"Community Center",perfeicao:"Perfection",relacionamentos:"Friendship",ilha:"Ginger Island",recados:"Secret Notes",pesca:"Fishing",receitas:"Recipes",fabricacao:"Crafting",calendario:"Calendar",museu:"Museum",canais:"Channels"};let navLang=language();const langSelect=$("nav-language");langSelect.value=navLang;function translateNav(){refreshLocalized(navLang);document.querySelectorAll("[data-en-placeholder][data-pt-placeholder]").forEach(el=>{el.placeholder=navLang==="en"?el.dataset.enPlaceholder:el.dataset.ptPlaceholder});document.querySelectorAll("[data-en-aria][data-pt-aria]").forEach(el=>el.setAttribute("aria-label",navLang==="en"?el.dataset.enAria:el.dataset.ptAria));document.querySelectorAll("[data-en][data-pt]").forEach(el=>{el.textContent=navLang==="en"?el.dataset.en:el.dataset.pt;el.lang=navLang});document.querySelectorAll("[data-tab]").forEach(btn=>{const span=btn.querySelector("span");if(span){span.textContent=(navLang==="en"?englishTabs:tabs)[btn.dataset.tab];span.lang=navLang}})}langSelect.addEventListener("change",()=>{navLang=chooseLanguage(langSelect.value);translateNav();showTab()});for(const id of ["save-status","conflict-title","conflict-export"])localText($(id),$(id).textContent.trim());const conflictCopy=$("save-conflict").querySelector("p");localText(conflictCopy,conflictCopy.textContent.trim());translateNav();
function showTab(){const tab=location.hash.slice(1);const name=Object.hasOwn(tabs,tab)?tab:"inicio";for(const key of Object.keys(tabs))$(key).hidden=key!==name;
 document.querySelectorAll("[data-tab]").forEach(btn=>{if(btn.dataset.tab===name)btn.setAttribute("aria-current","page");else btn.removeAttribute("aria-current")});$("section-label").textContent=(navLang==="en"?englishTabs:tabs)[name];$("section-label").lang=navLang;}
document.querySelectorAll("[data-tab],[data-go]").forEach(btn=>btn.addEventListener("click",()=>{location.hash=btn.dataset.tab||btn.dataset.go;window.scrollTo(0,0)}));
const mobileMenu=$("mobile-menu"),menu=$("main-menu"),narrow=matchMedia("(max-width:760px)");
function syncMenu(){menu.hidden=narrow.matches;mobileMenu.setAttribute("aria-expanded",String(!menu.hidden))}
mobileMenu.addEventListener("click",()=>{menu.hidden=!menu.hidden;mobileMenu.setAttribute("aria-expanded",String(!menu.hidden))});
narrow.addEventListener("change",syncMenu);syncMenu();
menu.addEventListener("click",e=>{if(e.target.closest("[data-tab]")){if(narrow.matches){menu.hidden=true;mobileMenu.setAttribute("aria-expanded","false")}requestAnimationFrame(()=>$("main-content").focus({preventScroll:true}))}});
menu.addEventListener("keydown",e=>{if(e.key==="Escape"&&narrow.matches){e.preventDefault();menu.hidden=true;mobileMenu.setAttribute("aria-expanded","false");mobileMenu.focus()}});
document.querySelector(".skip-link").addEventListener("click",e=>{e.preventDefault();$("main-content").focus()});
window.addEventListener("hashchange",showTab);showTab();
function changed(){if(!ready)return;rev++;refresh();if(conflictVisible){status("Conflito: alterações locais não salvas.",false);return}status("Alterações pendentes…");clearTimeout(timer);timer=setTimeout(flush,400)}
async function writeProgress(snapshot){
 const stamp=new Date(Math.max(Date.now(),serverUpdatedAt?Date.parse(serverUpdatedAt)+1:0)).toISOString();
 const row={state:snapshot,updated_at:stamp};
 let result;
 if(serverUpdatedAt===null)result=await supabase.from("farm_save_progress").insert({...row,farm_id:farmId,user_id:userId}).select("updated_at").single();
 else result=await supabase.from("farm_save_progress").update(row).eq("farm_id",farmId).eq("user_id",userId).eq("updated_at",serverUpdatedAt).select("updated_at").maybeSingle();
 if(result.error){if(result.error.code==="23505")throw Error("CONFLICT");throw result.error}
 if(!result.data)throw Error("CONFLICT");serverUpdatedAt=result.data.updated_at;
}
async function replaceProgress(snapshot){
 $("painel-dashboard").inert=true;
 try{if(!await flush())throw Error("Salvamento pendente; exporte o progresso e recarregue antes de importar.");await writeProgress(snapshot);rev=saved;location.reload()}
 catch(e){$("painel-dashboard").inert=false;if(e.message==="CONFLICT"){showSaveConflict();status("Conflito: outra aba salvou. Exporte seu progresso e recarregue.",false)}throw Error(e.message==="CONFLICT"?"Outra aba alterou a fazenda. Exporte seu progresso e recarregue antes de tentar novamente.":e.message||"Falha ao salvar a importação.")}
}
async function deleteAccount(){
 if(!await flush())throw Error("Não foi possível salvar. Exporte seu progresso antes de excluir.");
 const {data,error}=await supabase.functions.invoke("delete-account",{body:{confirmation:"EXCLUIR"}});
 if(error||data?.deleted!==true)throw Error("Exclusão não concluída. A função do Supabase precisa estar publicada e configurada; sua conta não foi confirmada como excluída.");
 ready=false;rev=saved;await supabase.auth.signOut({scope:"local"});location.replace(login);
}
async function flush(){
 clearTimeout(timer);
 if(!ready||saved===rev)return true;
 if(conflictVisible)return false;
 if(activeSave)return activeSave;
 activeSave=(async()=>{
  while(saved!==rev){
   const target=rev,snapshot=JSON.parse(JSON.stringify(state));status("Salvando…");
   try{
    await writeProgress(snapshot);
    saved=target;
   }catch(e){if(e.message==="CONFLICT"){showSaveConflict();status("Conflito: outra aba salvou. Exporte seu progresso e recarregue.",false)}else status("Não foi possível salvar.",true);return false}
  }
  status("✓ Progresso salvo");return true;
 })();
 try{return await activeSave}finally{activeSave=null}
}
$("retry").addEventListener("click",flush);
window.addEventListener("beforeunload",e=>{if(saved!==rev){e.preventDefault();e.returnValue=""}});
function localizedItem(el,name){const kind=["shipping","fishing","cooking","crafting","museum"].find(k=>englishItem(k,name)!==name);return kind?bilingualLabel(el,kind,name):el}
function renderRooms(){
 for(const room of rooms){
  const opt=create("option","",room.name);opt.value=room.id;$("room-filter").append(opt);
  const details=create("details","room");details.open=true;
  const summary=create("summary");const title=create("span","",room.icon+" "+room.name+" · "+rewards[room.id]);title.dataset.pt=room.icon+" "+room.name+" · "+rewards[room.id];title.dataset.en=room.icon+" "+translate(room.name,"en")+" · "+translate(rewards[room.id],"en");const count=create("span");summary.append(title,count);details.append(summary);
  const grid=create("div","bundle-grid");
  for(const b of room.bundles){
   const box=create("article","bundle");const head=create("div","bundle-header");const badge=create("span");head.append(create("h3","",b.name),badge);box.append(head);
   if(b.required<b.items.length)box.append(create("small","", "Escolha "+b.required+" de "+b.items.length+" entregas"));
   b.items.forEach((item,i)=>{const label=create("label");const input=track(create("input"));input.type="checkbox";input.checked=state.bundles[b.id].includes(i);input.addEventListener("change",()=>{const selected=new Set(state.bundles[b.id]);if(input.checked)selected.add(i);else selected.delete(i);state.bundles[b.id]=[...selected];changed()});label.append(input,thumb(item,room.id),localizedItem(create("span","",item),item));const match=guideMatch(item);if(match){const wrapper=create("div","bundle-guide-row");const btn=create("button","guide-info","Ver ficha");btn.type="button";btn.setAttribute("aria-label","Consultar "+item);btn.addEventListener("click",()=>guideUI?.open(match.kind,match.name));wrapper.append(label,btn);box.append(wrapper)}else box.append(label)});
   grid.append(box);bundleViews.push({b,box,badge});
  }
  details.append(grid);$("rooms").append(details);roomViews.push({room,details,count});
 }
 $("room-filter").addEventListener("change",()=>{for(const v of roomViews)v.details.hidden=$("room-filter").value!=="all"&&$("room-filter").value!==v.room.id});
}
function renderGoals(){
 for(const g of goals){
  const box=create("article","goal");box.append(create("h3","",g.icon+" "+g.name));
  const label=create("label");const count=create("strong");const bar=create("progress");bar.max=g.max;bar.setAttribute("aria-label",g.name);
  if(g.id==="friendship"){const btn=create("button","secondary","Editar amizades");btn.addEventListener("click",()=>location.hash="relacionamentos");box.append(btn)}
  else if(g.id==="level"){const btn=create("button","secondary","Editar habilidades →");btn.addEventListener("click",()=>{location.hash="perfil";window.scrollTo(0,0)});box.append(btn)}
  else if(g.id==="walnuts"){const btn=create("button","secondary","Ver mapa e checklist →");btn.addEventListener("click",()=>location.hash="ilha");box.append(btn)}
  else if(g.id==="crafting"){const btn=create("button","secondary","Abrir guia de fabricação →");btn.addEventListener("click",()=>{location.hash="fabricacao";window.scrollTo(0,0)});box.append(btn)}
  else if(g.id==="fishing"||g.id==="cooking"){const btn=create("button","secondary",g.id==="fishing"?"Abrir guia de pesca →":"Abrir livro de receitas →");btn.addEventListener("click",()=>{location.hash=g.id==="fishing"?"pesca":"receitas";window.scrollTo(0,0)});box.append(btn)}
  else if(catalogs[g.id]){const btn=create("button","secondary","Abrir lista de itens →");btn.addEventListener("click",()=>openCatalog(g));box.append(btn)}
  else{const input=track(create("input"));input.type="number";input.min=0;input.max=g.max;input.step=1;input.value=state.counts[g.id];label.append("Concluído: ",input," / "+g.max);input.addEventListener("change",()=>{state.counts[g.id]=clamp(input.value,g.max);input.value=state.counts[g.id];changed()});box.append(label)}
  box.append(count,bar,create("small","",g.weight+"% da perfeição"+(g.all?" · exige todas as metas":"")),wiki(g.wiki));$("goals").append(box);goalViews.push({g,count,bar});
 }
}

let activeVillager=null,activeGift="love";
function giftTile(name){
 const el=create("li","gift-item");el.append(thumb(name,""),dualText(create("span"),name,giftEN[name]||name));return el;
}
function openGifts(v){
 activeVillager=v;activeGift="love";dualText($("gift-title"),"Presentes de "+v.name,"Gifts for "+translate(v.name,"en"));
 $("gift-portrait").replaceChildren(genericPortrait(v.id));$("gift-portrait").href=villagerWiki(v.id);$("gift-portrait").dataset.ptAria="Consultar retrato oficial de "+v.name+" na Wiki";$("gift-portrait").dataset.enAria="View "+translate(v.name,"en")+"’s official portrait on the Wiki";$("gift-portrait").setAttribute("aria-label",navLang==="en"?$("gift-portrait").dataset.enAria:$("gift-portrait").dataset.ptAria);$("gift-wiki").href=villagerWiki(v.id);
 $("gift-search").value="";renderGifts();$("gift-dialog").showModal();$("gift-search").focus();
}
function renderGifts(){
 if(!activeVillager)return;
 const id=activeVillager.id,level=giftLevels.find(l=>l.id===activeGift),data=giftTastes[id]?.[activeGift];
 $("gift-tabs").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.gift===activeGift)));
 dualText($("gift-category"),level.name+" · "+level.points+" pontos de amizade",translate(level.name,"en")+" · "+level.points+" friendship points");
 const query=searchText($("gift-search").value.trim());
 const individual=individualGiftItems(id,activeGift);
 const matches=name=>[name,giftEN[name]||name].some(n=>searchText(n).includes(query));
 const matched=individual.filter(matches);
 $("gift-items").replaceChildren(...matched.map(giftTile));
 $("gift-empty").hidden=matched.length>0;
 const rules=(data?.rules||[]);$("gift-rules").replaceChildren(...rules.map(rule=>dualText(create("li"),rule,giftRuleEN[rule]||rule)));
 $("gift-rules-box").hidden=rules.length===0;
 // A lista universal é separada: regras e preferências individuais prevalecem.
 const universal=universalGifts[activeGift];
 $("gift-universal").hidden=activeGift==="love";
 $("gift-universal-items").replaceChildren(...universal.items.filter(matches).map(giftTile));
 $("gift-universal-rules").replaceChildren(...universal.rules.map(r=>dualText(create("li"),r,giftRuleEN[r]||r)));
 $("gift-universal").open=!!query;
}
for(const g of giftLevels){
 const button=create("button","gift-tab",g.icon+" "+g.name);button.dataset.gift=g.id;button.type="button";
 button.addEventListener("click",()=>{activeGift=g.id;renderGifts()});$("gift-tabs").append(button);
}
$("gift-search").addEventListener("input",renderGifts);langSelect.addEventListener("change",()=>{if(activeVillager)renderGifts()});
$("gift-close").addEventListener("click",()=>$("gift-dialog").close());
$("gift-dialog").addEventListener("close",()=>{activeVillager=null});

const schedulesUI=mountSchedules({wiki:villagerWiki,getDate:()=>state.gameDay});
function renderVillagers(){
 for(const v of villagers){
  const box=create("article","villager");const head=create("div","villager-head");const initials=create("a","villager-emblem");initials.href=villagerWiki(v.id);initials.target="_blank";initials.rel="noopener noreferrer";initials.setAttribute("aria-label","Consultar retrato oficial de "+v.name+" na Wiki");initials.title="Ilustração original — abrir retrato oficial na Wiki";initials.append(genericPortrait(v.id));const title=create("h3","",v.name);head.append(initials,title);
  const hearts=create("div","hearts");hearts.setAttribute("aria-hidden","true");const goal=create("small","","Meta: "+v.target+" corações");
  const label=create("label");const select=track(create("select"));select.setAttribute("aria-label","Corações de "+v.name);
  for(let n=0;n<=v.max;n++){const opt=create("option","",String(n));opt.value=n;select.append(opt)}select.value=state.hearts[v.id];select.addEventListener("change",()=>{state.hearts[v.id]=clamp(select.value,v.max);changed()});
  label.append(localText(create("span"),"Corações: "),select);const giftsBtn=create("button","secondary gift-open","Ver presentes →");giftsBtn.addEventListener("click",()=>openGifts(v));const portraitLink=create("a","","Ver retrato oficial na Wiki ↗");portraitLink.href=villagerWiki(v.id);portraitLink.target="_blank";portraitLink.rel="noopener noreferrer";const scheduleBtn=create("button","secondary","Horários e locais →");scheduleBtn.type="button";scheduleBtn.addEventListener("click",()=>schedulesUI.open(v));box.append(head,hearts,goal,label,giftsBtn,scheduleBtn,portraitLink);$("villagers").append(box);villagerViews.push({v,box,hearts,goal});
 }
 $("villager-search").addEventListener("input",filterVillagers);
 $("villager-filter").addEventListener("change",filterVillagers);
}
const searchText=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function filterVillagers(){
 const query=searchText($("villager-search").value.trim()),filter=$("villager-filter").value;let visible=0;
 for(const {v,box} of villagerViews){const complete=state.hearts[v.id]>=v.target;box.hidden=!(searchText(v.name+" "+v.id).includes(query)&&(filter==="all"||(filter==="complete"?complete:!complete)));if(!box.hidden)visible++}
 $("no-villagers").hidden=visible>0;
}

let currentCatalog=null, catalogRows=[];
function openCatalog(g){
 currentCatalog=g;catalogRows=[];
 $("catalog-title").textContent=g.icon+" "+g.name;
 $("catalog-search").value="";$("catalog-filter").value="all";
 $("catalog-items").replaceChildren();
 const entry=state.catalogs[g.id];
 for(const name of catalogs[g.id]){
  const row=create("label","catalog-item");
  const input=create("input");input.type="checkbox";input.disabled=!ready;input.checked=entry.selected.includes(name);
  input.addEventListener("change",()=>{
   toggleCatalog(entry,name,input.checked);
   state.counts[g.id]=catalogTotal(entry);
   changed();refreshCatalog();
  });
  row.append(thumb(name,g.id),bilingualLabel(create("span","catalog-name",name),g.id,name),input);
  $("catalog-items").append(row);catalogRows.push({row,name,input});
 }
 $("catalog-clear").disabled=!ready;
 refreshCatalog();$("catalog-dialog").showModal();$("catalog-search").focus();
}
function refreshCatalog(){
 if(!currentCatalog)return;
 const g=currentCatalog,entry=state.catalogs[g.id],n=catalogTotal(entry);
 $("catalog-count").textContent=n+" de "+g.max+" · "+entry.selected.length+" identificados";
 $("catalog-bar").max=g.max;$("catalog-bar").value=n;
 $("catalog-legacy").hidden=entry.unassigned===0;
 $("catalog-legacy-text").textContent=entry.unassigned+" item(ns) da contagem anterior ainda não identificados. Ao marcar os itens corretos, esse saldo diminui sem duplicar o progresso.";
 const q=searchText($("catalog-search").value.trim()),f=$("catalog-filter").value;
 let visible=0;
 for(const {row,name,input} of catalogRows){
  const done=entry.selected.includes(name);input.checked=done;row.classList.toggle("complete",done);
  row.hidden=!(searchText(name+" "+englishItem(g.id,name)).includes(q)&&(f==="all"||(f==="done"?done:!done)));if(!row.hidden)visible++;
 }
 $("catalog-empty").hidden=visible>0;
}
$("catalog-search").addEventListener("input",refreshCatalog);
$("catalog-filter").addEventListener("change",refreshCatalog);
$("catalog-clear").addEventListener("click",()=>{
 if(!ready||!currentCatalog)return;
 const entry=state.catalogs[currentCatalog.id];
 if(entry.unassigned&&confirm("Remover apenas a contagem antiga não identificada? Os itens marcados serão preservados.")){
  entry.unassigned=0;state.counts[currentCatalog.id]=catalogTotal(entry);changed();refreshCatalog();
 }
});
$("catalog-close").addEventListener("click",()=>$("catalog-dialog").close());
$("catalog-dialog").addEventListener("close",()=>{currentCatalog=null;catalogRows=[];$("catalog-items").replaceChildren()});

function refresh(){
 const c=centerCount(state),f=friendshipCount(state),p=perfection(state);
 const formatted=Math.min(p<100?99.9:100,p).toLocaleString("pt-BR",{maximumFractionDigits:1})+"%";
 const metrics={centro:[c,c+"/"+centerMax(state)],perfeicao:[p,formatted],amizades:[f,f+"/34"],ilha:[state.counts.walnuts,state.counts.walnuts+"/130"],pesca:[catalogTotal(state.catalogs.fishing),catalogTotal(state.catalogs.fishing)+"/72"],receitas:[catalogTotal(state.catalogs.cooking),catalogTotal(state.catalogs.cooking)+"/81"],fabricacao:[catalogTotal(state.catalogs.crafting),catalogTotal(state.catalogs.crafting)+"/149"],museu:[state.museum.length,state.museum.length+"/95"]};
 for(const [id,[value,label]] of Object.entries(metrics)){document.querySelectorAll('[data-metric="'+id+'"]').forEach(el=>el.textContent=label);document.querySelectorAll('[data-bar="'+id+'"]').forEach(el=>{if(id==="centro")el.max=centerMax(state);el.value=value;el.setAttribute("aria-label",(tabs[id]||tabs.relacionamentos)+": "+label)})}
 for(const {b,box,badge} of bundleViews){const n=bundleCount(b,state);badge.textContent=n+"/"+b.required;box.classList.toggle("complete",n===b.required)}
 for(const {room,count} of roomViews)count.textContent=room.bundles.filter(b=>bundleCount(b,state)===b.required).length+"/"+room.bundles.length;
 for(const {g,count,bar} of goalViews){const n=goalCount(g,state);localText(count,n+" de "+g.max);bar.value=n}
 for(const {v,box,hearts,goal} of villagerViews){const n=state.hearts[v.id];hearts.textContent="♥".repeat(Math.min(n,v.target))+"♡".repeat(Math.max(0,v.target-n));const done=n>=v.target;box.classList.toggle("complete",done);localText(goal,done?"✓ Objetivo atingido":"Meta: "+v.target+" corações")}
 filterVillagers();islandUI?.refresh();guideUI?.refresh();collectionsUI?.refresh();secretsUI?.refresh();waiversUI?.refresh();extrasUI?.refresh();launchUI?.refresh();
}
async function init(){
 const {data,error}=await supabase.auth.getUser();if(error||!data.user){location.replace(login);return}
 if(!farmId){location.replace(minhasFazendasURL());return}
 userId=data.user.id;const meta=data.user.user_metadata||{};$("nome-jogador").textContent=meta.nome||meta.full_name||meta.name||"Fazendeiro";
 try{
  const {data:perfil,error:err}=await buscarPerfil(userId,farmId);if(err)throw err;
  if(!perfil){const dest=new URL(minhasFazendasURL());dest.searchParams.set("aviso","acesso");location.replace(dest.href);return}
  $("nome-jogador").textContent=perfil.player_name;$("farm-mini").textContent=perfil.farm_name;delete $("nome-fazenda-dashboard").dataset.en;delete $("nome-fazenda-dashboard").dataset.pt;$("nome-fazenda-dashboard").textContent=perfil.farm_name;
  $("perfil-nome").textContent=perfil.player_name;localText($("perfil-tipo"),tiposFazenda[perfil.farm_type]||"Fazenda");localText($("perfil-pet"),animais[perfil.pet]||"Não escolhido");$("perfil-favorita").textContent=perfil.favorite_thing||"—";
  $("editar-fazenda").href=editFarmURL(farmId);
  const av=normalizarAvatar(perfil.avatar);$("perfil-pet-name").textContent=av.petName||"—";
  const list=$("perfil-pets-list");list.replaceChildren();$("perfil-pets-label").hidden=$("perfil-pets-list").hidden=!(av.pets||[]).length;
  for(const pet of av.pets||[]){const li=document.createElement("div"),kind=document.createElement("span");localText(kind,animais[pet.type]);li.append(document.createTextNode(pet.name?pet.name+" · ":""),kind);list.append(li)}
  desenharAvatar($("avatar-dashboard"),av,perfil.pet);
  try{
   const {data:row,error:errProgress}=await supabase.from("farm_save_progress").select("state,updated_at").eq("user_id",userId).eq("farm_id",farmId).maybeSingle();if(errProgress)throw errProgress;
   state=normalize(row?.state);serverUpdatedAt=row?.updated_at??null;ready=true;status("✓ Progresso sincronizado");
  }catch(e){status("Progresso indisponível");notice(["PGRST205","42P01"].includes(e?.code)?"O banco de progresso ainda precisa da nova migração do Supabase. Por enquanto, as listas estão disponíveis apenas para consulta.":"Não foi possível carregar seu progresso. Atualize a página para tentar novamente. Os controles estão bloqueados para evitar perda de dados.")}
 }catch(e){notice(mensagemPerfil(e));status("Perfil indisponível")}
 guideUI=mountGuides({state,ready,onChange:changed});collectionsUI=mountCollections({state,ready,onChange:changed,openGuide:(kind,name)=>guideUI.open(kind,name),openGifts:name=>{const v=villagers.find(x=>x.name===name);if(v)openGifts(v)}});renderRooms();mountCenter({state,ready,onChange:changed,thumb,guideMatch,openGuide:(kind,name)=>guideUI.open(kind,name)});mountSkills({state,ready,onChange:changed});renderGoals();renderVillagers();islandUI=mountIsland({state,ready,onChange:changed});secretsUI=mountSecrets({state,ready,onChange:changed,openWalnut:id=>islandUI.openWalnut(id)});waiversUI=mountWaivers({state,ready,onChange:changed,basePerfection});extrasUI=mountExtras({state,ready,onChange:changed,thumb,goalCount,goals});launchUI=mountLaunch({state,ready,onChange:changed,normalize,villagers,activeBundles:()=>state.center.mode==="standard"?bundles.filter(b=>bundleCount(b,state)<b.required).flatMap(b=>b.items.filter((_,i)=>!state.bundles[b.id].includes(i))):[],guide:guideUI,replaceProgress,deleteAccount,perfection,calendar:collectionsUI});refresh();translateNav();$("carregando").hidden=true;$("painel-dashboard").hidden=false;
}
$("trocar-fazenda").addEventListener("click",async()=>{const btn=$("trocar-fazenda");btn.disabled=true;try{const ok=await flush();if(!ok&&!confirm(translate("Progresso pendente não salvo. Trocar de fazenda mesmo assim?")))return;rev=saved;location.assign(minhasFazendasURL())}finally{btn.disabled=false}});
$("btn-sair").addEventListener("click",async()=>{
 const btn=$("btn-sair");btn.disabled=true;
 try{const ok=await flush();if(!ok&&!confirm(translate("Seu último progresso não foi salvo. Deseja sair mesmo assim?")))return;
 const {error}=await supabase.auth.signOut();if(error)throw error;rev=saved;location.replace(login)}
 catch(e){notice("Não foi possível sair da conta. Tente novamente.")}
 finally{btn.disabled=false}
});
supabase.auth.onAuthStateChange(event=>{if(event==="SIGNED_OUT"){rev=saved;location.replace(login)}});
init().catch(()=>{$("carregando").textContent="Não foi possível carregar a fazenda. Atualize a página para tentar novamente."});

