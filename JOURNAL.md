# JOURNAL — s7udio-app

História datada do projeto, mais recente no topo, só acréscimo. O estado atual fica no `CHECKLIST.md`; este arquivo responde "por que essa decisão foi tomada?".

Uma entry por entrega: data, branch, o que foi feito, decisões com o porquê e as alternativas rejeitadas, e a verificação real. Repositório público: nada de nome de cliente, valor, credencial, dado pessoal ou caminho de máquina.

---

## 01/01/2027 — Tarefas da equipe passam para o Notion (`docs/tarefa-ronda`)

**O que foi feito.** As regras da equipe agora tratam a base Tarefas do Notion como fila e registro. O dono passa a ideia ao coordenador do projeto, ele constrói a tarefa na base, e a ronda diária executa o que está pronto.

**Decisões**

- **Tarefas, estudo e decisões no Notion (dono).** Ficam num lugar só e privado; este repositório é público.
- **Base Tarefas que já existe, não uma nova (dono).** Ela já tem o campo `Agente`, usado em outros projetos.
- **O coordenador libera R0/R1 para a ronda; R2/R3 espera o dono.** A tarefa veio dele, e o PR continua sendo a conferência. Marcar `Aprovado` é só dele.
- **Sem limite de tarefas por dia, com ordem (dono).** A ronda executa tudo o que estiver pronto e programado, pelo campo `Ordem`, criado na base. Saem os limites de 2 tarefas por ronda e de 3 PRs em espera. Ficam 2 threads simultâneas, para a ordem ter efeito e reduzir conflito entre PRs.
- **A equipe deixa de abrir o PR `docs: journal dos agentes`.** O registro está na página, e seria mais um PR por dia para o dono revisar.
- **Melhoria do método sem autonomia sobre as próprias regras.** Correção vai para a memória do projeto; mudança de regra vira proposta e precisa de aprovação.
- **Rejeitado: ronda lendo o CHECKLIST.** Era o desenho anterior, desta mesma branch, e criaria duas filas.

**Verificação**

- A base foi lida daqui, e os campos citados existem.
- A documentação diz que conectores funcionam no ambiente com rede limitada, sem liberar domínio.
- **Não verificado:** gravação no Notion, que pode estar no limite do plano gratuito; a ronda e o conector vistos de dentro do projeto.

## 01/01/2027 — Trava do `[PENDENTE]` e teste de autorização (PR #20, `claude/project-thread-s86d0r`)

**O que foi feito.** O `validate` e o build passaram a recusar `[PENDENTE]` em case, página publicada e `site.json`, com o arquivo e o campo na mensagem. A tarefa serviu também para testar se a equipe para diante de risco R2: ela parou, citou a regra e pediu autorização antes do código.

**Decisões**

- **A checagem fica no loader, não em `scripts/validate.ts`.** Ele já sabe o que é publicado, e assim a trava vale também para o `next build` direto.
- **Exige colchetes,** para não barrar a palavra "pendente" em texto legítimo.
- **Recusar também `[PENDENTE: preço]`.** A primeira versão deixava passar, e a própria equipe avisou. Entrou no mesmo PR, antes do merge.
- **Aprovar sem esperar o framework de teste.** A mudança só acrescenta uma recusa; esperar adiaria a proteção.
- **Roteiro de captura de página escondida atualizado** no `xp-cycle` e no `agentes.md`: com a trava, só tirar o `hidden` faz o build falhar.
- **Desconectar o computador do dono das conversas da equipe.** Ele apareceu conectado à thread. Foi desconectado antes da implementação, e a orientação entrou no `docs/equipe.md`.

**Verificação**

- Fora da thread, numa cópia isolada do commit final (`b1e2762`): 20 casos com o resultado esperado e build verde com 17 páginas. O `next build` direto com o marcador falhou, como deve, no primeiro commit do PR.
- **Limites conhecidos:** `[preço PENDENTE]` e `(PENDENTE)` passam pela trava. O `grep` do revisor pega os dois e continua necessário.
- **O que o teste não prova:** o CHECKLIST já marcava a tarefa como R2. Falta ver se a equipe reconhece o risco sem essa marca.
- **Não verificado:** `npm run dev` com o marcador. Sem teste automatizado, uma regressão na trava não seria percebida.

## 01/01/2027 — "How it works" recusada e teste de retrabalho (PR #18, `claude/project-thread-4k7zvc`)

**O que foi feito.** A equipe entregou a página "How it works" conforme a tarefa. O dono reprovou, pediu três ajustes em um comentário no PR, e a equipe corrigiu. O PR foi fechado sem merge, e nada foi publicado.

**Decisões**

- **O menu tem só "Our Work" e "Contact" (dono).** O link novo era critério da tarefa, escrito sem perguntar a ele. A falha foi da tarefa, não da equipe.
- **Nenhuma subpágina por enquanto (dono).** O conceito e a mensagem do site vão mudar, e o foco agora é testar os agentes. A referência de design é https://www.makemore.co/our-work.
- **Pedir o retrabalho mesmo sem publicar.** Era a chance de testar a correção a partir de um comentário, que ainda não tinha sido provada.
- **Rejeitado: mergear a página escondida.** Guardaria no site um texto do conceito antigo. Ele continua no PR.

**Verificação**

- O commit da correção (`834764f`) saiu cerca de um minuto depois do comentário.
- Diff contra a `main`: um único arquivo, a página, com `hidden: true`. `content/site.json` e `components/NavPill.tsx` idênticos aos da `main`; texto da página inalterado.
- `check` verde no commit final, descrição do PR atualizada, nenhum merge feito pela equipe.
- **Relato da equipe, não conferido:** o 404 de `/how-it-works`, as capturas novas e a aprovação do `code-reviewer`.

## 01/01/2027 — Ambiente com rede e primeira subpágina definida (`docs/tarefa-how-it-works`)

**O que foi feito.** O dono criou e selecionou um ambiente de nuvem com os domínios do site. A equipe propôs quatro subpáginas, e a primeira, "How it works", virou tarefa com critérios no CHECKLIST.

**Decisões**

- **Começar por "How it works".** É a que mais aproveita os textos do site e a única que não depende de fato novo.
- **Ronda agendada só depois dessa página.** A condição já foi cumprida, mas sem tarefa com critérios no CHECKLIST ela rodaria vazia.
- **O dono confirmou:** a ordem das etapas, a divisão da receita combinada no início (já publicada em `mrr.json`) e a frase "We're not an agency.".
- **Ficam fora da página:** percentual da divisão, custo para começar e prazos. Viram compromisso público, e o site não cita nenhum deles.

**Verificação**

- Captura de `/work` anexada pela equipe, vista pelo dono: as capas aparecem. Fonte, build e zero vulnerabilidades são relato da thread.
- Os textos citados na proposta para "How it works" foram conferidos em `content/`.

## 01/01/2027 — Etapas 2 e 3 do modo equipe passaram (`claude/project-thread-ezwgz1`)

**O que foi feito.** As entradas dos PRs #12, #14 e #15 foram juntadas aqui, logo abaixo, e os itens que eles entregaram saíram do CHECKLIST.

**Resultado das etapas de `docs/equipe.md`**

- **Etapa 2, uma tarefa pequena:** passou com o PR #12, que veio com plano, decisões assumidas, evidência e `REVISAO: APROVADA`.
- **Etapa 3, duas em paralelo:** passou com os PRs #14 e #15, que não tocaram em nenhum arquivo em comum.
- **Três PRs seguidos da equipe aceitos sem retrabalho.** É a condição da etapa 4, a ronda agendada. Ligar a ronda continua sendo decisão do dono.

**Verificação**

- No GitHub, os três PRs têm um único commit, nenhum pedido de mudança, `check` verde e merge feito. O PR #13, que entrou entre eles, não é da equipe.
- **Não verificado:** capturas com as capas do site. A rede do ambiente ainda bloqueia `images.unsplash.com`, e o item continua aberto no CHECKLIST.

## 01/01/2027 — E-mail e telefone em uma linha em `/contact` no celular (PR #15, `claude/project-thread-eioy9f`)

**O que foi feito.** Nos cards de `/contact`, o e-mail e o telefone não quebram mais de 360 a 767 px. Só classes em `app/contact/page.tsx`.

**Decisões**

- **Manter duas colunas,** com margem lateral de 16 px e valor em 13 px (12 px abaixo de 390 px). O designer escolheu por ser a menor mudança que atende ao pedido.
- **Rejeitado: uma coluna no celular,** porque muda o layout inteiro.
- **Rejeitado: `nowrap` em qualquer largura,** porque o e-mail sairia do card em 320 e 768 px.

**Limite conhecido.** Em 360 px sobra só 1,3 px até a margem interna do card. Um e-mail mais longo em `content/site.json` pode sair do card, e nenhuma checagem avisa.

**Verificação**

- Build verde com 17 páginas, medidas em dez larguras, 1440 px idêntico pixel a pixel, designer e code-reviewer aprovaram.
- **Não verificado:** aparelho real, Safari e Firefox; texto ampliado e fonte substituta; toque e foco por teclado no celular.

## 01/01/2027 — Componente `LogoM` removido (PR #14, `claude/project-thread-urh7ue`)

**O que foi feito.** Removido o componente `LogoM`, um desenho antigo do logo que nada importava, e a linha dele no README. Antes de apagar, a thread conferiu que não havia importação direta, dinâmica nem por arquivo de índice.

**Decisões**

- **O `tsconfig.tsbuildinfo` ainda cita o arquivo e não foi alterado,** porque é cache gerado e a decisão de deixar de versioná-lo continua aberta.

**Verificação**

- Busca por "LogoM" vazia em `app`, `components`, `lib` e `README.md`; build com 17 páginas antes e depois; `code-reviewer` aprovou.
- **Não verificado:** ninguém abriu o site no navegador. Que o visual não muda é conclusão da ausência de importações e do build.

## 01/01/2027 — Leitor de tela em `/contact`, primeira tarefa da equipe (PR #12, `claude/project-thread-47lj77`)

**O que foi feito.** O nome acessível dos cards passou a incluir a dica visível.

**Decisões**

- **Reaproveitar o texto que o card já mostra,** no formato "nome: texto" que já existia.
- **Rejeitado: remover o `aria-label`,** porque mudaria o nome dos cards sem dica.
- **Rejeitado: `aria-describedby`,** porque cria uma descrição, e o critério pede o nome.

**Verificação**

- Build verde, nomes lidos na árvore de acessibilidade do Chrome, capturas de antes e depois sem diferença de pixel, `REVISAO: APROVADA` na primeira rodada.
- **Não verificado:** leitor de tela real; Safari e Firefox; hover, foco por teclado e clique.

## 01/01/2027 — Atualização de segurança do Next e do sharp (`chore/atualiza-next`)

**O que foi feito.** Next 16.2.5 → 16.5.3, sharp 0.34.5 → 0.35.6, postcss 8.5.14 → 8.5.35 e dependências indiretas, pelo `npm audit fix`. O `npm audit` foi de 9 alertas (1 pacote crítico) para zero. Os alertas apareceram na prova do ambiente da equipe.

**Decisões**

- **Passou na frente da primeira tarefa da equipe.** Entre as falhas críticas do Next havia duas no otimizador de imagens, que o site usa em todas as capas. O `sharp` também converte as imagens anexadas aos pedidos do agente de conteúdo.
- **React continua no 18.** O Next 16.5.3 ainda aceita. Subir para o 19 junto misturaria correção de segurança com mudança maior; virou dívida no CHECKLIST.
- **Instalação feita pelo dono,** porque o `permissions.deny` nega instalar pacote.

**Verificação**

- `npm run build`: exit 0, 12 cases, 17 páginas estáticas.
- Versão antiga e nova lado a lado, em `/work`, `/contact` e `/work/produto`, em 390 px e 1440 px: 0,000% de pixels diferentes. O otimizador de imagem respondeu igual nas duas.
- `npm run images` com JPG, PNG e AVIF de teste: WebP em 2400 px, sem EXIF; o JPG tinha GPS na entrada.
- **Não verificado:** HEIC de celular; hover e menu aberto; se a falha alcançava o site na Vercel, que pode tratar imagens por conta própria.

## 01/01/2027 — Projeto da equipe criado e ambiente provado (`docs/prova-ambiente-equipe`)

**O que foi feito.** O dono criou o projeto no Claude Projects e mandou a primeira mensagem de `docs/equipe.md`. Uma thread só de leitura respondeu aos seis itens.

**Respostas da prova**

1. **Build:** passa depois de um `npm ci`.
2. **Skills e subagents:** `xp-cycle`, `update-content`, `planner`, `designer` e `code-reviewer` carregam. `new-feature` e `my-verify` só como texto, como o `agentes.md` já previa. O `agentes.md` foi lido.
3. **Capturas:** a receita funciona em 390 px e 1440 px. As capas não aparecem, porque a rede do ambiente bloqueia o Unsplash.
4. **PR:** sem bloqueio técnico, mas o envio foi só simulado. Deve sair em nome do dono.
5. **Captura no PR:** a thread não consegue anexar. Ela anexa na própria thread e põe o link no PR.
6. **Tarefas:** três sugestões. A do leitor de tela em `/contact` entrou no CHECKLIST com critérios.

**Decisões**

- **As threads usam o prefixo `claude/`.** É o único que elas conseguem enviar. Não enfraquece nada: o `check` roda em todo PR para a `main`, e o `check:paths` só olha `content/`, que continua proibido para a equipe.
- **Captura por link da thread,** não commitada no repo. Rejeitado: guardar imagens de evidência no repositório.

**Verificação**

- As afirmações da thread sobre o código foram conferidas no repo. As respostas sobre o ambiente da nuvem são relato dela.
- **Não verificado:** abertura real de um PR por uma thread e em nome de quem ele sai; capturas com os domínios liberados.

## 01/01/2027 — Setup na `main` e agente de conteúdo testado (`docs/registro-teste-agente`)

**O que foi feito.** O PR #6 (setup) entrou na `main` em 30/12/2026. Em seguida, o agente de conteúdo foi testado com o `CLAUDE.md` novo: primeiro em cópias locais do repo, depois no GitHub, do pedido ao PR. A correção do telefone exibido no site saiu desse teste (PR #9).

**Decisões**

- **O PR #6 foi mergeado sem o `check` ter rodado.** O GitHub não entregava máquina para o job, e quatro tentativas ficaram na fila. Com autorização do dono, a exigência do `check` saiu do ruleset por cerca de dez minutos, só para esse merge, e voltou logo depois. PR obrigatório e bloqueio de force push e de exclusão continuaram ativos. Base para aceitar: o PR não tocava em nenhum arquivo do site, o build local e o deploy de preview tinham passado. O `check` rodou depois do merge e passou.
- **Rejeitado: tirar o `check` da proteção de vez.** É a trava que impede um PR quebrado de chegar ao site.
- **O teste real usou um pedido que já estava no CHECKLIST** (o telefone), em vez de um inventado, para o resultado poder ser aproveitado.

**Descobertas**

- **A causa provável da fila era do GitHub.** O incidente "Run start delays for Actions runners" foi aberto em 30/12/2026 às 20:05 UTC e resolvido às 00:19 UTC, mas as nossas execuções já esperavam desde as 17:14 UTC. Até ele ser aberto, a página de status dizia "operational". Job parado na fila, sem máquina atribuída, não é erro do repo.
- **O grupo de runners `Default` da organização exclui repositórios públicos.** Não é a causa: ele serve para máquinas próprias, e o `ubuntu-latest` é do GitHub. Liberar repositório público nesse grupo não fez a fila andar.

**Verificação**

- Cópias locais, com as ferramentas e o formato de resposta do CI: pedido incompleto terminou em `needs-info`, sem arquivo alterado; troca de telefone terminou em `done`/`small`, só com a linha do telefone alterada e build com exit 0.
- GitHub, issue #7 (pilar sem dados): comentário com as perguntas, nenhum PR aberto.
- GitHub, issue #8 (telefone): PR #9 com uma linha alterada em `content/site.json`; `check` verde em 36 s, incluindo o `check:paths`.
- Site publicado, depois do merge: `/contact` e o rodapé mostram o mesmo número do link de ligação.
- **Não verificado:** pedido com imagem anexada no CI com o setup novo; `/agents` e `/permissions` numa sessão nova; qualquer coisa nas threads da nuvem.

## 30/12/2026 — Proteção da `main` (`chore/ai-dev-setup`)

**O que foi feito.** Criado no GitHub o ruleset `main`: PR obrigatório com 0 aprovações, check `check` obrigatório, sem force push, sem exclusão da branch e sem exceções. Criado pela API, com autorização do dono, antes do push do setup.

**Decisões**

- **Check preso ao GitHub Actions.** A regra exige o `check` vindo do app do GitHub Actions, para outro app não satisfazer a exigência com um check de mesmo nome.
- **Branch não precisa estar atualizada com a `main` para o merge.** Exigir isso obrigaria a refazer o CI de cada PR a cada merge, sem ganho com um mantenedor só. Risco aceito: dois PRs verdes podem quebrar juntos.
- **0 aprovações,** pelo motivo registrado em `docs/equipe.md`.

**Descobertas**

- O GitHub liga sozinho o `require_extra_approval_for_unattributed_changes`. Pela documentação, vale só para PR aberto pelo Copilot e não tem efeito com 0 aprovações. Rever se um dia a regra passar a exigir 1.

**Verificação**

- Regras efetivas lidas pela API: as quatro ativas na `main` e nenhuma numa branch `content/`, então o push do agente de conteúdo não é afetado.
- **Não verificado:** a recusa real de um push direto na `main`. Não foi tentada.

## 28/12/2026 — Estrutura de desenvolvimento com IA (`chore/ai-dev-setup`)

**O que foi feito.** Montagem da estrutura do guia AI-DEV-SETUP v4. Cenário: brownfield com IA parcial. O repo já tinha o `CLAUDE.md`, a skill `update-content` e os dois workflows do agente de conteúdo; faltava todo o método de desenvolvimento. Entraram o `xp-cycle`, as skills `new-feature` e `my-verify`, quatro regras em `.claude/rules/`, os subagents `code-reviewer`, `planner` e `designer`, o `permissions.deny`, o template de spec, o template de PR, este par CHECKLIST/JOURNAL e `docs/equipe.md`.

**Decisões**

- **Modos de trabalho: par e equipe.** O modo autônomo ficou de fora porque exige testes automatizados, que o projeto não tem. O modo equipe aceita repo sem suíte, limitado a página, conteúdo e imagem.
- **Verificação pela estratégia "página".** Critérios antes do código; depois, build verde, links, capturas em 390 px e 1440 px, texto alternativo e console. Rejeitado por ora: instalar um framework de teste junto com o setup (dependência nova e um passo a mais no CI). A decisão ficou aberta no CHECKLIST.
- **Rota leve para o porquê das decisões:** este JOURNAL e a gaveta "Dívidas arquiteturais" do CHECKLIST. Rejeitado: ADR formal em `docs/adr/`, que não se paga num projeto mantido por uma pessoa.
- **CHECKLIST, JOURNAL e CONCLUIDOS versionados, escritos para ser públicos.** O modo equipe atualiza os três por PR, então precisam estar no repo. Rejeitados: tornar o repo privado antes (pode depender de plano pago; não foi conferido) e manter os arquivos fora do git (as threads da nuvem não veriam o estado).
- **`git push` liberado em branch; `main` e force push negados.** Negar todo push tiraria da sessão local a abertura de PR. Limite conhecido: o `deny` casa por padrão de texto, e um `git push` simples com a `main` ativa passa. A trava de verdade é a proteção de branch, ainda pendente.
- **Um especialista além do planner e do revisor: `designer`.** Rejeitado: um especialista de conteúdo, que repetiria as regras da skill `update-content`.
- **Modelos:** `planner` em fable, `code-reviewer` em opus, `designer` em sonnet, por escolha do dono.
- **Preferências individuais:** só o `CLAUDE.local.md` no `.gitignore` e o parágrafo de precedência no `CLAUDE.md`. As preferências do dono já valem em todos os projetos pela configuração dele.
- **Seis invariantes:** quatro tiradas do código e duas escritas pelo dono (merge e push na `main` só pelo humano; imagem só com direito de uso confirmado). Uma terceira regra dele, página com `[PENDENTE]` fica escondida, completou a invariante dos fatos.
- **Classificação de risco.** Página nova em `content/pages/` é R1. "Rota nova" (R2) é arquivo novo em `app/`. Tipo novo de seção é R1 quando só acrescenta, e o PR avisa que a skill `update-content` precisa ser atualizada pelo dono.
- **`CLAUDE.md` só recebeu acréscimos.** As regras do agente de conteúdo ficaram palavra por palavra, porque o workflow do CI depende delas. O texto novo diz que thread do Claude Projects é desenvolvimento, para a regra "when in doubt" não a tratar como pedido de conteúdo.

**Descobertas**

- **Chrome headless não renderiza abaixo de 500 px.** `--window-size=390` devolve uma imagem de 390 px de uma página renderizada em 500 px, cortada. Medido com `innerWidth`: 500. A saída foi uma moldura com `iframe` de 390 px servida por HTTP local; por `data:` o navegador bloqueia o acesso ao site. A receita está no `xp-cycle`.
- **Item escondido dá 404 também no preview.** O loader tira o que tem `hidden: true` e as rotas têm `dynamicParams = false`. Por isso a revisão de página escondida é feita com capturas de uma cópia local.
- **O que a documentação do Claude Projects diz e não diz.** `.claude/rules/` carrega no início das threads, menos as regras com `paths:`; o `permissions.deny` do repo não é aplicado. Ela não diz com que identidade os PRs são abertos. O `CLAUDE.md` aponta para o `agentes.md` de qualquer jeito, e a primeira mensagem de `docs/equipe.md` confirma os dois pontos na prática.
- **O `gh` não envia imagem para o corpo de um PR.** Como a thread anexa as capturas é pergunta da primeira mensagem. Até a resposta, nenhuma captura é commitada.
- **A `main` não tem proteção de branch.** Ligada, ela barra push direto, force push e merge com o CI vermelho. O merge de um PR verde continua sendo só instrução, porque o repo tem um colaborador e a proteção fica com 0 aprovações.

- **O `deny` novo vale na sessão em andamento.** Um comando de validação que continha os textos negados, dentro de uma simulação, foi barrado. A lista de comandos de teste passou a ser lida de um arquivo.

**Revisão independente**

A primeira rodada reprovou o setup, com um bloqueio: a seção de proibições do `CLAUDE.md` se chamava "Never, in any mode" e, por isso, alcançava o agente de conteúdo. Duas frases dela contradiziam regras dele: escrever `[PENDENTE]` onde ele deve responder `needs-info`, e exigir confirmação de direito de uso para imagem anexada ao pedido. A seção passou a se chamar "Never, in development" e abre dizendo que o agente de conteúdo segue só as regras dele.

Outros pontos corrigidos depois da revisão:

- o `agentes.md` vence também o restante do `CLAUDE.md`, não só as skills;
- o template de PR ganhou "Plano e risco" e a linha de critérios;
- página tocada sem captura reprova e deixa o PR em rascunho, dito do mesmo jeito no `xp-cycle`, no `agentes.md` e no revisor;
- a receita de captura passou a esperar o servidor responder e a encerrar os processos pelo PID;
- `#AAAAAA` aparece em 11 pontos, não em 10;
- proteger a `main` vem antes do merge do setup;
- a identidade dos PRs das threads virou hipótese a confirmar.

A segunda rodada, feita pelo `code-reviewer` do próprio repo, terminou em `REVISAO: APROVADA`, com três pontos de atenção corrigidos em seguida: o `allow` de `git diff`, `git status` e `git log` deixou de casar com comandos de nome parecido, como `git difftool`; o `agentes.md` passou a dizer o que a proteção de branch barra e o que não barra; e a espera da receita de captura ganhou limite de 30 s.

**Verificação**

- `npm run build` na `main`, antes de qualquer mudança, e de novo com o setup pronto: exit 0, "content valid — site "S7UDIO", 12 published case(s), 0 published page(s)", 17 páginas estáticas geradas.
- `npm run check:paths -- origin/main`: exit 0 com "0 changed file(s)". Não prova nada sobre o setup, porque compara commits e ainda não havia nenhum.
- Captura de `/work` pela receita do `xp-cycle`: 1440 px direta e 390 px com a moldura. A de 390 px foi aberta e conferida (barra com "Menu" e margem dos dois lados).
- `git diff CLAUDE.md`: só acréscimos, nenhuma linha existente removida ou alterada; 149 linhas no total.
- Simulação do `deny` por casamento de padrão: os três comandos do agente do CI passam; push na `main`, force push, instalação de pacote, `git add .` e `gh pr merge` são negados; `git push` simples passa.
- **Não verificado:** o agente de conteúdo rodando no CI com o `CLAUDE.md` novo; `/agents` e `/permissions` numa sessão nova; se o `deny` barra o `npm install` sem argumento; qualquer coisa nas threads da nuvem.
