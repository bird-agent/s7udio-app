# S7UDIO

Site institucional do S7UDIO — estúdio que constrói SaaS verticais em parceria com especialistas de mercado. Receita recorrente compartilhada, construção conjunta, foco em retenção. Next.js 16 (App Router) + Tailwind + TypeScript. Conteúdo em JSON, pronto para ser editado pelo agente de IA.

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
  contact/page.tsx        # Cards de contato
  [slug]/page.tsx         # Páginas extras montadas por seções (content/pages)

components/
  NavPill.tsx             # Pill desktop / barra+overlay mobile, link ativo azul
  Footer.tsx              # CTA + stack centralizada + watermark SVG full-bleed
  LogoM.tsx               # Logo SVG (não usado atualmente; logo vem de /public/logos/svg-s7.svg)
  CaseCard.tsx            # Imagem + overlay no hover/touch
  sections/               # Biblioteca de seções: hero, text, image, gallery, cta, case-grid

content/
  site.json               # Nome, SEO, contatos, menu, página de contato, footer
  cases/<slug>.json       # Um arquivo por pilar/projeto (ordem pelo campo order)
  pages/<slug>.json       # Páginas extras (lista de seções)

lib/content/
  schemas.ts              # Schemas Zod — contrato de todo o conteúdo
  index.ts                # Leitura + validação (getSite, getCases, getPages…)

scripts/
  validate.ts             # npm run validate
  images.ts               # npm run images — WebP, redimensiona, remove EXIF/GPS
  check-paths.ts          # npm run check:paths — PR só pode mexer em content/ e public/images/

.claude/skills/update-content/   # Skill do agente de conteúdo (+ exemplos)
docs/agent-test-requests.md      # 10 pedidos de teste do agente
```

## Conteúdo em JSON

Todo o texto, contatos, links e imagens ficam em `content/`, validados por Zod
(`lib/content/schemas.ts`). `npm run validate` aponta arquivo e campo de
qualquer erro, confere se imagens locais existem e se links internos apontam
para páginas publicadas. O `npm run build` roda a validação antes do build.

Cada item de `content/cases/` representa **um pilar do método S7UDIO**. Todo
case **precisa** de `cover` — o card É a imagem. `"hidden": true` despublica
sem apagar.

## Customizar para outro cliente

1. **`content/site.json`** — nome, SEO, contatos, menu, textos de contato e footer
2. **`content/cases/`** — pilares/projetos (cada um precisa de `cover`, `title`, `tagline`, `body`)
3. **Logo** — substituir `public/logos/svg-s7.svg`
4. **Cor de acento** (azul) em `tailwind.config.ts` → `colors.accent`

## Rodar

```bash
npm install
npm run dev
npm run validate                           # checa o conteúdo
npm run images -- inbox/foto.jpg --name x  # converte imagem para public/images/x.webp
```

http://localhost:3000

Sem scripts de lint ou test — `npm run build` (validate + TS strict) é o gate.

## Decisões técnicas

- **Mobile sem hover:** `CaseCard` é client component que detecta `onTouchStart` e adiciona `.is-touched` por 2.2s. CSS aplica overlay em `:hover`, `:focus-visible`, `:active` e `.is-touched`.
- **Home redireciona para /work:** o portfólio É a landing. Active state da nav considera `/` como `/work`.
- **Grid uniforme:** todos os cards seguem `aspect-[4/3]` no mobile e `aspect-[3/2]` no desktop, 2 colunas, gap mínimo.
- **NavPill responsivo:** pill flutuante no desktop (md+); no mobile, barra fixa no topo com botão "Menu" abrindo overlay full-screen com blur (body scroll lock + Escape).
- **Watermark do footer:** SVG com `textLength="100"` + `lengthAdjust="spacingAndGlyphs"` — preenche de ponta a ponta independente da largura do viewport.
- **Imagens remotas:** `next.config.mjs` permite `images.unsplash.com` e `res.cloudinary.com`. Novos hosts precisam ser adicionados lá e em `REMOTE_IMAGE_HOSTS` (`lib/content/schemas.ts`).
- **Path alias:** `@/*` aponta para a raiz (`@/lib/...`, `@/components/...`).
