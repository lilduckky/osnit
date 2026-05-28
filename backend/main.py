from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from celery_worker import run_osint_agent_task

app = FastAPI(title="OSINT AI Platform Prototype")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QueryRequest(BaseModel):
    target: str
    agent_type: str

@app.get("/")
def read_root():
    return {"message": "Welcome to the OSINT AI Platform Prototype API"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/api/query")
def run_query(query: QueryRequest):
    # Enqueue task in Celery
    task = run_osint_agent_task.delay(query.target, query.agent_type)
    return {"status": "accepted", "task_id": task.id, "target": query.target, "agent": query.agent_type, "message": "Query received and task started"}

@app.get("/api/task/{task_id}")
def get_task_status(task_id: str):
    task = run_osint_agent_task.AsyncResult(task_id)
    return {"task_id": task_id, "status": task.status, "result": task.result}
