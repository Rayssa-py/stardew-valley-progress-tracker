// Mensagens públicas: não expor logs, credenciais, hosts ou detalhes do servidor.
export function traduzirErro(erro, contexto = "geral") {
    const texto = String(erro?.message || "").toLowerCase();
    const codigo = String(erro?.code || "");
    const status = Number(erro?.status || 0);
    if (status === 429 || ["over_email_send_rate_limit","over_request_rate_limit","over_sms_send_rate_limit"].includes(codigo) || /rate limit|too many requests/.test(texto)) {
        return "Muitas tentativas. Aguarde alguns minutos antes de tentar novamente.";
    }
    if (codigo === "invalid_credentials" || texto.includes("invalid login credentials")) return "E-mail ou senha incorretos.";
    if (codigo === "email_not_confirmed" || texto.includes("email not confirmed")) return "Confirme seu e-mail antes de entrar.";
    if (codigo === "weak_password" || texto.includes("password should be")) return "Escolha uma senha mais forte.";
    if (codigo === "same_password" || texto.includes("same password")) return "Escolha uma senha diferente da anterior.";
    if (codigo === "otp_expired") return "O link é inválido ou expirou. Solicite um novo link.";
    if (codigo === "user_already_exists" || texto.includes("user already registered")) return "Não foi possível criar a conta. Tente entrar ou recuperar a senha.";
    if (/failed to fetch|networkerror|network request failed|load failed/.test(texto) || codigo === "request_timeout") return "Não foi possível conectar. Confira sua internet e tente novamente.";
    const email = ["cadastro","recuperacao","reenvio"].includes(contexto);
    if (email && (status >= 500 || /smtp|sending.*email|email.*send|no such host/.test(texto))) {
        return "O envio de e-mails pode estar temporariamente indisponível. Tente novamente mais tarde. Se preferir, entre com Google caso já utilize esse método.";
    }
    if (status >= 500) return "Serviço temporariamente indisponível. Tente novamente mais tarde.";
    return "Não foi possível concluir a operação. Tente novamente.";
}
