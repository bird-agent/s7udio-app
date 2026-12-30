---
name: new-feature
description: Inicia uma mudança nova no site seguindo o xp-cycle (spec, plano, implementação, verificação, documentação)
argument-hint: <descrição da mudança>
disable-model-invocation: true
---

# /new-feature — $ARGUMENTS

Seguir `.claude/skills/xp-cycle/SKILL.md` do começo:

1. Ler "Onde estou" no `CHECKLIST.md`. Conferir que a `main` está em dia (`git fetch` e comparação) e que a árvore está limpa. Criar a branch a partir da `main`.
2. **Spec**, quando houver regra de comportamento. Critério que faltar é pergunta ao humano, não invenção.
3. **Plano** em Plan Mode: arquivos, risco (`.claude/rules/agentes.md`), critérios DADO/QUANDO/ENTÃO e o que será conferido (páginas, larguras, links). Esperar a aprovação.
4. Implementar o mínimo e refatorar só o que foi tocado.
5. Rodar o gate (`npm run build`) e juntar a evidência de página do xp-cycle.
6. Rodar `/my-verify` e corrigir o que bloquear.
7. Propor o commit (arquivos e mensagem).
8. Atualizar `CHECKLIST.md`, `docs/checklist/CONCLUIDOS.md` e `JOURNAL.md`.
