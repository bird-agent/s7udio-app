# CHECKLIST — s7udio-app

> **Como usar este arquivo**
> - Toda sessão começa lendo "Onde estou".
> - Aqui fica **só o que está pendente**. Entrega fechada: atualizar "Onde estou", mover os `[x]` para `docs/checklist/CONCLUIDOS.md` com o texto original e acrescentar a entry datada no `JOURNAL.md`. Nunca escrever "Estado em DD-MM" aqui.
> - Pendência real vira checkbox com o próximo passo concreto, nunca fica só na prosa.
> - Estados: `[ ]` a fazer, `[~]` parcial, `[x]` feito (até sair daqui).
> - Marcas: **(humano)** só o dono faz ou decide; **(R1)** e **(R2)** são o risco de `.claude/rules/agentes.md`. Thread da equipe só pega item R0/R1 que tenha critérios.
> - **Repositório público:** nada de nome de cliente, valor, credencial, dado pessoal ou caminho de máquina. Contexto comercial fica fora do repo.
> - Sem humano na sessão, este arquivo e o JOURNAL não são editados: a entrada vai na descrição do PR. A exceção é o PR `docs: journal dos agentes`, que junta essas entradas depois dos merges.

## Onde estou

- **Foco atual:** testar o trabalho dos agentes de IA. As tarefas do site servem para isso.
- **Modo equipe:** etapas 1, 2 e 3 de `docs/equipe.md` passaram, a equipe corrigiu um PR reprovado a partir do comentário do dono (#18) e parou para pedir autorização numa tarefa R2 (#20). Próximo passo: ligar a ronda (etapa 4), com a tarefa de `/contact` no tablet na fila.
- **Conteúdo do site:** 12 pilares publicados, nenhuma subpágina. O conceito e a mensagem do site vão mudar; nenhuma página nova até o dono definir o novo conceito.
- **Agente de conteúdo:** fases 1 e 2 entregues, rodando por `workflow_dispatch` e testado com o setup novo. Próximo passo: definir a próxima fase.

## Modo equipe: entrada em operação

- [~] **(humano)** Mergear o PR do setup (feito, PR #6). Falta: numa sessão nova na raiz do repo, conferir em `/agents` que aparecem `code-reviewer`, `planner` e `designer`, e em `/permissions` que o `deny` está lá.
- [ ] **(humano)** Ligar a ronda agendada (etapa 4, texto na seção 6 de `docs/equipe.md`). A condição, 3 PRs seguidos aceitos sem retrabalho, foi cumprida em 01/01/2027.

## Design e telas

- [ ] **(R1)** Deixar o e-mail e o telefone dos cards de `/contact` em uma linha no tablet.
  - DADO `/contact` em 768, 834, 900 e 1023 px de largura, QUANDO olho os cards, ENTÃO o e-mail e o telefone ficam em uma linha cada, dentro do card.
  - DADO `/contact` em 360, 390, 767, 1024 e 1440 px, QUANDO comparo antes e depois, ENTÃO nada mudou no visual.
  - DADO qualquer uma dessas larguras, QUANDO abro a página, ENTÃO não há rolagem horizontal.
  - Medido no site em 01/01/2027: o e-mail ocupa duas linhas em 768, 834 e 900 px; o telefone, em 768 e 834 px. Os dois cabem em 1024 px.
  - Só classes de estilo. Texto, e-mail e telefone não mudam.
  - Arquivo: `app/contact/page.tsx`.

## Conteúdo do site

- [ ] **(humano)** Definir o novo conceito e a mensagem do site. As subpáginas ("How it works", "For experts", "About" e "Products") só voltam à pauta depois disso. O texto de "How it works" está guardado no PR #18, fechado sem merge.
- [ ] **(humano)** Estudar o design, com https://www.makemore.co/our-work como referência. Próximo passo: decidir se o estudo vira uma tarefa de pesquisa da equipe, sem código.
- [ ] **(humano)** Fornecer as imagens que substituem as 12 capas do Unsplash, com o direito de uso confirmado. Até lá, as capas atuais ficam.

## Agente de conteúdo

- [ ] **(humano)** Definir a próxima fase do agente.
- [ ] **(humano)** Refazer o teste de remoção de GPS do `npm run images` com uma foto tirada direto do celular, com a localização ligada. A foto usada no teste 4 já chegou sem GPS.
- [ ] **(humano, R3)** Voltar o agente do CI para os créditos de API. O `update-content.yml` marca a configuração atual como temporária.

## Travas e qualidade

- [ ] **(humano)** Decidir o framework de teste para `lib/content/` e `scripts/`. Enquanto não existir, lógica é R2 para a equipe.

## Sugestões da equipe (o dono decide)

- [ ] **(humano)** `/favicon.ico` responde 404. Próximo passo: definir o ícone do site.
- [ ] **(humano)** Em `/contact`, o e-mail e o telefone dos cards ainda quebram em duas linhas abaixo de 360 px. Próximo passo: decidir se vale ajustar; se sim, vira tarefa R1.

## Carona no próximo PR

- (vazio)

## Pendências operacionais

- (vazio)

## Dívidas arquiteturais conhecidas

- **React 18 com os dias contados no Next.** O build do Next 16.5.3 avisa que o suporte ao React 18 está obsoleto e sai no Next 17. A atualização para o React 19 é R2 e precisa vir antes do Next 17.
- **Sem testes automatizados e sem lint.** O gate é só `npm run build`. Decisão em aberto, acima.
- **Cinza escrito à mão × token.** `#AAAAAA` aparece em 11 pontos de `app/` e `components/`; o token `muted` é outro tom. Falta decidir qual vale antes de unificar.
- **Fundo do `body`.** `app/layout.tsx` aplica `bg-neutral-950`, que não é o preto puro do padrão visual. Falta confirmar se é intencional.
- **`tsconfig.tsbuildinfo` versionado.** É arquivo gerado pelo build.
- **Skill fora do lugar.** `.agents/skills/frontend-design/` não está em `.claude/skills/`, onde o Claude Code procura. Falta decidir se sai ou se muda de pasta.

## Anotações (padrões permanentes)

- Captura de 390 px precisa de moldura: o Chrome headless não renderiza abaixo de 500 px. Receita em `.claude/skills/xp-cycle/SKILL.md`.
- Página ou case escondido dá 404 também no preview. Roteiro de revisão no mesmo arquivo.
- O menu tem só "Our Work" e "Contact". Link novo no menu depende de pedido explícito do dono, e não entra em critério de tarefa sem ele.
- Com três links, a pílula do menu quebra a linha de 768 px até cerca de 970 px (medido pela equipe no PR #18).
