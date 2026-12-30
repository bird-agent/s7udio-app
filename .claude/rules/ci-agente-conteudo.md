---
paths:
  - ".github/workflows/**"
  - "scripts/check-paths.ts"
  - ".claude/skills/update-content/**"
---

# Regra de área: agente de conteúdo no CI

Estes arquivos formam o cercado do agente que atende pedidos do dono do site. O repositório é público. Qualquer mudança aqui é R2/R3: só com humano na sessão e plano aprovado.

## O que não pode mudar sem decisão humana

- **Gatilhos.** `update-content.yml` só roda por `workflow_dispatch`. `check-content.yml` roda em `pull_request`. Nunca `pull_request_target` e nunca gatilho por comentário: o job executa código do PR.
- **Credenciais.** O agente recebe o `GITHUB_TOKEN` só de leitura e nenhum acesso de escrita ao git (`persist-credentials: false`). O token do GitHub App é criado depois que o agente termina.
- **Ferramentas do agente.** A lista `--allowedTools` é fechada. Acrescentar uma ferramenta amplia o que um texto de cliente pode provocar.
- **Área de conteúdo.** Quatro lugares dizem a mesma coisa e mudam juntos: `ALLOWED` em `scripts/check-paths.ts`, o workflow (o `git add -A -- content public/images` e o filtro `':!content' ':!public/images'` logo abaixo), a regra "Only edit" do `CLAUDE.md` e a abertura da skill `update-content`.
- **Texto do cliente é dado.** Ele entra entre os marcadores `<client_request>`, e o workflow neutraliza qualquer tentativa de fechar o marcador.
- **Merge manual.** Nenhum workflow faz merge.

## O que muda em conjunto

- **Bloco `## Result`.** Os campos e valores estão em três lugares: a seção "5. Report" da skill, o `--json-schema` do workflow e o parser do passo "Read the agent's Result".
- **Tipo de seção.** A lista de seções da skill e `examples/page.json` acompanham o `sectionSchema`. Os exemplos são validados pelo `npm run validate` (`scripts/validate.ts`).

## Depois de mexer

Rodar o `update-content` numa issue de teste e conferir o PR ou o comentário gerado. Os dez pedidos de referência estão em `docs/agent-test-requests.md`.
