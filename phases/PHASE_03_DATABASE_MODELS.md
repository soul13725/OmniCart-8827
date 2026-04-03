# Phase 3: Database Models

## Objective

Define the SmartMart commerce schema for categories, products, inventory, cart, orders, payments, and reviews.

## Scope

- Create category and product catalog models
- Create product gallery and review models
- Create cart and cart item models
- Create order and order item models
- Create payment model
- Add initial migrations
- Register models in Django admin
- Add serializers for core entities
- Add URL wiring for model-backed APIs

## Primary Files

- `backend/products/models.py`
- `backend/cart/models.py`
- `backend/orders/models.py`
- `backend/payments/models.py`
- `backend/*/migrations/0001_initial.py`
- `backend/products/admin.py`
- `backend/cart/admin.py`
- `backend/orders/admin.py`
- `backend/payments/admin.py`

## Validation

- Model relationships align with commerce flows
- Admin panels expose catalog, order, and payment records
- Initial migrations represent the current schema
