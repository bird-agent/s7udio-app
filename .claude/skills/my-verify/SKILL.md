---
name: my-verify
description: Verificação independente da entrega atual pelo subagent code-reviewer
argument-hint: spec ou escopo opcional; padrão = a branch inteira, commitada e pendente
disable-model-invocation: true
---

# /my-verify — $ARGUMENTS

Lançar o subagent **code-reviewer** (`.claude/agents/code-reviewer.md`). Não verificar por conta própria: a conferência vem de um contexto que não viu a implementação.

Passar a ele, sem a conclusão de quem implementou:

1. **Escopo:** a branch, `git diff origin/main...HEAD --stat` e `git status --short`. Os dois, porque numa branch já commitada só o status viria vazio.
2. **Spec** em `docs/specs/`, se existir, ou o pedido original.
3. **Capturas:** os caminhos dos arquivos de 390 px e 1440 px, se a mudança tem tela.

Ao receber: mostrar os achados por severidade e o que ficou sem verificar. Não aplicar correção sem o humano pedir. Com `REVISAO: REPROVADA`, a entrega não é dada como concluída no CHECKLIST.
