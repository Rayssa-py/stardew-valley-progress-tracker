# Stardew Tracker — notas para o lançamento 1.0.0

**Rascunho. Não é uma release publicada.** Consulte [validação](validacao-v1.md) antes de criar a tag.

## Novidades

- Importação local ampliada de saves, prévia por categoria, backup JSON e múltiplas fazendas.
- Catálogos de remessas, pesca, receitas, fabricação, museu, relacionamentos e perfeição integrados.
- Calendário, consultas médicas e horários de referência, Ilha Gengibre, recados secretos e progresso do Centro Comunitário.
- Navegação mobile, PWA com contingência de conexão e melhorias de acessibilidade.
- Exclusão de conta testada pela desenvolvedora; validação de cascata/isolamento ainda necessária.

## Publicar quando os testes forem aprovados

1. Revisar os resultados na aba Actions e concluir o roteiro manual.
2. Atualizar o status no README, revisar o aviso de privacidade e registrar a data da versão.
3. Usar GitHub → Releases → Draft a new release, tag `v1.0.0`, título `Stardew Tracker 1.0.0`. Colar as notas acima com os limites vigentes.
4. Inserir imagens de apresentação sem dados pessoais (geradas com a fazenda fictícia pelo teste de navegador, quando aprovado).
5. Opcional: divulgar o link público em comunidades que aceitem projetos de fãs, sem publicar dados pessoais nem arquivos de save.

## Texto de divulgação (rascunho)

🌻 Stardew Tracker — organize sua jornada rumo à perfeição!

Crie suas fazendas, acompanhe objetivos e coleções, consulte os guias e importe o progresso reconhecido do seu save. É um projeto de fãs independente, gratuito e não oficial. A importação de saves e as rotinas possuem limites descritos no README; sugestões e relatos de erros são bem-vindos.

Site: https://rayssa-py.github.io/stardew-valley-progress-tracker/
Código: https://github.com/Rayssa-py/stardew-valley-progress-tracker

Não inclua nome real, e-mail ou outros dados pessoais na divulgação.


## Atualização de 23/12/2026

A release permanece em rascunho: o Chromium instalou no Ubuntu 24.04, porém a execução 9 falhou no painel simulado. O mock foi corrigido, sem desativar testes. Confirmar a próxima execução, segurança real do banco e demais pendências. Guia de boas-vindas bilíngue e histórico disponíveis em `ajuda.html`.


### Verificações posteriores

CI: execuções 10 e 11 aprovadas. Auditoria SQL no projeto publicado: RLS e políticas de proprietário presentes nas quatro tabelas, cascatas configuradas; concessão DELETE legada em farm_progress revogada e resultado false confirmado. Testes reais de isolamento, cascata e conflito de gravação, canal privado de suporte e revisão final ainda pendentes. Não criar tag estável antes dessas verificações.
