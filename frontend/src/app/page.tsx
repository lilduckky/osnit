'use client';

import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function Home() {
  const [target, setTarget] = useState('');
  const [agentType, setAgentType] = useState('mock');
  const [loading, setLoading] = useState(false);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [status, setStatus] = useState<string>('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!target) return;

    setLoading(true);
    setResult(null);
    setStatus('Initializing task...');

    try {
      // Create query task
      const res = await axios.post('http://localhost:8000/api/query', {
        target,
        agent_type: agentType
      });

      const newTaskId = res.data.task_id;
      setTaskId(newTaskId);
      setStatus('Task enqueued, waiting for results...');

      // Poll for results
      const pollInterval = setInterval(async () => {
        try {
          const statusRes = await axios.get(`http://localhost:8000/api/task/${newTaskId}`);
          if (statusRes.data.status === 'SUCCESS') {
            clearInterval(pollInterval);
            setResult(statusRes.data.result);
            setStatus('Complete');
            setLoading(false);
          } else if (statusRes.data.status === 'FAILURE') {
            clearInterval(pollInterval);
            setStatus('Task Failed');
            setLoading(false);
          } else {
             setStatus(`Processing... (${statusRes.data.status})`);
          }
        } catch (error) {
          clearInterval(pollInterval);
          setStatus('Error polling task status');
          setLoading(false);
        }
      }, 2000);

    } catch (error) {
      console.error(error);
      setStatus('Error starting task');
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
            OSINT Intelligence Platform
          </h1>
          <p className="text-gray-400">Prototype Agent Execution Dashboard</p>
        </header>

        <form onSubmit={handleSearch} className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700 space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder="Enter target (username, ip, domain...)"
                className="w-full bg-gray-900 border border-gray-700 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              />
            </div>
            <select
              value={agentType}
              onChange={(e) => setAgentType(e.target.value)}
              className="bg-gray-900 border border-gray-700 rounded-lg px-4 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              <option value="mock">LangGraph Mock Agent</option>
              <option value="identity">Identity Agent</option>
              <option value="threat">Threat Agent</option>
            </select>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-lg font-medium transition-colors flex items-center justify-center min-w-[120px] disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Analyze'}
            </button>
          </div>
        </form>

        {(status || result) && (
          <div className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Results
              {loading && <Loader2 className="w-4 h-4 animate-spin text-blue-400" />}
            </h2>
            <div className="space-y-2">
              <p className="text-sm text-gray-400">Status: <span className="text-blue-400">{status}</span></p>
              {taskId && <p className="text-sm text-gray-500 font-mono">Task ID: {taskId}</p>}
            </div>

            {result && (
              <div className="mt-6">
                <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm border border-gray-700 overflow-x-auto text-emerald-400">
                  <pre>{JSON.stringify(result, null, 2)}</pre>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
