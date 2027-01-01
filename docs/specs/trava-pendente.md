# Trava do [PENDENTE] em conteúdo publicado

- **Data:** 2027-01-01
- **Risco:** R2 (lógica sem teste automatizado), aprovado pelo dono em 01/01/2027; critério 5 pedido por ele no mesmo dia
- **Origem:** item do `CHECKLIST.md`, em "Travas e qualidade"

## O quê

`[PENDENTE]` marca um fato que o dono ainda não forneceu. O `npm run validate` e o build passam a recusar o marcador em conteúdo publicado. Nada muda para quem visita o site.

## Fora do escopo

- Alterar schema, limite ou checagem existente.
- Checar a palavra "pendente" sem colchetes, que é texto legítimo.
- Teste automatizado: o framework ainda não foi escolhido.

## Critérios de aceitação

1. **DADO** uma página ou case publicado com `[PENDENTE]` em qualquer texto, **QUANDO** rodo `npm run validate`, **ENTÃO** ele falha e diz qual é o arquivo.
2. **DADO** `content/site.json` com `[PENDENTE]`, **QUANDO** rodo `npm run validate`, **ENTÃO** ele falha.
3. **DADO** uma página ou case com `hidden: true` e `[PENDENTE]`, **QUANDO** rodo `npm run validate`, **ENTÃO** ele passa.
4. **DADO** o conteúdo atual, **QUANDO** rodo `npm run validate` e `npm run build`, **ENTÃO** os dois passam.
5. **DADO** uma página ou case publicado com texto depois do marcador, dentro dos colchetes, como `[PENDENTE: preço]` ou `[PENDENTE - preço]`, **QUANDO** rodo `npm run validate`, **ENTÃO** ele falha e diz qual é o arquivo.

Borda: `[pendente]` e `[ PENDENTE ]` também são recusados. A palavra "pendente" sem colchetes passa.

## Arquivos que deve tocar

- `lib/content/index.ts`, só com acréscimos

## O que será conferido

- [ ] Os cinco critérios, com a saída real no PR e sem arquivo de teste no repositório
- [ ] `npm run build` verde
- [ ] Nenhuma linha removida em `lib/content/`

Sem tela tocada: não há captura.
