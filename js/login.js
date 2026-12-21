import { supabase } from "./supabase.js";


// ========================================
// ELEMENTOS DA PÁGINA
// ========================================

const abaEntrar = document.getElementById("aba-entrar");
const abaCadastrar = document.getElementById("aba-cadastrar");

const abasLogin = document.getElementById("abas-login");

const formLogin = document.getElementById("form-login");
const formCadastro = document.getElementById("form-cadastro");
const formRecuperacao = document.getElementById("form-recuperacao");
const formReenvio = document.getElementById("form-reenvio");
const btnReenviar = document.getElementById("btn-reenviar");
const formNovaSenha = document.getElementById("form-nova-senha");

const btnRecuperar = document.getElementById("btn-recuperar");
const btnGoogle = document.getElementById("btn-google");

const areaGoogle = document.getElementById("area-google");
const textoGoogle = document.getElementById("texto-google");

const mensagem = document.getElementById("mensagem");

const urlLogin = new URL("./index.html", window.location.href).href;

const urlDashboard = new URL(
    "./pages/dashboard.html?v=7",
    window.location.href
).href;

const urlRecuperacao = new URL(urlLogin);

urlRecuperacao.searchParams.set("recuperacao", "true");

const parametrosIniciais = new URLSearchParams(window.location.search);
const fragmentoInicial = new URLSearchParams(window.location.hash.slice(1));
const retornoRecuperacao = parametrosIniciais.get("recuperacao") === "true" ||
    fragmentoInicial.get("type") === "recovery";
const erroNoLink = parametrosIniciais.has("error") || fragmentoInicial.has("error");

// A URL identifica a tela; o evento do Supabase confirma a recuperação.
let recuperandoSenha = false;


// ========================================
// MENSAGENS
// ========================================

function mostrarMensagem(texto, tipo = "info") {

    mensagem.textContent = texto;

    mensagem.className = `mensagem ${tipo}`;

    mensagem.hidden = false;

}

function limparMensagem() {

    mensagem.hidden = true;

    mensagem.textContent = "";

}


// ========================================
// TRADUÇÃO DE ERROS
// ========================================

function traduzirErro(erro) {

    const texto = erro.message || "";

    if (texto.includes("Invalid login credentials")) {
        return "E-mail ou senha incorretos.";
    }

    if (texto.includes("Email not confirmed")) {
        return "Confirme seu e-mail antes de entrar.";
    }

    if (texto.includes("User already registered")) {
        return "Este e-mail já possui uma conta.";
    }

    if (texto.includes("Password should be")) {
        return "Escolha uma senha mais forte.";
    }

    if (texto.includes("rate limit")) {
        return "Muitas tentativas. Aguarde alguns minutos.";
    }

    if (texto.includes("same password")) {
        return "Escolha uma senha diferente da anterior.";
    }

    return "Não foi possível concluir a operação. Tente novamente.";

}


// ========================================
// CONTROLE DAS TELAS
// ========================================

function mostrarTela(tela) {

    limparMensagem();

    formLogin.hidden = tela !== "login";
    formCadastro.hidden = tela !== "cadastro";
    formRecuperacao.hidden = tela !== "recuperacao";
    formNovaSenha.hidden = tela !== "nova-senha";
    formReenvio.hidden = tela !== "reenvio";

    const telaPrincipal =
        tela === "login" || tela === "cadastro";

    abasLogin.hidden = !telaPrincipal;

    areaGoogle.hidden = !telaPrincipal;

    abaEntrar.classList.toggle(
        "ativa",
        tela === "login"
    );

    abaCadastrar.classList.toggle(
        "ativa",
        tela === "cadastro"
    );

    textoGoogle.textContent =
        tela === "cadastro"
            ? "Cadastrar com Google"
            : "Entrar com Google";

}


// ========================================
// NAVEGAÇÃO ENTRE FORMULÁRIOS
// ========================================

abaEntrar.addEventListener("click", () => {

    mostrarTela("login");

});

abaCadastrar.addEventListener("click", () => {

    mostrarTela("cadastro");

});

btnRecuperar.addEventListener("click", () => {

    document.getElementById("email-recuperacao").value =
        document.getElementById("email").value;

    mostrarTela("recuperacao");

});

btnReenviar.addEventListener("click", () => {

    document.getElementById("email-reenvio").value =
        document.getElementById("email").value;

    mostrarTela("reenvio");
    document.getElementById("email-reenvio").focus();

});

document.querySelectorAll(".botao-voltar").forEach(botao => {

    botao.addEventListener("click", () => {

        mostrarTela("login");

    });

});


// ========================================
// MOSTRAR E OCULTAR SENHA
// ========================================

document.querySelectorAll(".mostrar-senha").forEach(botao => {

    botao.addEventListener("click", () => {

        const campo = document.getElementById(
            botao.dataset.alvo
        );

        const senhaOculta = campo.type === "password";

        campo.type = senhaOculta
            ? "text"
            : "password";

        botao.setAttribute(
            "aria-label",
            senhaOculta
                ? "Ocultar senha"
                : "Mostrar senha"
        );

    });

});


// ========================================
// ESTADO DE CARREGAMENTO
// ========================================

function carregando(botao, estado, texto) {

    if (estado) {

        botao.dataset.textoOriginal = botao.textContent;

        botao.textContent = texto;

        botao.disabled = true;

    } else {

        botao.textContent = botao.dataset.textoOriginal;

        botao.disabled = false;

    }

}


// ========================================
// LOGIN COM E-MAIL E SENHA
// ========================================

formLogin.addEventListener("submit", async evento => {

    evento.preventDefault();

    limparMensagem();

    const email = document.getElementById("email").value.trim();

    const senha = document.getElementById("senha").value;

    const botao = formLogin.querySelector('[type="submit"]');

    carregando(botao, true, "Entrando...");

    try {

        const { error } = await supabase.auth.signInWithPassword({

            email: email,
            password: senha

        });

        if (error) {
            throw error;
        }

        window.location.replace(urlDashboard);

    } catch (erro) {

        mostrarMensagem(traduzirErro(erro), "erro");

    } finally {

        carregando(botao, false);

    }

});


// ========================================
// CADASTRO DE NOVO JOGADOR
// ========================================

formCadastro.addEventListener("submit", async evento => {

    evento.preventDefault();

    limparMensagem();

    const nome = document.getElementById("nome").value.trim();

    const email = document.getElementById("email-cadastro").value.trim();

    const senha = document.getElementById("senha-cadastro").value;

    const confirmarSenha =
        document.getElementById("confirmar-senha").value;

    if (!nome) {

        mostrarMensagem("Informe o nome do jogador.", "erro");

        return;

    }

    if (senha.length < 8) {

        mostrarMensagem(
            "A senha deve possuir pelo menos 8 caracteres.",
            "erro"
        );

        return;

    }

    if (senha !== confirmarSenha) {

        mostrarMensagem("As senhas não coincidem.", "erro");

        return;

    }

    const botao = formCadastro.querySelector('[type="submit"]');

    carregando(botao, true, "Criando conta...");

    try {

        const { data, error } = await supabase.auth.signUp({

            email: email,

            password: senha,

            options: {

                data: {
                    nome: nome
                },

                emailRedirectTo: urlLogin

            }

        });

        if (error) {
            throw error;
        }

        if (data.session) {

            window.location.replace(urlDashboard);

            return;

        }

        iniciarEsperaReenvio();
        formCadastro.reset();

        document.getElementById("email").value = email;
        mostrarTela("login");

        mostrarMensagem(
            "Confira seu e-mail para confirmar o cadastro e começar sua aventura!",
            "sucesso"
        );

    } catch (erro) {

        mostrarMensagem(traduzirErro(erro), "erro");

    } finally {

        carregando(botao, false);

    }

});


// ========================================
// RECUPERAÇÃO DE SENHA
// ========================================

formRecuperacao.addEventListener("submit", async evento => {

    evento.preventDefault();

    limparMensagem();

    const email =
        document.getElementById("email-recuperacao").value.trim();

    const botao =
        formRecuperacao.querySelector('[type="submit"]');

    carregando(botao, true, "Enviando...");

    try {

        const { error } =
            await supabase.auth.resetPasswordForEmail(email, {

                redirectTo: urlRecuperacao.href

            });

        if (error) {
            throw error;
        }

        mostrarMensagem(
            "Se houver uma conta associada a esse e-mail, você receberá um link de recuperação.",
            "sucesso"
        );

        formRecuperacao.reset();

    } catch (erro) {

        mostrarMensagem(traduzirErro(erro), "erro");

    } finally {

        carregando(botao, false);

    }

});


// ========================================
// REENVIAR CONFIRMAÇÃO DO CADASTRO
// ========================================

const botaoReenvio = document.getElementById("btn-enviar-confirmacao");
const chaveEsperaReenvio = "stardew-tracker:reenvio-ate";
const intervaloReenvio = 60000;
let proximoReenvio = 0;
let relogioReenvio = null;
let enviandoConfirmacao = false;

try {
    const salvo = Number(sessionStorage.getItem(chaveEsperaReenvio));
    if (Number.isFinite(salvo) && salvo > Date.now()) proximoReenvio = salvo;
} catch {
    // O formulário continua funcionando sem armazenamento.
}

function atualizarEsperaReenvio() {
    const segundos = Math.max(0, Math.ceil((proximoReenvio - Date.now()) / 1000));
    botaoReenvio.disabled = enviandoConfirmacao || segundos > 0;
    botaoReenvio.textContent = enviandoConfirmacao
        ? "Enviando..."
        : segundos > 0 ? `Reenviar em ${segundos}s` : "Reenviar e-mail";

    if (segundos === 0 && relogioReenvio !== null) {
        clearInterval(relogioReenvio);
        relogioReenvio = null;
    }
}

function acompanharEsperaReenvio() {
    atualizarEsperaReenvio();
    if (proximoReenvio > Date.now() && relogioReenvio === null) {
        relogioReenvio = setInterval(atualizarEsperaReenvio, 250);
    }
}

function iniciarEsperaReenvio() {
    proximoReenvio = Date.now() + intervaloReenvio;
    try {
        sessionStorage.setItem(chaveEsperaReenvio, String(proximoReenvio));
    } catch {
        // Mantém o contador em memória.
    }
    acompanharEsperaReenvio();
}

acompanharEsperaReenvio();

formReenvio.addEventListener("submit", async evento => {

    evento.preventDefault();
    limparMensagem();

    const campoEmail = document.getElementById("email-reenvio");
    const email = campoEmail.value.trim();
    if (enviandoConfirmacao || Date.now() < proximoReenvio) return;

    enviandoConfirmacao = true;
    atualizarEsperaReenvio();

    try {
        const { error } = await supabase.auth.resend({
            type: "signup",
            email,
            options: { emailRedirectTo: urlLogin }
        });

        if (error) throw error;

        iniciarEsperaReenvio();

        if (!formReenvio.hidden) {
            mostrarMensagem(
                "Se houver um cadastro pendente para esse e-mail, você receberá um novo link de confirmação. Confira também a pasta de spam.",
                "sucesso"
            );
        }

    } catch (erro) {
        if (erro.status === 429 || erro.code === "over_email_send_rate_limit" ||
            erro.code === "over_request_rate_limit") {
            iniciarEsperaReenvio();
            if (!formReenvio.hidden) {
                mostrarMensagem("Limite de envios atingido. O contador indica quando tentar novamente; o limite do servidor pode durar mais.", "erro");
            }
        } else if (!formReenvio.hidden) {
            mostrarMensagem("Não foi possível solicitar um novo link agora. Verifique o e-mail e tente novamente mais tarde.", "erro");
        }
    } finally {
        enviandoConfirmacao = false;
        atualizarEsperaReenvio();
    }

});

// ========================================
// SALVAR NOVA SENHA
// ========================================

formNovaSenha.addEventListener("submit", async evento => {

    evento.preventDefault();

    limparMensagem();

    if (!recuperandoSenha) {
        mostrarTela("recuperacao");
        mostrarMensagem("Solicite um novo link para confirmar a recuperação.", "erro");
        return;
    }

    const senha = document.getElementById("nova-senha").value;

    const confirmacao =
        document.getElementById("confirmar-nova-senha").value;

    if (senha.length < 8) {

        mostrarMensagem(
            "A senha deve possuir pelo menos 8 caracteres.",
            "erro"
        );

        return;

    }

    if (senha !== confirmacao) {

        mostrarMensagem("As senhas não coincidem.", "erro");

        return;

    }

    const botao =
        formNovaSenha.querySelector('[type="submit"]');

    carregando(botao, true, "Salvando...");

    try {

        const { error } = await supabase.auth.updateUser({

            password: senha

        });

        if (error) {
            throw error;
        }

        const { error: erroSaida } = await supabase.auth.signOut();

        recuperandoSenha = false;
        if (erroSaida) {
            window.history.replaceState({}, "", urlLogin);
            formNovaSenha.reset();
            mostrarTela("login");
            mostrarMensagem("Senha alterada. Não foi possível encerrar a sessão; entre novamente ou saia pelo painel.", "info");
            return;
        }

        window.history.replaceState({}, "", urlLogin);

        formNovaSenha.reset();

        mostrarTela("login");

        mostrarMensagem(
            "Senha alterada com sucesso! Entre novamente.",
            "sucesso"
        );

    } catch (erro) {

        mostrarMensagem(traduzirErro(erro), "erro");

    } finally {

        carregando(botao, false);

    }

});


// ========================================
// LOGIN COM GOOGLE
// ========================================

btnGoogle.addEventListener("click", async () => {

    limparMensagem();

    btnGoogle.disabled = true;

    try {

        const { error } = await supabase.auth.signInWithOAuth({

            provider: "google",

            options: {

                redirectTo: urlLogin

            }

        });

        if (error) {
            throw error;
        }

    } catch (erro) {

        mostrarMensagem(
            "Não foi possível entrar com o Google.",
            "erro"
        );

        btnGoogle.disabled = false;

    }

});


// ========================================
// EVENTOS DE AUTENTICAÇÃO
// ========================================

supabase.auth.onAuthStateChange((evento, sessao) => {

    if (evento === "PASSWORD_RECOVERY" && sessao && retornoRecuperacao && !erroNoLink) {

        recuperandoSenha = true;

        mostrarTela("nova-senha");

        return;

    }

    if (
        (evento === "SIGNED_IN" || evento === "INITIAL_SESSION")
        && sessao
        && !recuperandoSenha
        && !retornoRecuperacao
        && !erroNoLink
    ) {

        window.location.replace(urlDashboard);

    }

});


// ========================================
// INICIALIZAÇÃO
// ========================================

async function iniciar() {

    if (erroNoLink) {

        window.history.replaceState({}, "", urlLogin);
        mostrarTela(retornoRecuperacao ? "recuperacao" : "login");

        mostrarMensagem(
            "O link é inválido ou expirou. Solicite um novo link.",
            "erro"
        );

        return;

    }

    const { data, error } = await supabase.auth.getSession();

    if (error) {

        mostrarMensagem(
            "Não foi possível verificar sua sessão.",
            "erro"
        );

        return;

    }

    if (recuperandoSenha) return;

    if (retornoRecuperacao) {
        // PASSWORD_RECOVERY pode chegar após getSession().
        mostrarTela("recuperacao");
        mostrarMensagem("Se o link não abrir o formulário de nova senha, solicite uma nova recuperação.", "info");
        return;
    }

    if (data.session) {

        window.location.replace(urlDashboard);

    }

}

iniciar().catch(() => {

    mostrarMensagem(
        "Não foi possível conectar ao servidor.",
        "erro"
    );

});