# <Nome da entrega>

- **Data:** AAAA-MM-DD
- **Risco:** R0 | R1 | R2 | R3 (ver `.claude/rules/agentes.md`)
- **Origem:** issue, item do `CHECKLIST.md` ou pedido direto

## O quê

O que muda para quem visita o site, em duas ou três frases. Sem detalhe de implementação.

## Fora do escopo

O que esta entrega não faz.

## Critérios de aceitação

- **DADO** <estado inicial> **QUANDO** <ação> **ENTÃO** <resultado que dá para conferir>
- **DADO** ... **QUANDO** ... **ENTÃO** ...

Inclua pelo menos um critério para a tela de 390 px e um caso de borda (texto longo, campo opcional vazio, item escondido).

## Conteúdo e fatos

| Texto, número ou imagem | Fonte |
|---|---|
| <o que entra na página> | <quem forneceu, onde> |

O que não tem fonte entra como `[PENDENTE]`, e a página ou o case fica com `hidden: true`.

## Arquivos que deve tocar

- `<caminho>`

## O que será conferido

- [ ] `npm run build` verde
- [ ] Capturas em 390 px e 1440 px de: <páginas>
- [ ] Links: <quais>
- [ ] Texto alternativo das imagens novas
- [ ] Console sem erro
