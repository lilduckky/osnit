from celery import Celery
import os
import time
import sys

# Ensure backend directory is in path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from agents.mock_agent import run_agent

redis_url = os.environ.get("REDIS_URL", "redis://localhost:6379/0")

celery_app = Celery("osint_worker", broker=redis_url, backend=redis_url)

@celery_app.task(name="run_osint_agent")
def run_osint_agent_task(target: str, agent_type: str):
    print(f"Starting OSINT task for {target} using {agent_type}")

    if agent_type == "mock":
        result = run_agent(target)
        final_result = result.get("result", "No result found")
    else:
        time.sleep(2) # Mock processing time for other types
        final_result = f"MOCK RESULT: Found data for {target} via {agent_type}"

    print(f"Finished OSINT task for {target}")
    return final_result
