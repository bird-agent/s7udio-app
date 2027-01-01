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
- As tarefas vivem na base Tarefas do Notion, seção "Tarefa no Notion" do agentes.md. O
  CHECKLIST.md não é fila.
- Coordenador: quando eu passar uma ideia, não comece a executar. Procure um card igual;
  se não houver, crie um. Estude o código, escreva critérios, risco e plano, e me faça na
  conversa só as perguntas que mudam o resultado. Minhas respostas vão para a página.
  Sem pergunta aberta: R0/R1 recebe Agente = Iniciar, e R2/R3, Plano para aprovar.
  Proponha a Data de execução e a Ordem do dia, e me mostre como ficou a fila.
  A ronda diária executa. Só comece na hora se eu pedir "agora".
- Quando eu corrigir algo, guarde na memória do projeto.
- Uma tarefa por thread, uma branch a partir da main (nunca com prefixo content/), um PR.
- Coordenador: não implemente. Confira risco, critérios e arquivos em comum antes de
  abrir threads. Até 2 ao mesmo tempo, na ordem da fila, sem limite por dia.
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
6. Até três tarefas R0/R1 pequenas para começar: primeiro as do Notion que têm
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
Crie uma tarefa agendada neste projeto, todos os dias às 9h (horário de Brasília). Crie só
o agendamento, sem começar nenhuma tarefa agora. Siga .claude/rules/agentes.md, seção
"Tarefa no Notion". Em cada ronda, nesta ordem:
1. Teste a leitura da base Tarefas. Se falhar, avise e pare.
2. PRs: retome a thread dos que têm CI vermelho ou comentário meu. PR mergeado: atualize a
   página e, sem subtarefa aberta, marque Status = Concluída. PR fechado sem merge:
   registre o motivo e deixe Agente vazio.
3. Card em "Em execução" sem thread ativa: retome, ou marque Falhou com o motivo.
4. Estude os cards com Agente vazio: complete critérios, risco e plano, e escreva as
   perguntas que faltam. Leia meus comentários novos e leve cada resposta para Decisões.
5. Monte a fila do dia: todos os cards em Iniciar ou Aprovado com Data de execução até
   hoje, pelo campo Ordem. Sem número vem depois: prazo do cliente, o que destrava outra
   tarefa, data mais antiga. Mostre a fila antes de começar.
6. Execute a fila inteira, nessa ordem, até 2 ao mesmo tempo. Terminou uma, comece a
   próxima. Mesmo arquivo: uma depois da outra. Depende de PR não mergeado: pule e avise.
7. No fim da fila, resuma: o que foi feito, os PRs na ordem em que devo mergear, o que
   travou, perguntas para mim e melhoria de método proposta. Sem novidade, uma linha.
```

Depois de criar, abra a tarefa agendada e confira:

- **Conectores:** por padrão, a tarefa agendada pode incluir todos os da conta. Deixe só o **Notion** e retire os outros (e-mail, agenda, arquivos). O conector do Notion alcança o que o dono alcança: limitar a leitura aos cards deste site é instrução, não trava.
- **Ambiente:** o mesmo do projeto, com os domínios da seção 4.
- **Gravação:** o workspace do Notion precisa aceitar conteúdo novo. No plano gratuito, ao chegar no limite de blocos, a equipe lê mas não registra.
- **Primeiro teste:** **Run now** roda na hora, sem esperar o horário.

Para parar a ronda, desligue a tarefa agendada. Detalhes em https://code.claude.com/docs/en/routines.

## 7. Métricas

Tokens por thread aparecem em Usage, nas configurações do projeto. O resto sai do GitHub, uma vez por semana:

- PRs abertos e aceitos;
- **% aceito sem retrabalho** (a principal);
- tempo do início ao merge;
- PRs esperando o humano.

Volume sozinho engana.
