# SmartMart App Routes

## Customer Pages

- `/` homepage
- `/products` product listing
- `/products/[slug]` product detail
- `/cart` cart page
- `/checkout` checkout page
- `/orders` customer orders
- `/profile` customer profile

## Authentication Pages

- `/login`
- `/register`
- `/forgot-password`

These are implemented under the Next.js route group:

- `app/(auth)/login/page.tsx`
- `app/(auth)/register/page.tsx`
- `app/(auth)/forgot-password/page.tsx`

## Admin Page

- `/admin` SmartMart admin dashboard

## Shared App Shell

- `app/layout.tsx` global layout
- `app/loading.tsx` loading state
- `app/globals.css` global styles and theme tokens
