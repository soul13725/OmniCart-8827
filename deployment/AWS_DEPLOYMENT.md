# SmartMart AWS Deployment Guide

## Architecture

- `EC2` instances run Dockerized frontend, backend, and Nginx
- `RDS PostgreSQL` stores transactional data
- `S3` stores media uploads
- `ALB` routes internet traffic to the Auto Scaling Group
- `CloudWatch` collects instance, Nginx, Django, and Docker logs

## Step-by-Step

1. Create an RDS PostgreSQL instance and note hostname, database, username, and password.
2. Create an S3 bucket for media uploads and an IAM policy granting `s3:PutObject`, `s3:GetObject`, and `s3:DeleteObject`.
3. Launch an EC2 launch template with Docker installed. Use `deployment/aws/ec2-user-data.sh` as the user-data script.
4. Attach an IAM role to EC2 that grants CloudWatch Logs access and S3 bucket access.
5. Store production env values in `/opt/smartmart/backend/.env` and `/opt/smartmart/frontend/.env.local`.
6. Create an Application Load Balancer with target groups for instances on port `80`.
7. Create an Auto Scaling Group from the launch template and attach it to the ALB target group.
8. Configure security groups:
   - ALB: allow `80/443` from the internet
   - EC2: allow `80` from the ALB security group
   - RDS: allow `5432` from the EC2 security group
9. Enable HTTPS on the ALB using an ACM certificate.
10. Install the CloudWatch agent on EC2 and ship `/var/log/nginx/*` and Docker logs.

## Production Environment Notes

- Set `DEBUG=False`
- Set `ALLOWED_HOSTS` to your domain and ALB DNS name
- Set `USE_S3=True` and populate AWS credentials and bucket settings
- Use RDS-backed `DATABASE_URL`
- Configure SMTP for password reset mail

## CloudWatch Recommendations

- Create dashboards for `CPUUtilization`, `TargetResponseTime`, `HTTPCode_Target_5XX_Count`, and RDS `FreeStorageSpace`
- Add alarms for instance CPU > 75%, ALB 5xx spikes, and RDS free storage thresholds

## CI/CD Flow

The GitHub Actions workflow builds and tests both applications, then can deploy over SSH or through your preferred container registry. For production, replace the example SSH host/user/secrets with real values and wire the EC2 instance to pull the latest images or repository state.
