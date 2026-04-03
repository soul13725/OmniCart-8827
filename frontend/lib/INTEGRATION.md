# SmartMart Integration Flow

## Auth Flow

1. Login submits credentials through `lib/api.ts`.
2. JWT access and refresh tokens are persisted through `lib/token-storage.ts`.
3. `components/providers/app-providers.tsx` hydrates the stored session on app startup.
4. If an access token exists, the provider fetches the current profile from `/auth/me/`.
5. If the token is invalid, the provider logs the user out and clears cart state.

## Token Refresh Flow

- The Axios client automatically attaches the access token.
- On a `401`, the client attempts `/auth/refresh/`.
- If refresh succeeds, the request is retried with the new access token.
- If refresh fails, local session state is cleared.

## Protected Route Flow

- `hooks/use-auth-guard.ts` protects authenticated pages.
- Admin pages additionally require `admin` or `staff` roles.
- Unauthorized users are redirected to `/login` or `/`.

## Cart Synchronization

- Cart state is stored in Zustand.
- The global app provider synchronizes cart state after session hydration.
- Cart state is cleared automatically when the user logs out or the session becomes invalid.

## Checkout Integration

- Checkout submits shipping, billing, payment method, and notes to `/orders/`.
- After a successful order, the frontend refetches the cart and redirects to `/orders`.

## Admin Integration

- The admin dashboard pulls:
  - analytics summary
  - products
  - categories
  - orders
  - users
- Admin actions post back to the API and then refresh dashboard state.
