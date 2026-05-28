#!/bin/bash

# Start Backend
cd backend
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# Start Frontend
cd ../frontend
npm run dev &
FRONTEND_PID=$!

echo "Services started. Backend PID: $BACKEND_PID, Frontend PID: $FRONTEND_PID"
echo "Waiting for services to initialize..."
sleep 5

# Basic health check
curl -s http://localhost:8000/health

echo -e "\nServices are running in the background."
