<div align="center">

# 🌻 Stardew Tracker

**Sua jornada rumo à perfeição!**

![Status](https://img.shields.io/badge/Status-Em%20desenvolvimento-yellow)
![HTML](https://img.shields.io/badge/HTML5-E34F26)
![CSS](https://img.shields.io/badge/CSS3-1572B6)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E)

</div>

## 🌱 Sobre o projeto

Stardew Tracker é uma aplicação web não oficial
desenvolvida para auxiliar jogadores de Stardew Valley
a acompanhar seu progresso dentro do jogo.

O principal objetivo é oferecer uma ferramenta
interativa para alcançar os 100% de perfeição.

## 🎯 Funcionalidades

### Autenticação

- [x] Cadastro e confirmação de e-mail
- [x] Login com e-mail e senha
- [x] Login com Google
- [x] Recuperação de senha
- [x] Reenvio de confirmação de cadastro
- [x] Contador de espera para reenvio
- [x] Gerenciamento de sessão e encerramento de sessão (implementados)
- [x] Modelos personalizados ([templates](templates/emails/))
- [ ] Testes finais de regressão e validação em outros dispositivos

Cadastro, confirmação, login por e-mail e Google, recuperação e reenvio foram testados pela desenvolvedora. O contador e os ajustes de segurança desta versão passaram por verificações simuladas; ainda precisam de teste real no navegador. Consulte o [roteiro de testes](docs/testes-autenticacao.md).

### Acompanhamento de progresso

- [ ] Progresso geral de perfeição
- [ ] Registro de fazendas
- [ ] Coleção de peixes
- [ ] Receitas culinárias
- [ ] Fabricação de itens
- [ ] Amizades
- [ ] Nozes douradas
- [ ] Metas de extermínio de monstros
- [ ] Centro Comunitário

## 💻 Tecnologias

- HTML5
- CSS3
- JavaScript
- Supabase
- PostgreSQL

## 🌐 Site publicado

[Stardew Tracker — GitHub Pages](https://rayssa-py.github.io/stardew-valley-progress-tracker/)

O painel atual é provisório; o progresso ainda não é armazenado no banco.

## 🚀 Como executar

Execute o seguinte comando na raiz do projeto:

    python3 -m http.server 5500

Acesse http://localhost:5500/.

Configure a URL e a chave pública (publishable) do Supabase em `js/supabase.js`.
Nunca utilize chaves secretas, senha do banco ou credenciais SMTP no frontend.

### Serviços externos

- Supabase Auth: cadastro, login, sessões e recuperação.
- Google OAuth: login social.
- Brevo SMTP: envio de e-mails transacionais.
- GitHub Pages: hospedagem do frontend.

As URLs de retorno precisam estar autorizadas no Supabase. Mantenha os endereços de `index.html` e `index.html?recuperacao=true` de cada ambiente na lista de redirecionamento.

Os modelos de e-mail são mantidos no repositório como referência; a aplicação no Supabase é feita separadamente. O contador de 60 segundos é um intervalo mínimo da interface, persistido na mesma aba por sessionStorage. Não substitui os limites do servidor.

Antes de armazenar as fazendas, será necessário configurar tabelas e políticas de Row Level Security (RLS) para proteger os dados de cada usuário. A proteção da página pelo JavaScript não é suficiente para autorizar acesso a dados privados.

## ⚠️ Aviso

Este é um projeto de fãs não oficial, sem afiliação
com ConcernedApe.

Stardew Valley e seus elementos originais pertencem
aos respectivos titulares de direitos autorais.