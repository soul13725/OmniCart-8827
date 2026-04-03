# Phase 9: Testing

## Objective

Establish baseline automated coverage for backend APIs and frontend UI behaviors.

## Scope

- Add pytest configuration
- Add backend auth, catalog, cart, and checkout tests
- Add Jest configuration
- Add React Testing Library coverage for core UI behaviors

## Primary Files

- `backend/pytest.ini`
- `backend/tests/conftest.py`
- `backend/tests/test_auth_and_catalog.py`
- `backend/tests/test_cart_checkout.py`
- `frontend/jest.config.ts`
- `frontend/jest.setup.ts`
- `frontend/tests/footer.test.tsx`
- `frontend/tests/search-bar.test.tsx`

## Validation

- Backend tests cover registration, login, search, cart, and checkout
- Frontend tests cover shared UI rendering and routing behavior
