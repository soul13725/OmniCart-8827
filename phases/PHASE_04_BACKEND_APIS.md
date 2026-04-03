# Phase 4: Backend APIs

## Objective

Expose the SmartMart backend through router-based DRF APIs for authentication, catalog management, search, filtering, cart, checkout, orders, payments, and reviews.

## Scope

- Refactor authentication endpoints to router-driven viewsets
- Provide category CRUD
- Provide product CRUD
- Provide search and filtering endpoints
- Provide review APIs
- Provide cart APIs
- Provide checkout and order APIs
- Provide payment read/update APIs
- Add admin user management endpoint

## Primary Files

- `backend/accounts/views.py`
- `backend/accounts/urls.py`
- `backend/products/views.py`
- `backend/products/filters.py`
- `backend/products/urls.py`
- `backend/cart/views.py`
- `backend/cart/urls.py`
- `backend/orders/views.py`
- `backend/orders/urls.py`
- `backend/payments/views.py`
- `backend/payments/urls.py`

## Validation

- Endpoints are routed through DRF routers
- JWT login, refresh, and profile endpoints function consistently
- Search, featured, trending, and recommendation endpoints are available
- Review verification is derived from real orders
