---
name: xp-cycle
description: Ciclo de desenvolvimento do site (código, design, correção, refatoração e página nova feitos por desenvolvedor ou por thread do Claude Projects). Usar sempre que for implementar feature, corrigir bug ou refatorar, antes de escrever qualquer código. Não usar em pedido de conteúdo do dono do site, por issue, e-mail ou texto colado na conversa, que segue a skill update-content.
---

# xp-cycle — site S7UDIO

O humano é o piloto; a IA é o copiloto. Sem humano na sessão (modo equipe), cada ponto "esperar a aprovação" abaixo segue `.claude/rules/agentes.md`.

## Estratégia de verificação: "página" (estado real)

O projeto **não tem suíte de testes nem lint**. O gate é `npm run build`, que roda `npm run validate` antes (schemas, imagens locais existentes, links internos apontando para rota publicada) e depois o TypeScript strict e a geração estática.

Por isso o Red/Green não acontece aqui. No lugar dele: critérios escritos antes do código e evidência que dá para ver depois.

| Camada | Prova hoje | Onde |
|---|---|---|
| Conteúdo (`content/**`) | `npm run validate` | `lib/content/schemas.ts`, `lib/content/index.ts` |
| Tipos e rotas | `npm run build` | saída do build |
| Tela (`app/`, `components/`) | captura em 390 px e 1440 px, console sem erro | fora do repo |
| Lógica (`lib/content/`, `scripts/`) | nenhum teste automatizado | ver abaixo |

Lógica sem teste: com humano na sessão, o plano aprovado descreve o caso manual que prova a mudança. Sem humano, é R2 (`agentes.md`). Quando um framework de teste entrar, lógica passa a TDD e esta seção, a tabela e o `CLAUDE.md` são atualizados.

## Etapas

1. **Spec.** Mudança com regra de comportamento ganha `docs/specs/<feature>.md`, a partir de `docs/specs/FEATURE-template.md`, com critérios DADO/QUANDO/ENTÃO. Ajuste de poucas linhas dispensa, e o plano diz isso.
2. **Plano.** Investigar o código, listar os arquivos, classificar o risco (`agentes.md`) e esperar a aprovação.
3. **Critérios e lista de conferência** (no lugar do Red). Antes do código: os critérios e o que será conferido (quais páginas, em quais larguras, quais links).
4. **Implementar.** O mínimo que atende aos critérios.
5. **Refatorar.** Só no que a mudança tocou.
6. **Verificar.** Gate, evidência de página (abaixo) e `/my-verify`.
7. **Commit.** Pequeno, Conventional Commits, `git add` com os caminhos. No modo par a IA sugere e o humano manda.
8. **Documentar.** "Onde estou" e pendências no `CHECKLIST.md`, `[x]` para `docs/checklist/CONCLUIDOS.md`, entry no `JOURNAL.md`. Decisão que vale para o projeto inteiro vai no JOURNAL com o porquê e as alternativas rejeitadas. Sem humano na sessão, nada disso é editado: a entrada vai na descrição do PR.

## Evidência de página (etapa 6)

- `npm run build` verde, com o resumo da saída real.
- Links: os do JSON o `validate` já confere. Link escrito em componente é conferido à mão.
- Captura de cada página tocada em **390 px** e **1440 px**.
- Texto alternativo em toda imagem nova (`coverAlt`, `imageAlt`, `alt`).
- Console do navegador sem erro.
- O que não foi possível abrir ou capturar entra em **"Não verificado"**, nunca como feito. Página tocada sem captura não está pronta: o `code-reviewer` reprova e, sem humano na sessão, o PR fica em rascunho.

### Como capturar

Receita conferida em 28/12/2026 no macOS com Chrome 159. Em outro ambiente, adaptar o navegador e dizer o que mudou.

```bash
CHROME="<binário do Chrome ou Chromium do ambiente>"
OUT="<pasta fora do repo>"
npm run build
npx next start -p 3111 & SRV=$!
for i in $(seq 30); do curl -sf http://127.0.0.1:3111/work >/dev/null && break; sleep 1; done

# 1440 px
"$CHROME" --headless=new --hide-scrollbars --window-size=1440,900 \
  --screenshot="$OUT/work-1440.png" http://127.0.0.1:3111/work

# 390 px: precisa de moldura (ver o aviso abaixo)
mkdir -p "$OUT/moldura"
printf '<body style="margin:0;background:#444"><iframe src="http://127.0.0.1:3111/work" style="width:390px;height:844px;border:0"></iframe>' > "$OUT/moldura/index.html"
python3 -m http.server 3112 --bind 127.0.0.1 -d "$OUT/moldura" & MOLD=$!
for i in $(seq 30); do curl -sf http://127.0.0.1:3112/ >/dev/null && break; sleep 1; done
"$CHROME" --headless=new --hide-scrollbars --window-size=500,844 --virtual-time-budget=8000 \
  --screenshot="$OUT/work-390.png" http://127.0.0.1:3112/

kill $SRV $MOLD
```

- **Aviso:** abaixo de 500 px o Chrome headless renderiza em 500 px e corta a imagem. `--window-size=390,844` gera uma captura falsa de celular. Sinal da captura falsa: a barra do topo sem o botão "Menu" e o conteúdo encostado na borda direita.
- A moldura precisa ser servida por HTTP local: aberta por `data:`, o navegador bloqueia o acesso ao site.
- Página mais alta que a tela: aumentar a altura na janela e no `iframe`.
- Outra página: trocar `/work` nos dois endereços e no nome dos arquivos.
- Captura com página de erro: o servidor não subiu em 30 s ou a porta já estava em uso por outro processo. Ler a saída dele e, se for a porta, trocar 3111 e 3112.
- As capturas ficam fora do repo e não são commitadas.

## Página ou case com `hidden: true`

Escondido dá 404 no site local e no preview da Vercel: o loader tira o item (`lib/content/index.ts`) e as rotas têm `dynamicParams = false`. Para revisar:

1. Tirar o `hidden` **só na cópia local** e capturar em 390 px e 1440 px. Se houver `[PENDENTE]`, trocar também cada marcador por "(to be confirmed)": sem o `hidden`, o `validate` e o build recusam o marcador.
2. Restaurar `hidden: true` e cada `[PENDENTE]` **antes do commit**, e conferir no `git diff` que os dois voltaram.
3. Capturas no PR, com a nota de que o preview dá 404 de propósito.
4. Conferir que este comando sai vazio:

   ```bash
   for f in $(grep -rl "PENDENTE" content); do grep -q '"hidden": true' "$f" || echo "$f"; done
   ```

Link de menu para a página só entra no PR que a publica: link interno para página escondida falha no `validate`.

## Invariantes (conferir antes de concluir)

- [ ] Texto, contato e link do site estão em `content/`, não em componente; nenhum schema ou checagem foi afrouxado
- [ ] Nenhum fato sem fonte do dono; o que faltou está como `[PENDENTE]`, em item com `hidden: true`, e nunca em `site.json`
- [ ] Nada sensível no diff: segredo, dado de cliente ou pessoal, caminho de máquina, foto original
- [ ] Imagem local passou por `npm run images`; direito de uso confirmado pelo dono
- [ ] Isolamento do agente de conteúdo intacto (`check:paths`, token só de leitura, sem `pull_request_target`)
- [ ] Nenhum merge e nenhum push na `main` feito pela IA
- [ ] Nenhuma dependência nova sem ok

## Anti-patterns

- Codar antes do plano aprovado
- Dizer "testado" quando só o build rodou
- Entregar captura de 390 px feita com `--window-size=390`
- Commitar com o `hidden` removido para a captura
- Refatorar ou reformatar o que a mudança não pediu
- Commit gigante, ou que mistura mudança e dependência sem relação
- `git add .`
- Fechar entrega sem atualizar CHECKLIST e JOURNAL
