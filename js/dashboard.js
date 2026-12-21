import { supabase } from "./supabase.js";
import { buscarPerfil, mensagemPerfil, tiposFazenda, animais } from "./perfil.js";
import { desenharAvatar } from "./avatar.js?v=4";


// ========================================
// ELEMENTOS
// ========================================

const nomeJogador = document.getElementById("nome-jogador");

const painel = document.getElementById("painel-dashboard");

const btnSair = document.getElementById("btn-sair");

const mensagem = document.getElementById("mensagem-dashboard");

const urlLogin = new URL(
    "../index.html",
    window.location.href
).href;


// ========================================
// VERIFICAR AUTENTICAÇÃO
// ========================================

async function verificarUsuario() {

    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {

        window.location.replace(urlLogin);

        return;

    }

    const usuario = data.user;

    const nome =
        usuario.user_metadata.nome ||
        usuario.user_metadata.full_name ||
        usuario.user_metadata.name ||
        "Fazendeiro";

    nomeJogador.textContent = nome;

    // Uma conta sem perfil passa pela criação da primeira fazenda.
    // Se a migração ainda não foi aplicada, mantenha o painel acessível.
    try {
        const { data: perfil, error: erroPerfil } = await buscarPerfil(usuario.id);
        if (erroPerfil) throw erroPerfil;
        if (!perfil) {
            window.location.replace(new URL("./fazenda.html?v=4", window.location.href).href);
            return;
        }
        nomeJogador.textContent = perfil.player_name;
        document.getElementById("nome-fazenda-dashboard").textContent = perfil.farm_name;
        document.getElementById("detalhes-fazenda").textContent =
            (tiposFazenda[perfil.farm_type] || "Fazenda") + " · " + (animais[perfil.pet] || "Animal não escolhido");
        const avatarCanvas=document.getElementById("avatar-dashboard");
        avatarCanvas.setAttribute("aria-label",perfil.pet==="gato"?"Seu avatar com gato":perfil.pet==="cachorro"?"Seu avatar com cachorro":"Seu avatar");
        desenharAvatar(avatarCanvas, perfil.avatar, perfil.pet);
        document.getElementById("perfil-fazenda").hidden = false;
    } catch (erroPerfil) {
        mensagem.textContent = mensagemPerfil(erroPerfil);
        mensagem.hidden = false;
    }

    painel.hidden = false;

}


// ========================================
// SAIR DA CONTA
// ========================================

btnSair.addEventListener("click", async () => {

    btnSair.disabled = true;

    btnSair.textContent = "Saindo...";

    mensagem.hidden = true;

    try {

        const { error } = await supabase.auth.signOut();

        if (error) {
            throw error;
        }

        window.location.replace(urlLogin);

    } catch (erro) {

        mensagem.textContent =
            "Não foi possível sair da conta. Tente novamente.";

        mensagem.hidden = false;

        btnSair.disabled = false;

        btnSair.textContent = "Sair da conta";

    }

});


// ========================================
// MONITORAR SESSÃO
// ========================================

supabase.auth.onAuthStateChange((evento) => {

    if (evento === "SIGNED_OUT") {

        window.location.replace(urlLogin);

    }

});


// ========================================
// INICIALIZAÇÃO
// ========================================

verificarUsuario().catch(() => {

    window.location.replace(urlLogin);

});