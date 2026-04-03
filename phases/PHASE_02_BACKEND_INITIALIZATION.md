# Phase 2: Backend Initialization

## Objective

Establish the backend foundation for SmartMart with production-ready Django settings, PostgreSQL support, JWT authentication, environment-driven configuration, and a reusable base model layer.

## Scope

- Initialize Django project structure
- Configure `requirements.txt`
- Configure `settings.py`
- Add PostgreSQL and `DATABASE_URL` support
- Enable DRF, JWT, filtering, CORS, OpenAPI docs, media/static handling
- Add `TimeStampedModel`
- Add custom `User` model
- Add environment example file

## Primary Files

- `backend/manage.py`
- `backend/requirements.txt`
- `backend/.env.example`
- `backend/smartmart/settings.py`
- `backend/smartmart/urls.py`
- `backend/common/models.py`
- `backend/common/pagination.py`
- `backend/accounts/models.py`

## Validation

- Django imports compile successfully
- Custom user is configured through `AUTH_USER_MODEL`
- DRF and JWT are enabled
- PostgreSQL connection works through env variables
