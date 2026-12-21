import { supabase } from "./supabase.js";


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