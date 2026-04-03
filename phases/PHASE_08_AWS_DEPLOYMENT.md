# Phase 8: AWS Deployment

## Objective

Prepare SmartMart for containerized AWS deployment with Docker, Nginx, EC2, RDS, S3, ALB, Auto Scaling, CloudWatch, and GitHub Actions.

## Scope

- Add backend and frontend Dockerfiles
- Add Docker Compose
- Add Nginx reverse proxy config
- Add Gunicorn service file
- Add EC2 bootstrap script
- Add AWS deployment guide
- Add CI/CD workflow

## Primary Files

- `backend/Dockerfile`
- `frontend/Dockerfile`
- `docker-compose.yml`
- `nginx/nginx.conf`
- `deployment/systemd/gunicorn.service`
- `deployment/aws/ec2-user-data.sh`
- `deployment/AWS_DEPLOYMENT.md`
- `.github/workflows/ci-cd.yml`

## Validation

- Containers define reproducible runtime environments
- Nginx proxies frontend and API traffic correctly
- AWS deployment steps are documented end-to-end
