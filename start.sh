#!/bin/bash
cd backend
source venv/bin/activate
# Start local redis instance since docker is having overlayfs issues
redis-server --daemonize yes
uvicorn main:app --host 0.0.0.0 --port 8000 > ../backend.log 2>&1 &
celery -A celery_worker.celery_app worker --loglevel=info > ../celery.log 2>&1 &
cd ../frontend
npm run dev > ../frontend.log 2>&1 &
echo "Services started. Check backend.log, celery.log, frontend.log"
