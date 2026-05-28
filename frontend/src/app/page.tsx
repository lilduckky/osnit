"use client";

import { useState } from "react";
import { Search, Loader2 } from "lucide-react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("http://localhost:8000/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await response.json();
      setResult(data.result);
    } catch (error) {
      console.error("Search failed:", error);
      setResult({ error: "Failed to connect to backend." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-emerald-400">OSINT AI Platform</h1>
          <p className="text-neutral-400">Prototype Interface</p>
        </header>

        <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-neutral-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter target username..."
              className="w-full pl-12 pr-4 py-4 bg-neutral-900 border border-neutral-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-lg"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-3 px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-lg font-medium hover:bg-emerald-500/20 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Analyze"}
            </button>
          </div>
        </form>

        {result && (
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 space-y-4 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-xl font-semibold border-b border-neutral-800 pb-2">Intelligence Report</h2>
            {result.error ? (
              <p className="text-red-400">{result.error}</p>
            ) : (
              <div className="space-y-4">
                <p><span className="text-neutral-400">Target:</span> {result.target}</p>
                <p><span className="text-neutral-400">Summary:</span> {result.summary}</p>
                <div>
                  <h3 className="font-medium text-neutral-400 mb-2">Findings:</h3>
                  <ul className="space-y-2">
                    {result.findings.map((f: any, i: number) => (
                      <li key={i} className="bg-neutral-950 p-3 rounded-lg border border-neutral-800 flex justify-between items-center">
                        <div>
                          <span className="text-emerald-400 font-medium">{f.source}</span>
                          {f.url && <a href={f.url} target="_blank" rel="noreferrer" className="ml-2 text-blue-400 hover:underline">{f.url}</a>}
                          {f.mention && <span className="ml-2 text-sm text-neutral-300">{f.mention}</span>}
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          f.confidence === 'high' ? 'bg-emerald-500/20 text-emerald-400' :
                          f.confidence === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {f.confidence} confidence
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
