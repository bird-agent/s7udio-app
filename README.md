# Agency Template (v2)

Template de site institucional minimalista para agências/estúdios, replicando o design da [Makemore](https://www.makemore.co/our-work). Next.js 14 + Tailwind + TypeScript.

## Princípios de design

- **Fundo preto puro** (#000), branco no texto
- **Cards são imagens** — texto só aparece no hover (desktop) ou no toque (mobile)
- **Nav pill flutuante** centralizada no topo, com botão ativo em azul
- **Página de contato com 5 cards centralizados**, muito espaço vazio em volta
- **Uma família tipográfica só** (Inter)
- **Sem decoração desnecessária** — sem grain, sem marquees, sem CTAs grandes, sem footer pesado

## Estrutura

```
app/
  layout.tsx              # NavPill global, fundo preto
  page.tsx                # Redireciona para /work
  work/
    page.tsx              # Grid 2 colunas de cases (cards = imagens)
    [slug]/page.tsx       # Página individual
  contact/page.tsx        # 5 cards centralizados na tela

components/
  NavPill.tsx             # Nav pill flutuante com link ativo azul
  LogoM.tsx               # Logo "M" em SVG
  CaseCard.tsx            # Imagem + overlay no hover/touch

data/
  agency.ts               # Nome, contatos, endereço
  cases.ts                # Lista de projetos
```

## Customizar para outro cliente

1. **`data/agency.ts`** — nome, email, telefone, endereço
2. **`data/cases.ts`** — projetos (cada um precisa de `cover`, `client`, `tagline`)
3. **`components/LogoM.tsx`** — substitua o SVG pelo logo do cliente
4. Cor de acento (azul) em `tailwind.config.ts` → `colors.accent`

## Rodar

```bash
npm install
npm run dev
```

http://localhost:3000

## Decisões técnicas

- **Mobile sem hover:** o `CaseCard` é client component que detecta `onTouchStart` e adiciona `.is-touched` por 2.2s. CSS aplica overlay tanto em `:hover` quanto em `.is-touched`.
- **Home redireciona para /work:** segue o padrão da Makemore (o portfólio É a landing).
- **Grid uniforme:** todos os cards têm a mesma proporção (`aspect-[3/2]` no desktop), 2 colunas, gap mínimo. Sem variação dramática de tamanho — fidelidade ao original.
