# SmartMart Runbook

This runbook collects the exact commands needed to run SmartMart locally, with Docker, and on AWS-backed infrastructure.

## 1. Local Backend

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

## 2. Local Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Frontend local URL:

```text
http://localhost:3000
```

Backend local URL:

```text
http://localhost:8000
```

## 3. Local Full Stack with Docker

From the repository root:

```bash
docker compose up --build
```

Public local Docker URL:

```text
http://localhost
```

Useful Docker commands:

```bash
docker compose down
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f nginx
```

## 4. Local Test Commands

Backend tests:

```bash
cd backend
pytest
```

Frontend tests:

```bash
cd frontend
npm test
```

## 5. AWS Production Compose Commands

Prepare production env files:

```bash
cp deployment/aws/backend.env.example deployment/aws/backend.env
cp deployment/aws/frontend.env.example deployment/aws/frontend.env
```

Start production containers on EC2:

```bash
docker compose -f deployment/docker-compose.production.yml up -d --build
```

Update an existing EC2 deployment:

```bash
git pull --ff-only origin main
docker compose -f deployment/docker-compose.production.yml up -d --build --remove-orphans
```

Stop production containers:

```bash
docker compose -f deployment/docker-compose.production.yml down
```

## 6. EC2 Bootstrap via User Data

Attach the user data script from:

```text
deployment/aws/ec2-user-data.sh
```

The script installs Docker, clones the repo, prepares env files if missing, starts the production compose stack, and installs the CloudWatch agent.

## 7. Demo Admin

Bootstrap command:

```bash
python manage.py bootstrap_smartmart
```

Demo admin credentials:

```text
Email: admin@smartmart.local
Password: Admin@12345
```

## 8. Seed Data

Load sample categories and products:

```bash
python manage.py loaddata products/fixtures/sample_seed_data.json
```

## 9. AWS Follow-Up

After the app is running on EC2, complete the remaining AWS setup:

```text
1. Point backend DATABASE_URL to RDS PostgreSQL
2. Enable USE_S3=True and configure the S3 bucket variables
3. Put the EC2 instances behind an Application Load Balancer
4. Attach the instances to an Auto Scaling Group
5. Enable HTTPS on the ALB with ACM
6. Verify CloudWatch log groups and alarms
7. Configure GitHub Actions secrets for deployment
```
