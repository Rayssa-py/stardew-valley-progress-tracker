import {initLocale,localText,localLabel,translate,language} from "./idioma.js?v=27";
import { supabase } from "./supabase.js";
import { opcoes, normalizarAvatar, sortearAvatar, desenharAvatar, pelagens } from "./avatar.js?v=5";
import { buscarPerfil, salvarPerfil, mensagemPerfil, farmIdFromURL, dashboardURL, minhasFazendasURL } from "./perfil.js?v=18";

import {readGameSave,mergeGameSave} from "./lancamento-dados.js?v=27";
import {normalize,villagers} from "./progresso-dados.js?v=18";
import {importedPetVariant} from "./save-perfil.js?v=1";
initLocale();
const $=id=>document.getElementById(id);
const form=$("form-fazenda"),status=$("estado-criacao"),salvar=$("salvar-fazenda"),sair=$("sair-criacao");
const urlLogin=new URL("../index.html",location.href).href;
const urlLista=minhasFazendasURL(),farmId=farmIdFromURL();
let avatar=normalizarAvatar(),usuario=null,editando=false,ocupado=false,pendingImport=null,importRead=0,previousForm=null,newFarmId=null,createdId=null,writeStarted=false;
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
    for(const campo of document.querySelectorAll("[data-avatar-cor]"))campo.value=avatar[campo.id]||(campo.id==="corPelePersonalizada"?opcoes.pele[avatar.pele]:campo.id==="corCamisaPersonalizada"?opcoes.corCamisa[avatar.corCamisa]:"#000000");
    atualizarNomes();
    const pet=$("animal-favorito").value;
    atualizarPelagens(pet);
    $("campo-nome-pet").hidden=pet==="nenhum";$("nome-pet").value=avatar.petName||"";
    atualizarPets();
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
$("animal-favorito").addEventListener("change",()=>{avatar.petVariant=0;delete avatar.petName;atualizarPreview()});
$("nome-pet").addEventListener("input",()=>{avatar.petName=$("nome-pet").value});
function atualizarPets(){
    const list=$("pets-importados"),pets=avatar.pets||[];
    $("campo-pets-importados").hidden=!pets.length;
    list.replaceChildren();
    const manual=document.createElement("option");manual.value="";localText(manual,"Escolher manualmente");list.append(manual);
    pets.forEach((p,i)=>{const opt=document.createElement("option");opt.value=String(i);opt.textContent=p.name||translate(p.type==="gato"?"Gato":"Cachorro");list.append(opt)});
    const i=pets.findIndex(p=>p.name===avatar.petName&&p.type===$("animal-favorito").value);
    list.value=i>=0?String(i):"";
}
$("pets-importados").addEventListener("change",()=>{if($("pets-importados").value==="")return;const p=avatar.pets?.[Number($("pets-importados").value)];if(!p)return;$("animal-favorito").value=p.type;avatar.petName=p.name;avatar.petVariant=importedPetVariant(p);atualizarPreview()});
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
    select.addEventListener("change",()=>{avatar[k]=Number(select.value);if(k==="pele")delete avatar.corPelePersonalizada;if(k==="corCamisa")delete avatar.corCamisaPersonalizada;atualizarPreview()});
    box.append(label,select);$("opcoes-avatar").append(box);
}
for(const campo of document.querySelectorAll("[data-avatar-cor]")){
    campo.addEventListener("input",()=>{avatar[campo.id]=campo.value;atualizarPreview()});
}
for(const campo of ["nome-fazendeiro","nome-fazenda"])$(campo).addEventListener("input",atualizarNomes);
$("sortear-avatar").addEventListener("click",()=>{avatar={...sortearAvatar(),petVariant:avatar.petVariant,petName:avatar.petName,pets:avatar.pets,sourceStyles:avatar.sourceStyles};atualizarPreview()});
$("reset-avatar").addEventListener("click",()=>{avatar=normalizarAvatar({petVariant:avatar.petVariant,petName:avatar.petName,pets:avatar.pets,sourceStyles:avatar.sourceStyles});atualizarPreview()});
$("tentar-criacao").addEventListener("click",iniciar);

const fields=["nome-fazendeiro","nome-fazenda","coisa-favorita","animal-favorito","tipo-fazenda"];
const importStatus=t=>localText($("farm-import-status"),t);
function snapshotForm(){return {values:Object.fromEntries(fields.map(id=>[id,$(id).value])),avatar:normalizarAvatar(avatar)}}
function restoreForm(snapshot){if(!snapshot)return;for(const [id,v] of Object.entries(snapshot.values))$(id).value=v;avatar=normalizarAvatar(snapshot.avatar);atualizarPreview()}
function clearImport(restore=true){
    ++importRead;pendingImport=null;$("farm-save-file").value="";$("farm-import-preview").hidden=true;importStatus("");
    if(restore)restoreForm(previousForm);previousForm=null;salvar.disabled=false;
}
$("cancel-farm-import").addEventListener("click",()=>{if(!writeStarted)clearImport()});
$("farm-save-file").addEventListener("change",async()=>{
    if(writeStarted)return;
    const file=$("farm-save-file").files[0],request=++importRead;
    if(previousForm)restoreForm(previousForm);pendingImport=null;$("farm-import-preview").hidden=true;
    if(!file){previousForm=null;salvar.disabled=false;return}
    previousForm=snapshotForm();salvar.disabled=true;importStatus("Lendo o save...");
    try{
        if(file.size>30_000_000)throw Error("Arquivo maior que 30 MB.");
        const data=readGameSave(await file.text(),villagers.map(v=>v.id));
        if(request!==importRead)return;
        const p=data.profile;
        for(const [id,v] of [["nome-fazendeiro",p.playerName],["nome-fazenda",p.farmName],["coisa-favorita",p.favoriteThing],["tipo-fazenda",p.farmType]])if(v!==null&&(v!==""||id==="coisa-favorita"))$(id).value=v;
        avatar=normalizarAvatar({...avatar,...p.colors,sourceStyles:p.styles,...(p.pets.length?{pets:p.pets,petName:p.pets[0].name,petVariant:importedPetVariant(p.pets[0])}:{})});
        if(p.pets.length)$("animal-favorito").value=p.pets[0].type;
        else if(!editando){$("animal-favorito").value="nenhum";delete avatar.petName;delete avatar.pets;}
        pendingImport=data;atualizarPreview();
        renderImportSummary();
        $("farm-import-preview").hidden=false;importStatus("Save lido. Revise os campos antes de salvar.");
    }catch(e){if(request===importRead)importStatus("Não foi possível ler o save. Escolha o arquivo completo e tente novamente.");}finally{if(request===importRead)salvar.disabled=false;}
});
function renderImportSummary(){
    if(!pendingImport)return;
    const data=pendingImport,p=data.profile,en=language()==="en";
    const parts=[data.name,data.farm,en?`${p.pets.length} cat/dog records`:`${p.pets.length} gatos/cães encontrados`,en?`${Object.keys(p.colors).length} colors`:`${Object.keys(p.colors).length} cores`,en?`${Object.values(data.collections).reduce((n,a)=>n+a.length,0)} collection entries`:`${Object.values(data.collections).reduce((n,a)=>n+a.length,0)} itens de coleção`];
    if(p.version)parts.push((en?"Version ":"Versão ")+p.version);
    if(p.multiplayer)parts.push(en?"Multiplayer: host only":"Multijogador: apenas anfitrião");
    if(!p.pets.length&&p.preferred)parts.push((en?"Preference, not an adopted pet: ":"Preferência, não um animal adotado: ")+translate(p.preferred.type==="gato"?"Gato":"Cachorro"));
    $("farm-import-summary").textContent=parts.join(" · ");
    $("farm-style-ids").textContent=Object.entries(p.styles).map(([k,v])=>translate(nomes[k]||k)+": "+v).join(" · ");
}
$("site-language").addEventListener("change",()=>{renderImportSummary();atualizarPets()});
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
        editando=!!farmId;$("import-progress-option").hidden=editando;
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
        atualizarPreview();status.hidden=true;form.hidden=false;if(!editando&&new URLSearchParams(location.search).get("importar")==="1")$("farm-save-file").focus();
    }catch(error){
        mensagem(mensagemPerfil(error),"erro");$("tentar-criacao").hidden=false;
    }
}

form.addEventListener("submit",async event=>{
    event.preventDefault();
    if(ocupado||!usuario||salvar.disabled)return;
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
        const includeProgress=!editando&&pendingImport&&$("import-farm-progress").checked;
        // UUID estável na tentativa: falha entre as duas gravações não cria fazendas duplicadas.
        if(!editando&&!newFarmId)newFarmId=crypto.randomUUID();
        if(!createdId){
            writeStarted=true;
            if(includeProgress){for(const e of form.elements)if(e!==salvar)e.disabled=true;}
            const res=await salvarPerfil(usuario.id,dados,farmId,newFarmId);
            if(res.error){
                if(!editando&&res.error.code==="23505"){
                    const existing=await buscarPerfil(usuario.id,newFarmId);
                    if(existing.error||!existing.data)throw res.error;
                    createdId=existing.data.id;
                }else throw res.error;
            }else createdId=res.data.id;
        }
        if(includeProgress){
            const candidate=mergeGameSave(normalize(),pendingImport,normalize);
            const row={farm_id:createdId,user_id:usuario.id,state:candidate,updated_at:new Date().toISOString()};
            const saved=await supabase.from("farm_save_progress").insert(row).select("farm_id").single();
            if(saved.error&&saved.error.code!=="23505")throw saved.error;
            if(saved.error){
                // A tentativa anterior pode ter sido concluída; não sobrescrever um progresso existente.
                const check=await supabase.from("farm_save_progress").select("farm_id").eq("farm_id",createdId).eq("user_id",usuario.id).maybeSingle();
                if(check.error||!check.data)throw saved.error;
            }
        }
        location.replace(dashboardURL(createdId));
    }catch(error){
        mensagem(createdId&&!editando?"Fazenda criada, mas o progresso ainda não foi confirmado. Tente salvar novamente ou importe o progresso pelo perfil.":mensagemPerfil(error),"erro");status.scrollIntoView({block:"nearest"});
    }finally{
        if(!createdId&&(!pendingImport||editando||!$("import-farm-progress").checked))writeStarted=false;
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
