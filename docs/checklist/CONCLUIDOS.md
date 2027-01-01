# CONCLUIDOS — s7udio-app

Arquivo dos itens que saíram do `CHECKLIST.md`. Só acréscimo: cada `[x]` entra com o texto que tinha no CHECKLIST, agrupado pela seção de origem. O porquê de cada entrega está no `JOURNAL.md`.

Os itens anteriores a 28/12/2026 não vieram de um CHECKLIST: foram reconstruídos do histórico do git quando o rastreador foi criado.

## Agente de conteúdo

- [x] Fase 1: conteúdo em JSON pronto para o agente (`36557a7`, 06/12/2026)
- [x] Dez pedidos de teste do agente aprovados e skill ajustada (`bb16ad4`, 10/12/2026; resultado em `docs/agent-test-requests.md`)
- [x] Fase 2: workflows `update-content` e `check-content` (PR #1, 12/12/2026)
- [x] Agente do CI rodando por assinatura, em caráter temporário, com o erro do agente visível no log (PR #4, 12/12/2026)

## Modo equipe: entrada em operação

- [x] **(humano)** Proteger a `main` (passo a passo em `docs/equipe.md`). Vem antes de tudo: é a trava do modo equipe.
- [x] **(humano)** Depois do merge, rodar o `update-content` numa issue de teste, para provar que o agente de conteúdo não mudou de comportamento. (issues #7 e #8, 01/01/2027)
- [x] **(humano)** Instalar o app do Claude no GitHub só neste repositório, criar o projeto no Claude Projects e colar os textos de `docs/equipe.md`. (01/01/2027)
- [x] **(humano)** Rodar a primeira mensagem (prova do ambiente) e registrar as respostas no JOURNAL. (01/01/2027)
- [x] Definir como as capturas chegam ao PR, com a resposta da primeira mensagem. Até lá, nenhuma captura é commitada no repo. (01/01/2027)
- [x] Uma tarefa pequena pela equipe; depois duas em paralelo. Ronda agendada só depois de 3 PRs seguidos aceitos sem retrabalho. (PRs #12, #14 e #15, 01/01/2027)
- [x] **(humano)** Liberar no ambiente de nuvem do projeto os domínios listados em `docs/equipe.md`, seção 4. Sem isso, as capas não aparecem nas capturas. (01/01/2027)

## Conteúdo do site

- [x] **(R1)** Corrigir `phone.display` em `content/site.json`: mostra um 9 a mais que o `phone.href`.
  - DADO o site publicado, QUANDO abro `/contact` e o rodapé, ENTÃO o telefone exibido tem exatamente os dígitos do `phone.href`.
  - Arquivo: `content/site.json`, só o campo `phone.display`.
  - Entregue pelo agente de conteúdo no PR #9, 01/01/2027.
- [x] **(humano)** Confirmar se a frase "We're not an agency." ainda representa a empresa (`content/cases/parceria.json`). (confirmado pelo dono em 01/01/2027: continua valendo)

## Travas e qualidade

- [x] **(R1)** Fazer o leitor de tela ler a dica dos cards de `/contact`. Hoje o `aria-label` usa só o nome do card, e a dica fica de fora.
  - DADO um card com dica ("Book a call" e "Pitch the opportunity"), QUANDO o leitor de tela chega nele, ENTÃO o nome acessível traz o nome do card e a dica.
  - DADO um card sem dica ("Send an email" e "Call"), QUANDO o leitor de tela chega nele, ENTÃO o nome acessível continua igual ao de hoje.
  - DADO a página em 390 px e 1440 px, QUANDO comparo antes e depois, ENTÃO nada mudou no visual.
  - Arquivo: `app/contact/page.tsx`.
  - Entregue no PR #12, 01/01/2027.
- [x] **(R2)** Fazer o `npm run validate` recusar `[PENDENTE]` em conteúdo publicado. Hoje a regra "página com `[PENDENTE]` fica escondida" é instrução e conferência do revisor, sem trava. (PR #20, 01/01/2027)

## Dívidas arquiteturais conhecidas

- [x] **`components/LogoM.tsx` sem uso**, segundo o README. (PR #14, 01/01/2027)
