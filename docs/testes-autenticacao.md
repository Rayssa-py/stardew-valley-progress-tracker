# Roteiro de testes — autenticação

Use contas de teste próprias e não publique senhas, links de recuperação ou tokens. Aguarde o prazo de reenvio em vez de repetir cliques.

| ID | Cenário | Resultado esperado | Situação |
|---|---|---|---|
| T01 | Cadastro | Conta criada; confirmação enviada | Aprovado pela desenvolvedora |
| T02 | Confirmar e-mail | Conta confirmada | Aprovado pela desenvolvedora |
| T03 | Login com e-mail e senha | Painel aberto | Aprovado pela desenvolvedora |
| T04 | Login com Google | Painel aberto | Aprovado pela desenvolvedora |
| T05 | Recuperação de senha | E-mail recebido; redefinição disponível | Aprovado pela desenvolvedora antes desta revisão |
| T06 | Reenvio de confirmação após espera | Novo e-mail recebido | Aprovado pela desenvolvedora |
| T07 | Reenvio imediatamente após cadastro | Botão desabilitado e contador de 60 s | Simulado; testar no navegador |
| T08 | Reenvio após o prazo | Botão habilitado; envio permitido se servidor autorizar | Simulado; testar no navegador |
| T09 | Atualizar página durante o contador | Tempo restante preservado na mesma aba | Simulado; testar no navegador |
| T10 | Limite do servidor | Mensagem e intervalo mínimo de espera | Simulado; testar no navegador |
| T11 | Link válido de recuperação | Formulário de nova senha após evento de recuperação | Simulado; repetir teste real |
| T12 | Abrir index.html?recuperacao=true sem link válido | Não abrir formulário de nova senha só por causa da URL | Simulado; testar no navegador |
| T13 | Link expirado | Mensagem de erro; possibilidade de solicitar novo | Simulado; testar no navegador |
| T14 | Senha incorreta | Mensagem de erro, sem abrir painel | Pendente |
| T15 | Mostrar e ocultar senha | Alternância da visibilidade | Pendente |
| T16 | Atualizar painel autenticado | Sessão mantida | Pendente |
| T17 | Sair e acessar painel diretamente | Retorno ao login | Pendente |
| T18 | Cadastro com e-mail externo à equipe | E-mail personalizado recebido | Testar |
| T19 | Celular e teclado | Formulários legíveis e operáveis | Pendente |

## Revisão de segurança

O cronômetro não é um controle de segurança do servidor. Mantenha os limites de autenticação, use apenas a chave pública do Supabase e não armazene dados de progresso sem RLS. O fluxo de redefinição exige o evento `PASSWORD_RECOVERY` emitido pelo SDK; ao atualizar a página de redefinição sem novo evento, solicite um novo link. O código do frontend não substitui verificações de autorização no banco.

## Verificações simuladas desta versão

Foram realizadas 16 verificações com DOM e Supabase simulados, abrangendo preenchimento, contador, bloqueio e desbloqueio, persistência, reenvio, limite do servidor, erro de rede, recuperação válida e inválida e redirecionamento da sessão normal. Nenhum e-mail real foi enviado nessas verificações.
