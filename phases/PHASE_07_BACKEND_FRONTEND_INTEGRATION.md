# Phase 7: Backend + Frontend Integration

## Status

Completed

## Objective

Connect the storefront and admin UI to the live Django API with token-aware requests and synchronized client state.

## Scope

- Connect login/register/profile to backend auth APIs
- Connect listing/detail pages to product APIs
- Connect cart actions to backend cart state
- Connect checkout to order creation
- Connect admin dashboard to analytics, product, user, and order APIs

## Primary Files

- `frontend/lib/api.ts`
- `frontend/lib/token-storage.ts`
- `frontend/lib/INTEGRATION.md`
- `frontend/hooks/use-auth-guard.ts`
- `frontend/store/auth-store.ts`
- `frontend/store/cart-store.ts`
- `frontend/components/providers/app-providers.tsx`
- `frontend/app/*`

## Validation

- Authenticated routes redirect safely
- Cart state stays synchronized after add/update/remove
- Order placement clears cart and updates order history
- Session hydration validates the current user against the backend
