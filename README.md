# SmartMart

SmartMart is a production-ready Walmart-style supermarket platform rebuilt from the original beauty-shop project into a full general e-commerce system. The stack combines a `Next.js 15` frontend, a `Django REST Framework` backend, `PostgreSQL`, `JWT` authentication, and AWS-ready deployment assets with `Docker`, `Nginx`, `Gunicorn`, and GitHub Actions.

## Tech Stack

- Frontend: Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn-style component setup, Framer Motion, Zustand
- Backend: Django 5, Django REST Framework, SimpleJWT
- Database: PostgreSQL
- Storage: Local media in development, AWS S3 in production
- Infrastructure: Docker, Docker Compose, Nginx, Gunicorn, GitHub Actions
- Testing: Pytest, Jest, React Testing Library

## Core Features

- SmartMart categories:
  - Cold Drinks
  - Chips & Snacks
  - Groceries
  - Fruits
  - Vegetables
  - Dairy Products
  - Medicines
  - Beauty Products
  - Household Products
  - Bakery
- Customer flows:
  - Register, login, refresh token, forgot password, profile update
  - Product browsing, search, filters, product detail, reviews
  - Shopping cart, checkout, orders, payment records
- Admin flows:
  - Dashboard summary and category distribution chart
  - Product creation and deletion
  - Category creation and deletion
  - User role promotion and demotion
  - Order delivery status updates

## Project Structure

```text
smartmart/
├── backend/
├── frontend/
├── nginx/
├── deployment/
├── .github/
├── docker-compose.yml
├── PHASE_1_PLANNING.md
└── README.md
```

## Local Development

### 1. Backend

```bash
cd backend
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py bootstrap_smartmart
python manage.py loaddata products/fixtures/sample_seed_data.json
python manage.py runserver
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

### 3. Docker

```bash
docker compose up --build
```

The local Docker stack is available at `http://localhost`.

## Demo Admin Account

- Email: `admin@smartmart.local`
- Password: `Admin@12345`

Created automatically by:

```bash
python manage.py bootstrap_smartmart
```

## Sample Seed Data

SmartMart starter products and categories are available at:

- `backend/products/fixtures/sample_seed_data.json`

## Environment Files

- Local backend: `backend/.env.example`
- Local frontend: `frontend/.env.local.example`
- AWS backend: `deployment/aws/backend.env.example`
- AWS frontend: `deployment/aws/frontend.env.example`

## Testing

### Backend

```bash
cd backend
pytest
```

### Frontend

```bash
cd frontend
npm test
```

## AWS Deployment

See:

- `deployment/docker-compose.production.yml`
- `deployment/AWS_DEPLOYMENT.md`
- `deployment/aws/cloudwatch-agent-config.json`
- `deployment/systemd/gunicorn.service`
- `deployment/aws/ec2-user-data.sh`
- `.github/workflows/ci-cd.yml`

## Phase Planning

See:

- `PHASE_1_PLANNING.md`
- `phases/README.md`
- `phases/PHASE_02_BACKEND_INITIALIZATION.md`
- `phases/PHASE_03_DATABASE_MODELS.md`
- `phases/PHASE_04_BACKEND_APIS.md`
- `phases/PHASE_05_FRONTEND_INITIALIZATION.md`
- `phases/PHASE_06_FRONTEND_PAGES_AND_COMPONENTS.md`
- `phases/PHASE_07_BACKEND_FRONTEND_INTEGRATION.md`
- `phases/PHASE_08_AWS_DEPLOYMENT.md`
- `phases/PHASE_09_TESTING.md`
- `phases/PHASE_10_FINALIZATION.md`

## Frontend Setup Notes

See:

- `frontend/README.md`
- `frontend/lib/INTEGRATION.md`

## Production Checklist

- Set `DEBUG=False`
- Move PostgreSQL to RDS
- Enable `USE_S3=True`
- Configure SMTP email backend
- Put Nginx behind an ALB
- Attach CloudWatch logging and alarms
- Configure your GitHub secrets for CI/CD deployment

## Final Run Commands

The full local, Docker, and AWS command sequences are documented in:

- `RUNBOOK.md`

## Production Quick Start

```bash
cp deployment/aws/backend.env.example deployment/aws/backend.env
cp deployment/aws/frontend.env.example deployment/aws/frontend.env
docker compose -f deployment/docker-compose.production.yml up -d --build
```
