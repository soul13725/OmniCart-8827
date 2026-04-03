# SmartMart Phase 1 Planning

## 1. Project Architecture

SmartMart is structured as a decoupled monorepo with a `Next.js 15` frontend, a `Django + Django REST Framework` backend, and `PostgreSQL` as the system of record. The frontend handles the customer-facing storefront, profile flows, and admin dashboard UI. The backend exposes JWT-protected REST APIs for authentication, catalog, cart, orders, payments, and analytics. Media storage is designed for local development and AWS S3 in production. Nginx fronts the system in containerized and EC2 deployments, routing storefront traffic to Next.js and `/api` traffic to Django.

Clean architecture is applied through domain-oriented Django apps:

- `accounts`: custom user model, authentication, password reset, admin user management
- `products`: categories, products, reviews, gallery images, search, filtering
- `cart`: account-bound cart and cart item lifecycle
- `orders`: checkout, order creation, status tracking, order items
- `payments`: payment records and payment status administration
- `analytics`: admin dashboard summaries and category/product insights

## 2. Frontend-Backend Communication

The frontend communicates with the backend over REST using a centralized Axios client in `frontend/lib/api.ts`. JWT access tokens are attached to outgoing requests. On `401`, the client attempts to refresh the access token using the stored refresh token. Core flows are:

- Auth: `/auth/register/`, `/auth/login/`, `/auth/refresh/`, `/auth/me/`
- Catalog: `/products/categories/`, `/products/items/`, `/products/items/{slug}/`
- Cart: `/cart/`, `/cart/{item_id}/`, `/cart/clear/`
- Checkout and orders: `/orders/`
- Payments: `/payments/`
- Admin analytics: `/analytics/dashboard/`

The Next.js app keeps session and cart state in Zustand stores so UI elements like the navbar, cart drawer, checkout page, and admin dashboard remain synchronized.

## 3. Database Schema

Core relational entities:

- `accounts_user`
  - email, profile fields, role, address fields, staff flags
- `products_category`
  - name, slug, description, image, display order
- `products_product`
  - category FK, pricing, SKU, stock, unit, expiry, primary image, merchandising flags
- `products_productimage`
  - product FK, gallery image, alt text, sort order
- `products_review`
  - product FK, user FK, rating, title, comment
- `cart_cart`
  - user one-to-one
- `cart_cartitem`
  - cart FK, product FK, quantity
- `orders_order`
  - user FK, order number, totals, status, payment status, shipping/billing JSON
- `orders_orderitem`
  - order FK, product snapshot, quantity, price snapshot
- `payments_payment`
  - order one-to-one, user FK, method, status, amount, transaction metadata

## 4. Folder Structure

```text
smartmart/
├── backend/
│   ├── accounts/
│   ├── analytics/
│   ├── cart/
│   ├── common/
│   ├── orders/
│   ├── payments/
│   ├── products/
│   ├── smartmart/
│   ├── Dockerfile
│   ├── manage.py
│   ├── pytest.ini
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── public/
│   ├── store/
│   ├── styles/
│   ├── tests/
│   ├── types/
│   ├── Dockerfile
│   ├── package.json
│   └── .env.local.example
├── nginx/
├── deployment/
├── .github/
├── docker-compose.yml
├── PHASE_1_PLANNING.md
└── README.md
```

## 5. Development Roadmap

1. Initialize backend settings, env handling, JWT auth, and custom user model.
2. Build category, product, review, cart, order, and payment domain models.
3. Expose DRF viewsets for auth, catalog, search, filters, cart, checkout, orders, and analytics.
4. Create the Next.js foundation with Tailwind, shadcn-style UI primitives, theme support, and API utilities.
5. Implement customer pages: homepage, listing, product detail, cart, checkout, auth, profile, and orders.
6. Implement the admin dashboard for catalog, users, orders, inventory, and revenue summaries.
7. Add Docker, Nginx, GitHub Actions, AWS deployment assets, and environment examples.
8. Add backend and frontend tests, seed/bootstrap tools, and final developer documentation.
