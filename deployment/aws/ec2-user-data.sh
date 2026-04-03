#!/bin/bash
set -euxo pipefail

APP_DIR="/opt/smartmart"
REPO_URL="https://github.com/your-org/smartmart.git"
BRANCH="main"

export DEBIAN_FRONTEND=noninteractive

apt-get update
apt-get install -y ca-certificates curl docker.io docker-compose-plugin git jq
systemctl enable docker
systemctl start docker
usermod -aG docker ubuntu

mkdir -p "${APP_DIR}"
mkdir -p "${APP_DIR}/deployment/logs/nginx"

if [ ! -d "${APP_DIR}/.git" ]; then
  git clone --branch "${BRANCH}" "${REPO_URL}" "${APP_DIR}"
else
  cd "${APP_DIR}"
  git pull --ff-only origin "${BRANCH}"
fi

cd "${APP_DIR}"

if [ ! -f deployment/aws/backend.env ]; then
  cp deployment/aws/backend.env.example deployment/aws/backend.env
fi

if [ ! -f deployment/aws/frontend.env ]; then
  cp deployment/aws/frontend.env.example deployment/aws/frontend.env
fi

docker compose -f deployment/docker-compose.production.yml up -d --build --remove-orphans

curl -fsSL -o /tmp/amazon-cloudwatch-agent.deb \
  https://amazoncloudwatch-agent.s3.amazonaws.com/ubuntu/amd64/latest/amazon-cloudwatch-agent.deb
dpkg -i /tmp/amazon-cloudwatch-agent.deb

cp deployment/aws/cloudwatch-agent-config.json \
  /opt/aws/amazon-cloudwatch-agent/etc/amazon-cloudwatch-agent.json

/opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl \
  -a fetch-config \
  -m ec2 \
  -c file:/opt/aws/amazon-cloudwatch-agent/etc/amazon-cloudwatch-agent.json \
  -s
