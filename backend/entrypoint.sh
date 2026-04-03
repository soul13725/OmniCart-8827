#!/bin/sh
set -e

python manage.py migrate
python manage.py collectstatic --noinput
python manage.py bootstrap_smartmart

exec gunicorn smartmart.wsgi:application \
  --bind 0.0.0.0:8000 \
  --workers "${GUNICORN_WORKERS:-3}" \
  --timeout "${GUNICORN_TIMEOUT:-120}"
