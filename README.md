# S7UDIO

Site institucional do S7UDIO — estúdio que constrói SaaS verticais em parceria com especialistas de mercado. Receita recorrente compartilhada, construção conjunta, foco em retenção. Next.js 14 (App Router) + Tailwind + TypeScript.

Inspirado no design da [Makemore](https://www.makemore.co/our-work).

## Princípios de design

- **Fundo preto puro** (#000), branco no texto
- **Cards são imagens** — texto só aparece no hover (desktop) ou no toque (mobile)
- **Nav pill flutuante** no desktop / **barra full-width + menu overlay** no mobile, com link ativo em azul
- **Página de contato com 4 cards** (2 colunas no mobile, 4 no desktop)
- **Uma família tipográfica só** (Inter)
- **Sem decoração desnecessária** — sem grain, sem marquees, sem CTAs grandes, sem footer pesado

## Estrutura

```
app/
  layout.tsx              # NavPill + Footer global, fundo preto
  page.tsx                # Redireciona para /work
  work/
    page.tsx              # Grid 2 colunas de pilares (cards = imagens)
    [slug]/page.tsx       # Página individual de pilar
  contact/page.tsx        # 4 cards de contato

components/
  NavPill.tsx             # Pill desktop / barra+overlay mobile, link ativo azul
  Footer.tsx              # CTA + stack centralizada + watermark SVG full-bleed
  LogoM.tsx               # Logo SVG (não usado atualmente; logo vem de /public/logos/svg-s7.svg)
  CaseCard.tsx            # Imagem + overlay no hover/touch

data/
  agency.ts               # Nome, email, telefone, booking URL
  cases.ts                # Lista dos 12 pilares do método
```

## Conteúdo data-driven

O site inteiro é alimentado por dois arquivos:

- **`data/agency.ts`** — `name`, `email`, `phone`, `bookingUrl`. Consumido por `app/layout.tsx` (metadata title), Footer e página de contato.
- **`data/cases.ts`** — array de `Case` (`slug`, `client`, `tagline`, `cover`, opcional `body[]`). Cada item representa **um pilar do método S7UDIO**, não um cliente avulso. Todo case **precisa** de `cover` — o card É a imagem.

## Customizar para outro cliente

1. **`data/agency.ts`** — nome, email, telefone, URL de booking
2. **`data/cases.ts`** — pilares/projetos (cada um precisa de `cover`, `client`, `tagline`)
3. **Logo** — substituir `public/logos/svg-s7.svg`
4. **Cor de acento** (azul) em `tailwind.config.ts` → `colors.accent`

## Rodar

```bash
npm install
npm run dev
```

http://localhost:3000

Sem scripts de lint ou test — type-check via `next build` (TS strict).

## Decisões técnicas

- **Mobile sem hover:** `CaseCard` é client component que detecta `onTouchStart` e adiciona `.is-touched` por 2.2s. CSS aplica overlay em `:hover`, `:focus-visible`, `:active` e `.is-touched`.
- **Home redireciona para /work:** o portfólio É a landing. Active state da nav considera `/` como `/work`.
- **Grid uniforme:** todos os cards seguem `aspect-[4/3]` no mobile e `aspect-[3/2]` no desktop, 2 colunas, gap mínimo.
- **NavPill responsivo:** pill flutuante no desktop (md+); no mobile, barra fixa no topo com botão "Menu" abrindo overlay full-screen com blur (body scroll lock + Escape).
- **Watermark do footer:** SVG com `textLength="100"` + `lengthAdjust="spacingAndGlyphs"` — preenche de ponta a ponta independente da largura do viewport.
- **Imagens remotas:** `next.config.mjs` permite `images.unsplash.com` e `res.cloudinary.com`. Novos hosts precisam ser adicionados lá.
- **Path alias:** `@/*` aponta para a raiz (`@/data/...`, `@/components/...`).
