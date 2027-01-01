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

- **Modo equipe:** etapas 1, 2 e 3 de `docs/equipe.md` passaram, com três PRs seguidos da equipe aceitos sem retrabalho (#12, #14 e #15). Próximo passo: a página "How it works", primeira subpágina do site; depois, ligar a ronda (etapa 4).
- **Conteúdo do site:** 12 pilares publicados, nenhuma subpágina. Próximo passo: publicar "How it works".
- **Agente de conteúdo:** fases 1 e 2 entregues, rodando por `workflow_dispatch` e testado com o setup novo. Próximo passo: definir a próxima fase.

## Modo equipe: entrada em operação

- [~] **(humano)** Mergear o PR do setup (feito, PR #6). Falta: numa sessão nova na raiz do repo, conferir em `/agents` que aparecem `code-reviewer`, `planner` e `designer`, e em `/permissions` que o `deny` está lá.
- [ ] **(humano)** Decidir se liga a ronda agendada (etapa 4, texto na seção 6 de `docs/equipe.md`). A condição, 3 PRs seguidos aceitos sem retrabalho, foi cumprida em 01/01/2027.

## Conteúdo do site

- [ ] **(R1)** Criar a página "How it works" (`/how-it-works`), que mostra ao especialista o caminho da primeira conversa até a receita recorrente.
  - DADO o site publicado, QUANDO abro `/how-it-works`, ENTÃO vejo um `hero`, cinco seções `text` nesta ordem (conversa, validação, construção, lançamento, crescimento) e um `cta` para `/contact`.
  - DADO cada afirmação da página, QUANDO procuro a fonte, ENTÃO ela está em `content/` ou nos fatos abaixo, e o PR traz a tabela afirmação → fonte.
  - DADO o menu, QUANDO abro qualquer página, ENTÃO "How it works" aparece entre "Our Work" e "Contact", no desktop e no celular.
  - DADO a página em 390 px e 1440 px, ENTÃO nada sai da tela e o menu não quebra linha.
  - Fatos confirmados pelo dono: a ordem das etapas; a divisão da receita é combinada no início, antes da validação; "We're not an agency." continua valendo.
  - Fora do texto: percentual da divisão, custo para começar, prazos e o que acontece logo depois da conversa de 30 minutos.
  - Texto em inglês, no tom dos pilares. Sem imagem nova.
  - Arquivos: `content/pages/how-it-works.json` e `nav` em `content/site.json`.
- [ ] **(humano)** Decidir as próximas subpáginas. Candidatas, em ordem: "For experts" (faltam critérios de aceite e nichos), "About" (faltam história, pessoas e foto com direito de uso) e "Products" (faltam produtos, resultados e autorização dos parceiros).
- [ ] **(humano)** Fornecer as imagens que substituem as 12 capas do Unsplash, com o direito de uso confirmado. Até lá, as capas atuais ficam.

## Agente de conteúdo

- [ ] **(humano)** Definir a próxima fase do agente.
- [ ] **(humano)** Refazer o teste de remoção de GPS do `npm run images` com uma foto tirada direto do celular, com a localização ligada. A foto usada no teste 4 já chegou sem GPS.
- [ ] **(humano, R3)** Voltar o agente do CI para os créditos de API. O `update-content.yml` marca a configuração atual como temporária.

## Travas e qualidade

- [ ] **(R2)** Fazer o `npm run validate` recusar `[PENDENTE]` em conteúdo publicado. Hoje a regra "página com `[PENDENTE]` fica escondida" é instrução e conferência do revisor, sem trava.
- [ ] **(humano)** Decidir o framework de teste para `lib/content/` e `scripts/`. Enquanto não existir, lógica é R2 para a equipe.

## Sugestões da equipe (o dono decide)

- [ ] **(humano)** `/favicon.ico` responde 404. Próximo passo: definir o ícone do site.
- [ ] **(humano)** Em `/contact`, o e-mail e o telefone dos cards ainda quebram em duas linhas em 768 px e abaixo de 360 px. Próximo passo: decidir se vale ajustar; se sim, vira tarefa R1.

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
