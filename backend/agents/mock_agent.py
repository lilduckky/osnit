from langgraph.graph import StateGraph, START, END
from typing import Dict, Any

def mock_search_step(state: Dict[str, Any]):
    target = state.get("target")
    print(f"[Agent] Searching for {target}...")
    return {"status": "searching", "target": target}

def mock_analyze_step(state: Dict[str, Any]):
    target = state.get("target")
    print(f"[Agent] Analyzing data for {target}...")
    return {"status": "analyzing", "result": f"Found mock intel for {target}"}

def build_mock_graph():
    workflow = StateGraph(Dict[str, Any])
    workflow.add_node("search", mock_search_step)
    workflow.add_node("analyze", mock_analyze_step)

    workflow.add_edge(START, "search")
    workflow.add_edge("search", "analyze")
    workflow.add_edge("analyze", END)

    return workflow.compile()

def run_agent(target: str):
    app = build_mock_graph()
    result = app.invoke({"target": target})
    return result
