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

- **Modo equipe:** estrutura montada na branch `chore/ai-dev-setup`. Próximo passo: proteger a `main` e mergear o PR do setup.
- **Conteúdo do site:** 12 pilares publicados, nenhuma subpágina. Próximo passo: definir as subpáginas que faltam.
- **Agente de conteúdo:** fases 1 e 2 entregues, rodando por `workflow_dispatch`. Próximo passo: definir a próxima fase.

## Modo equipe: entrada em operação

- [ ] **(humano)** Proteger a `main` (passo a passo em `docs/equipe.md`). Vem antes de tudo: é a trava do modo equipe.
- [ ] **(humano)** Mergear o PR do setup. Numa sessão nova na raiz do repo, conferir em `/agents` que aparecem `code-reviewer`, `planner` e `designer`, e em `/permissions` que o `deny` está lá.
- [ ] **(humano)** Depois do merge, rodar o `update-content` numa issue de teste, para provar que o agente de conteúdo não mudou de comportamento.
- [ ] **(humano)** Instalar o app do Claude no GitHub só neste repositório, criar o projeto no Claude Projects e colar os textos de `docs/equipe.md`.
- [ ] **(humano)** Rodar a primeira mensagem (prova do ambiente) e registrar as respostas no JOURNAL.
- [ ] Definir como as capturas chegam ao PR, com a resposta da primeira mensagem. Até lá, nenhuma captura é commitada no repo.
- [ ] Uma tarefa pequena pela equipe; depois duas em paralelo. Ronda agendada só depois de 3 PRs seguidos aceitos sem retrabalho.

## Conteúdo do site

- [ ] **(humano)** Definir as subpáginas que faltam. `content/pages/` está vazio e o menu só tem Our Work e Contact. Depois da lista, cada página é uma tarefa R1.
- [ ] **(R1)** Corrigir `phone.display` em `content/site.json`: mostra um 9 a mais que o `phone.href`.
  - DADO o site publicado, QUANDO abro `/contact` e o rodapé, ENTÃO o telefone exibido tem exatamente os dígitos do `phone.href`.
  - Arquivo: `content/site.json`, só o campo `phone.display`.
- [ ] **(humano)** Confirmar se a frase "We're not an agency." ainda representa a empresa (`content/cases/parceria.json`).
- [ ] **(humano)** Fornecer as imagens que substituem as 12 capas do Unsplash, com o direito de uso confirmado. Até lá, as capas atuais ficam.

## Agente de conteúdo

- [ ] **(humano)** Definir a próxima fase do agente.
- [ ] **(humano)** Refazer o teste de remoção de GPS do `npm run images` com uma foto tirada direto do celular, com a localização ligada. A foto usada no teste 4 já chegou sem GPS.
- [ ] **(humano, R3)** Voltar o agente do CI para os créditos de API. O `update-content.yml` marca a configuração atual como temporária.

## Travas e qualidade

- [ ] **(R2)** Fazer o `npm run validate` recusar `[PENDENTE]` em conteúdo publicado. Hoje a regra "página com `[PENDENTE]` fica escondida" é instrução e conferência do revisor, sem trava.
- [ ] **(humano)** Decidir o framework de teste para `lib/content/` e `scripts/`. Enquanto não existir, lógica é R2 para a equipe.

## Carona no próximo PR

- (vazio)

## Pendências operacionais

- (vazio)

## Dívidas arquiteturais conhecidas

- **Sem testes automatizados e sem lint.** O gate é só `npm run build`. Decisão em aberto, acima.
- **Cinza escrito à mão × token.** `#AAAAAA` aparece em 11 pontos de `app/` e `components/`; o token `muted` é outro tom. Falta decidir qual vale antes de unificar.
- **Fundo do `body`.** `app/layout.tsx` aplica `bg-neutral-950`, que não é o preto puro do padrão visual. Falta confirmar se é intencional.
- **`tsconfig.tsbuildinfo` versionado.** É arquivo gerado pelo build.
- **Skill fora do lugar.** `.agents/skills/frontend-design/` não está em `.claude/skills/`, onde o Claude Code procura. Falta decidir se sai ou se muda de pasta.
- **`components/LogoM.tsx` sem uso**, segundo o README.

## Anotações (padrões permanentes)

- Captura de 390 px precisa de moldura: o Chrome headless não renderiza abaixo de 500 px. Receita em `.claude/skills/xp-cycle/SKILL.md`.
- Página ou case escondido dá 404 também no preview. Roteiro de revisão no mesmo arquivo.
