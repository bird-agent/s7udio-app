<!--
Guia para a IA: este repositório é público. Não escreva nome de cliente, valor,
credencial, dado pessoal nem caminho de máquina em nenhuma seção.
PR do agente de conteúdo (branch content/*) não usa este template.
-->

## Decisões assumidas

<!-- Guia para a IA: só quando não havia humano na sessão. Uma linha por dúvida
R0/R1 resolvida sozinha: a escolha, o porquê e como reverter. Fato sobre o
negócio nunca se assume: vira [PENDENTE]. Sem decisões: "Nenhuma". -->

## Plano e risco

<!-- Guia para a IA: o risco (R0, R1, R2 ou R3, de .claude/rules/agentes.md) com o
motivo em uma linha, e o plano em 3 a 7 passos. Sem humano na sessão, é a saída
do planner. -->

## Link da tarefa

<!-- Guia para a IA: issue do GitHub ou item do CHECKLIST.md. Tarefa que vive fora
do repo: escreva "Tarefa interna", sem link. Sem tarefa: "Sem tarefa" e o motivo. -->

## Link da documentação

<!-- Guia para a IA: spec em docs/specs/ desta entrega, ou "Não se aplica". -->

## Sumário

<!-- Guia para a IA: o que foi adicionado, alterado e removido, olhando
`git diff origin/main...HEAD`. Sem detalhe de implementação. -->

## Por que precisa mudar

<!-- Guia para a IA: o problema em linguagem simples, para quem não viu a conversa. -->

## Como testar

<!-- Guia para a IA: passos numerados que um revisor consiga seguir no preview,
com o resultado esperado. Inclua a tela de 390 px e um caso de borda.
Página com hidden: true dá 404 no preview de propósito: diga isso e aponte as capturas. -->

1.

## Evidência

<!-- Guia para a IA: resumo da saída real de `npm run build`. Capturas de cada
página tocada em 390 px e 1440 px. O que não foi possível abrir ou capturar vai em
"Não verificado", nunca como feito. Página tocada sem captura: o PR fica em rascunho. -->

- **Critérios:** <!-- cada DADO/QUANDO/ENTÃO da tarefa, com a evidência ao lado -->
- **Build:**
- **Capturas:**
- **Revisão:** <!-- última linha do code-reviewer -->
- **Não verificado:**

## Para o CHECKLIST e o JOURNAL

<!-- Guia para a IA: sem humano na sessão você não edita CHECKLIST.md nem
JOURNAL.md. Escreva aqui a entry do JOURNAL (o que foi feito, decisões com o
porquê, verificação) e o item do CHECKLIST que fecha ou que nasce. Com humano na
sessão e os dois arquivos já atualizados no PR: "Já atualizados neste PR". -->

## Checklist final

<!-- Guia para a IA: só marque depois de conferir de verdade. O que não se aplica
fica desmarcado, com uma nota ao lado. -->

**Qualidade**
- [ ] `npm run build` verde nesta branch
- [ ] Capturas em 390 px (com moldura) e 1440 px de cada página tocada
- [ ] `REVISAO: APROVADA` pelo code-reviewer

**Conteúdo e dados**
- [ ] Texto, contato e link do site estão em `content/`, não em componente
- [ ] Nenhum fato sem fonte; o que faltou está como `[PENDENTE]`, em item com `hidden: true`
- [ ] Nada sensível no diff nem nesta descrição
- [ ] Imagem nova passou por `npm run images` e tem direito de uso confirmado pelo dono

**Projeto**
- [ ] Nenhuma dependência nova, ou a nova foi autorizada
- [ ] Nenhum schema ou checagem existente foi alterado, ou a alteração foi autorizada
- [ ] `.github/`, `scripts/check-paths.ts` e a skill `update-content` não foram tocados, ou a mudança foi autorizada
- [ ] Tipo novo de seção: aviso no topo de que a skill `update-content` precisa ser atualizada pelo dono
- [ ] Branch própria e commits em Conventional Commits

**Pendências**
- [ ] O que fica para depois está listado acima, com o próximo passo
