import {initLocale,localText,localLabel} from "./idioma.js?v=24";
import { supabase } from "./supabase.js";
import { opcoes, normalizarAvatar, sortearAvatar, desenharAvatar, pelagens } from "./avatar.js?v=4";
import { buscarPerfil, salvarPerfil, mensagemPerfil, farmIdFromURL, dashboardURL, minhasFazendasURL } from "./perfil.js?v=17";

initLocale();
const $=id=>document.getElementById(id);
const form=$("form-fazenda"),status=$("estado-criacao"),salvar=$("salvar-fazenda"),sair=$("sair-criacao");
const urlLogin=new URL("../index.html",location.href).href;
const urlLista=minhasFazendasURL(),farmId=farmIdFromURL();
let avatar=normalizarAvatar(),usuario=null,editando=false,ocupado=false;
const nomes={pele:"Tom de pele",cabelo:"Penteado",camisa:"Modelo da roupa",calca:"Calça ou saia",acessorio:"Acessório",corCamisa:"Cor da roupa"};
const nomesCores=["Terracota","Dourado","Verde","Azul","Lilás","Rosa","Creme","Cinza"];

function mensagem(texto,tipo="info"){
    localText(status,texto);status.className="mensagem "+tipo;status.hidden=false;
}
function atualizarNomes(){
    for(const [target,input,fallback] of [["nome-preview","nome-fazendeiro","Seu fazendeiro"],["fazenda-preview","nome-fazenda","Sua fazenda"]]){const el=$(target),name=$(input).value.trim();if(name){delete el.dataset.localeText;el.removeAttribute("lang");el.textContent=name}else localText(el,fallback)}
}
function atualizarPreview(){
    for(const k of Object.keys(opcoes))$(k).value=String(avatar[k]);
    for(const campo of document.querySelectorAll("[data-avatar-cor]"))campo.value=avatar[campo.id];
    atualizarNomes();
    const pet=$("animal-favorito").value;
    atualizarPelagens(pet);
    const preview=$("avatar-preview");
    localLabel(preview,pet==="gato"?"Prévia do avatar com gato":pet==="cachorro"?"Prévia do avatar com cachorro":"Prévia do avatar");
    desenharAvatar(preview,avatar,pet);
    atualizarGaleria();
}

function atualizarPelagens(pet){
    const campo=$("campo-pelagem"),select=$("pelagem-animal");
    campo.hidden=!pelagens[pet];
    if(!pelagens[pet])return;
    if(select.dataset.pet!==pet){
        select.replaceChildren();
        select.dataset.pet=pet;
        pelagens[pet].forEach((nome,i)=>{
            const option=document.createElement("option");
            option.value=String(i);localText(option,nome);select.append(option);
        });
    }
    select.value=String(avatar.petVariant);
}
$("animal-favorito").addEventListener("change",()=>{avatar.petVariant=0;atualizarPreview()});
$("pelagem-animal").addEventListener("change",()=>{avatar.petVariant=Number($("pelagem-animal").value);atualizarPreview()});

// Galeria de miniaturas renderizada somente para a categoria selecionada.
function atualizarGaleria(){
    const categoria=$("categoria-galeria").value;
    const lista=opcoes[categoria];
    if(!["cabelo","camisa","calca","acessorio"].includes(categoria)||!lista)return;
    const galeria=$("galeria-opcoes");
    // Reutiliza os botões para preservar o foco de navegação pelo teclado.
    if(galeria.dataset.categoria!==categoria){
        galeria.replaceChildren();
        galeria.dataset.categoria=categoria;
        lista.forEach((nome,i)=>{
            const botao=document.createElement("button");
            botao.type="button";botao.className="galeria-item";botao.dataset.indice=String(i);
            const canvas=document.createElement("canvas");canvas.width=32;canvas.height=40;
            canvas.setAttribute("aria-hidden","true");
            const label=document.createElement("span");localText(label,nome);
            botao.append(canvas,label);
            botao.addEventListener("click",()=>{avatar[categoria]=i;atualizarPreview()});
            galeria.append(botao);
        });
    }
    for(const botao of galeria.children){
        const i=Number(botao.dataset.indice);
        botao.setAttribute("aria-pressed",String(avatar[categoria]===i));
        desenharAvatar(botao.querySelector("canvas"),{...avatar,[categoria]:i});
    }
}
$("categoria-galeria").addEventListener("change",atualizarGaleria);

for(const [k,lista] of Object.entries(opcoes)){
    const box=document.createElement("div");box.className="campo";
    const label=document.createElement("label");label.htmlFor=k;localText(label,nomes[k]);
    const select=document.createElement("select");select.id=k;
    lista.forEach((v,i)=>{
        const option=document.createElement("option");option.value=String(i);
        localText(option,k==="pele"?"Tom "+(i+1):k==="corCamisa"?nomesCores[i]:v);
        select.append(option);
    });
    select.addEventListener("change",()=>{avatar[k]=Number(select.value);atualizarPreview()});
    box.append(label,select);$("opcoes-avatar").append(box);
}
for(const campo of document.querySelectorAll("[data-avatar-cor]")){
    campo.addEventListener("input",()=>{avatar[campo.id]=campo.value;atualizarPreview()});
}
for(const campo of ["nome-fazendeiro","nome-fazenda"])$(campo).addEventListener("input",atualizarNomes);
$("sortear-avatar").addEventListener("click",()=>{avatar={...sortearAvatar(),petVariant:avatar.petVariant};atualizarPreview()});
$("reset-avatar").addEventListener("click",()=>{avatar=normalizarAvatar({petVariant:avatar.petVariant});atualizarPreview()});
$("tentar-criacao").addEventListener("click",iniciar);

async function iniciar(){
    form.hidden=true;$("tentar-criacao").hidden=true;
    mensagem("Carregando sua conta...");
    try{
        const {data,error}=await supabase.auth.getUser();
        if(error||!data.user){location.replace(urlLogin);return}
        usuario=data.user;
        if(new URLSearchParams(location.search).has("farm")&&!farmId){location.replace(urlLista);return}
        const resposta=farmId?await buscarPerfil(usuario.id,farmId):{data:null};
        if(resposta.error)throw resposta.error;
        const p=resposta.data;
        if(farmId&&!p){location.replace(urlLista);return}
        editando=!!farmId;
        if(p){
            $("nome-fazendeiro").value=p.player_name;
            $("nome-fazenda").value=p.farm_name;
            $("coisa-favorita").value=p.favorite_thing||"";
            $("animal-favorito").value=p.pet;
            $("tipo-fazenda").value=p.farm_type;
            avatar=normalizarAvatar(p.avatar);
        }else{
            // Use o apelido informado no cadastro, não o nome real da conta Google.
            $("nome-fazendeiro").value=String(usuario.user_metadata?.nome||"").slice(0,50);
        }
        localText($("titulo-criacao"),editando?"Edite sua fazenda":"Crie uma nova fazenda");
        $("cancelar-edicao").href=urlLista; $("cancelar-edicao").hidden=false;
        localText(salvar,editando?"Salvar alterações":"Começar minha jornada");
        atualizarPreview();status.hidden=true;form.hidden=false;
    }catch(error){
        mensagem(mensagemPerfil(error),"erro");$("tentar-criacao").hidden=false;
    }
}

form.addEventListener("submit",async event=>{
    event.preventDefault();
    if(ocupado||!usuario)return;
    const dados={
        player_name:$("nome-fazendeiro").value.trim(),
        farm_name:$("nome-fazenda").value.trim(),
        favorite_thing:$("coisa-favorita").value.trim(),
        pet:$("animal-favorito").value,
        farm_type:$("tipo-fazenda").value,
        avatar:normalizarAvatar(avatar)
    };
    if(!dados.player_name||!dados.farm_name){mensagem("Preencha o nome do fazendeiro e da fazenda.","erro");return}
    ocupado=true;salvar.disabled=true;localText(salvar,"Salvando...");status.hidden=true;
    try{
        const {data,error}=await salvarPerfil(usuario.id,dados,farmId);
        if(error)throw error;
        location.replace(dashboardURL(data.id));
    }catch(error){
        mensagem(mensagemPerfil(error),"erro");status.scrollIntoView({block:"nearest"});
    }finally{
        ocupado=false;salvar.disabled=false;localText(salvar,editando?"Salvar alterações":"Começar minha jornada");
    }
});
sair.addEventListener("click",async()=>{
    sair.disabled=true;
    try{
        const {error}=await supabase.auth.signOut();
        if(error)throw error;
        location.replace(urlLogin);
    }catch{mensagem("Não foi possível sair. Tente novamente.","erro");sair.disabled=false}
});
supabase.auth.onAuthStateChange(event=>{if(event==="SIGNED_OUT")location.replace(urlLogin)});
iniciar();
