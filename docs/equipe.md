# Equipe de agentes (Claude Projects)

Textos para colar no Claude Projects e o que configurar no GitHub. As regras ficam no repositório (`.claude/rules/agentes.md`); as instruções do projeto só apontam para elas.

O Claude Projects está em beta público. Antes de montar, confira em https://code.claude.com/docs/en/claude-projects se algo abaixo mudou.

## 1. Proteção da `main` (antes de tudo)

É a trava de verdade deste modo: nas threads da nuvem, o `permissions.deny` do repositório não é aplicado.

**Ligada em 30/12/2026**, no ruleset `main`. O passo a passo fica como referência para conferir ou refazer.

No GitHub, em **Settings → Rules → Rulesets → New branch ruleset** (os nomes das opções podem variar):

1. Nome: `main`. Enforcement status: **Active**.
2. Bypass list: **vazia**.
3. Target branches: **Include default branch**.
4. Regras:
   - **Restrict deletions**
   - **Require a pull request before merging**, com **0** aprovações obrigatórias
   - **Require status checks to pass**, com o check **`check`** (job do workflow `check-content`)
   - **Block force pushes**

**Por que 0 aprovações.** Os PRs das threads saem em nome do dono (confirmado no PR #12). O GitHub não deixa o autor aprovar o próprio PR, então exigir 1 aprovação travaria todos os merges enquanto o repo tiver um colaborador só. Consequência: "nunca faça merge" é instrução, não trava. Se os PRs passarem a sair em nome de um app, ou quando entrar outra pessoa no repo, subir para 1.

Segredo de produção nunca entra no ambiente de nuvem do projeto. O app do Claude no GitHub é instalado só neste repositório.

## 2. Descrição do projeto

```text
Equipe de agentes responsável pelo site institucional do S7UDIO: páginas, design e
conteúdo. O coordenador divide o trabalho, acompanha cada entrega até o PR e me traz
só o que precisa da minha decisão.
```

## 3. Instruções do projeto

```text
Este projeto cuida do site institucional do S7UDIO, no repositório bird-agent/s7udio-app.
- Siga .claude/rules/agentes.md e a skill xp-cycle. Em conflito, vale o agentes.md.
- No CLAUDE.md, a seção "Content agent rules" é do agente de conteúdo do CI e não vale
  para estas threads. A seção "Never, in development" vale. Issue do GitHub é a fila do
  agente de conteúdo: não pegue.
- Uma tarefa por thread, uma branch a partir da main (nunca com prefixo content/), um PR.
- Coordenador: não implemente. Confira risco, critérios e arquivos em comum antes de
  abrir threads. No máximo 2 ao mesmo tempo; com 3 PRs esperando por mim, pare.
- Antes de concluir, rode npm run build e cole o resumo da saída real no PR.
- Tarefa com tela: capturas em 390 px e 1440 px, pela receita do xp-cycle.
- Se faltar acesso, segredo ou informação, diga exatamente o que falta. Não simule.
- Nunca invente fato sobre a empresa: o que faltar vira [PENDENTE], em página escondida.
- Nunca faça merge nem force push.
```

**Antes de enviar um pedido, confira se há um computador conectado.** O nome dele aparece acima da caixa de resposta da conversa. Se aparecer, toque nele e em "Desconectar": a equipe trabalha na nuvem e não precisa dos arquivos da sua máquina.

## 4. Primeira mensagem (prova do ambiente, sem mudar nada)

```text
Abra uma thread que só leia o repositório, sem alterar nenhum arquivo, e me responda:
1. Se npm run build roda neste ambiente, com o resumo da saída real.
2. Quais skills e subagents de .claude/ ela conseguiu carregar, e se o arquivo
   .claude/rules/agentes.md foi lido.
3. Se consegue abrir o site e capturar /work em 390 px e 1440 px, pela receita da skill
   xp-cycle. Diga a largura real da página em cada captura (innerWidth) e se a de 390 px
   mostra o botão "Menu". Se não conseguir, diga exatamente o que falta (navegador,
   biblioteca do sistema, domínio bloqueado), sem adicionar dependência ao package.json.
4. O que falta para abrir um PR, e em nome de quem ele sairia.
5. Como você anexa uma captura a um PR sem commitar a imagem no repositório.
6. Até três tarefas R0/R1 pequenas para começar: primeiro as do CHECKLIST.md que têm
   critérios; se faltar, proponha outras e diga de onde tirou. Não inicie nenhuma.
```

O que fazer com as respostas:

- **Item 3 falhou:** o conserto vai no ambiente de nuvem do projeto (script de preparação e domínios liberados), não no repositório.
- **Domínios que o site precisa** para as capturas saírem fiéis: `images.unsplash.com` (capas), `fonts.googleapis.com` e `fonts.gstatic.com` (fonte). Ficam em Configurações do projeto → Ambiente, com acesso de rede Limited. O ambiente precisa estar selecionado no projeto: só criar não basta, e ele vale para threads novas.
- **Item 5:** respondido em 01/01/2027. A regra está em "Capturas", no `agentes.md`.
- O que vier errado vira regra no `agentes.md`.

## 5. Entrada em operação

Avance só quando a etapa anterior passar:

1. **Ambiente:** a primeira mensagem confirma gate, skills, subagents e captura.
2. **Uma tarefa pequena:** o PR veio com plano, decisões assumidas, evidência e `REVISAO: APROVADA`.
3. **Duas em paralelo:** sem conflito entre os PRs.
4. **Ronda agendada:** ligada depois de 3 PRs seguidos aceitos sem retrabalho.
5. **Mais threads:** só se a fila de revisão ficar abaixo de um dia.

## 6. Ronda agendada (etapa 4, só depois da etapa 3)

O horário é sugestão: ajuste ao colar.

```text
Crie uma tarefa agendada neste projeto, nos dias úteis às 9h:
1. PRs mergeados desde a última ronda: abra um único PR "docs: journal dos agentes",
   juntando no CHECKLIST.md e no JOURNAL.md as entradas escritas na descrição de cada PR.
   Pule os que já têm entrada no JOURNAL.md; se não sobrar nenhum, não abra o PR.
2. PRs com CI vermelho ou comentário meu: retome a thread.
3. Se houver menos de 3 PRs esperando por mim, inicie até 2 tarefas R0/R1 abertas no
   CHECKLIST.md que tenham critérios. Não crie tarefa nova por conta própria.
4. Resuma em até 5 linhas: pronto para revisar, travado e o que depende de mim. Se nada
   mudou, uma linha.
```

Depois de criar, abra a tarefa agendada e confira:

- **Conectores:** por padrão, a tarefa agendada pode incluir todos os conectores da conta (e-mail, agenda, notas). Retire os que aparecerem: a ronda só precisa do repositório.
- **Ambiente:** o mesmo do projeto, com os domínios da seção 4.
- **Primeiro teste:** **Run now** roda na hora, sem esperar o horário.

Para parar a ronda, desligue a tarefa agendada. Detalhes em https://code.claude.com/docs/en/routines.

## 7. Métricas

Tokens por thread aparecem em Usage, nas configurações do projeto. O resto sai do GitHub, uma vez por semana:

- PRs abertos e aceitos;
- **% aceito sem retrabalho** (a principal);
- tempo do início ao merge;
- PRs esperando o humano.

Volume sozinho engana.
