import {initLocale,localText} from "./idioma.js?v=28";
import {supabase} from "./supabase.js";
import {listarFazendas,mensagemPerfil,tiposFazenda,animais,dashboardURL,editFarmURL} from "./perfil.js?v=18";
import {desenharAvatar} from "./avatar.js?v=5";
initLocale();
const $=id=>document.getElementById(id);
const login=new URL("../index.html",location.href).href;
const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node};
async function iniciar(){
 $("status-fazendas").hidden=false;localText($("status-fazendas"),"Carregando fazendas…");$("retry-fazendas").hidden=true;$("nova-fazenda").hidden=true;$("importar-fazenda").hidden=true;$("lista-fazendas").hidden=true;
 try{
 const {data,error}=await supabase.auth.getUser();if(error||!data.user){location.replace(login);return}
 const {data:rows,error:err}=await listarFazendas(data.user.id);if(err)throw err;
 const list=$("lista-fazendas");list.replaceChildren();
 for(const farm of rows){
 const a=el("a","farm-option");a.href=dashboardURL(farm.id);
 const canvas=el("canvas","farm-avatar");canvas.width=32;canvas.height=40;canvas.setAttribute("aria-hidden","true");desenharAvatar(canvas,farm.avatar,farm.pet);
 const details=el("div","farm-details"),meta=el("small");meta.append(localText(el("span"),tiposFazenda[farm.farm_type]||"Fazenda"),document.createTextNode(" · "),localText(el("span"),animais[farm.pet]||"Sem animal"));details.append(el("h2","",farm.farm_name),el("p","",farm.player_name),meta,localText(el("span","farm-open"),"Continuar →"));a.append(canvas,details);list.append(a);
 }
 list.hidden=rows.length===0;const denied=new URLSearchParams(location.search).get("aviso")==="acesso";$("status-fazendas").hidden=!denied;if(denied){localText($("status-fazendas"),"Você não tem acesso a essa fazenda ou ela não existe. Escolha uma das suas fazendas.");const url=new URL(location.href);url.searchParams.delete("aviso");history.replaceState(null,"",url.href)};$("nova-fazenda").href=editFarmURL(null);$("nova-fazenda").hidden=false;$("importar-fazenda").hidden=false;
 }catch(error){localText($("status-fazendas"),mensagemPerfil(error));$("retry-fazendas").hidden=false}
}
$("retry-fazendas").addEventListener("click",iniciar);
$("sair").addEventListener("click",async()=>{const btn=$("sair");btn.disabled=true;try{const {error}=await supabase.auth.signOut();if(error)throw error;location.replace(login)}catch{$("status-fazendas").hidden=false;localText($("status-fazendas"),"Não foi possível sair. Tente novamente.")}finally{btn.disabled=false}});
supabase.auth.onAuthStateChange(event=>{if(event==="SIGNED_OUT")location.replace(login)});
iniciar();