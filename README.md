# Enterprise-Grade AI OSINT Platform

This is the prototype version for a fully open-source, self-hosted OSINT platform.

## Architecture

- **Frontend:** Next.js (App Router), Tailwind CSS, Lucide Icons
- **Backend:** FastAPI, Python
- **Database & Cache (Prototype):** PostgreSQL, Redis
- **Background Tasks:** Celery
- **AI Agents:** LangGraph (Prototype Mock)

## Getting Started

### Prerequisites

- Node.js
- Python 3.12+
- Docker & Docker Compose

### Running the Services

1. Run infrastructure services:
```bash
docker-compose up -d
```

2. Start the backend and frontend:
```bash
./start.sh
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api
- API Docs: http://localhost:8000/docs
