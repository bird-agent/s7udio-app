---
paths:
  - "app/**"
  - "components/**"
  - "lib/**"
  - "scripts/**"
---

# Convenções de código

Derivadas do código existente. O que o `CLAUDE.md` já diz (rotas, tokens do Tailwind, `await params`, alias `@/`) não se repete aqui.

## Componentes e páginas

- **Server component por padrão.** `"use client"` só existe onde há estado ou evento: `components/CaseCard.tsx` e `components/NavPill.tsx`.
- **Conteúdo só pelos getters** de `@/lib/content` (`getSite`, `getCases`, `getCase`, `getPages`, `getPage`). Componente não importa JSON nem usa `fs`.
- **Tipos vêm do schema** (`@/lib/content/schemas`). Props de seção: `SectionOf<"tipo">`, de `components/sections/types.ts`.
- **Em seção, link vindo do conteúdo usa `SmartLink`** (`components/sections/SmartLink.tsx`, usado em `Hero.tsx` e `CtaSection.tsx`): interno vira `next/link`, `https://` abre em aba nova com `rel="noopener noreferrer"`, `mailto:` e `tel:` abrem na mesma aba. `NavPill.tsx`, `Footer.tsx` e `app/contact/page.tsx` tratam o link à mão; não são o modelo para seção nova.
- **Imagem de conteúdo usa `next/image`** com `fill` dentro de um contêiner com `aspect-*`, e `sizes` quando ela não ocupa a largura toda (`CaseCard.tsx`, `Gallery.tsx`). O logo é a exceção: `<img>` em `NavPill.tsx`.
- **Site inteiro estático.** Rota dinâmica tem `generateStaticParams` e `dynamicParams = false`.
- **Título de página interna:** `` `${titulo} — ${getSite().name}` ``.

## Estilo

- Um tom de cinza está escrito à mão em vários componentes (`#AAAAAA`) e é diferente do token `muted`. É dívida registrada no `CHECKLIST.md`: não trocar em massa e não decidir sozinho qual dos dois vale.
- Cabeçalho de seção e botão de ação seguem as classes já usadas em `Hero.tsx` e `CtaSection.tsx`. Copiar de lá em vez de criar variação.

## Loader e scripts

- **Erro de conteúdo é acumulado**, não lançado no meio: cada problema vira um `ContentError` (`{ file, message }`) e `load()` lança uma vez, com todos (`lib/content/index.ts`).
- **Mensagem de erro diz o arquivo, o campo e o que fazer**, em inglês, porque quem lê pode ser o agente de conteúdo.
- **Scripts** rodam com `tsx`, importam por caminho relativo (`../lib/content`), imprimem `✓` ou `✗` e saem com código 1 em qualquer erro.
- **Objeto de conteúdo é `z.strictObject`**: campo desconhecido é erro. Limite de tamanho usa o helper `text(max)`.
- Comentário novo em inglês, como em `lib/`, `scripts/` e `components/sections/`.
