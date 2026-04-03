# SmartMart Frontend

## Overview

The SmartMart frontend is built with:

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- shadcn-style component setup
- Framer Motion
- Zustand

## Initialization Summary

Phase 5 establishes:

- Next.js application structure under `frontend/app`
- global layout and theme providers
- Tailwind and PostCSS configuration
- shadcn-compatible `components.json`
- shared API client in `lib/api.ts`
- auth and cart stores in `store/`
- shared types in `types/`

## Folder Structure

```text
frontend/
├── app/
│   ├── (auth)/
│   ├── admin/
│   ├── cart/
│   ├── checkout/
│   ├── orders/
│   ├── products/
│   ├── profile/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── providers/
│   ├── sections/
│   └── ui/
├── hooks/
├── lib/
├── public/
├── store/
├── styles/
├── tests/
├── types/
├── components.json
├── Dockerfile
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Environment

Copy:

```bash
cp .env.local.example .env.local
```

Expected variables:

- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_SITE_URL`

## Local Run

```bash
npm install
npm run dev
```

## Key Files

- App shell: `app/layout.tsx`
- Global styles: `app/globals.css`
- API client: `lib/api.ts`
- Integration flow: `lib/INTEGRATION.md`
- Auth store: `store/auth-store.ts`
- Cart store: `store/cart-store.ts`
- Theme provider: `components/providers/theme-provider.tsx`
