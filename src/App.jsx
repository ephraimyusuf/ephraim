import { useEffect, useState } from "react";
import { calculateThreatScore } from "./ai/threatScoring";
export default function App() {
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:3001");

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
    
      const scoredEvent = {
        ...data,
        riskScore: calculateThreatScore(data), // 🧠 AI LAYER
      };
    
      setLogs((prev) => [scoredEvent, ...prev].slice(0, 20));
    };

    return () => socket.close();
  }, []);

  const filteredLogs =
    filter === "ALL"
      ? logs
      : logs.filter((log) => log.severity === filter);

  const getColor = (severity = "LOW") => {
    switch (severity) {
      case "CRITICAL":
        return "border-red-500 text-red-400";
      case "HIGH":
        return "border-orange-500 text-orange-400";
      case "MEDIUM":
        return "border-yellow-500 text-yellow-300";
      default:
        return "border-green-500 text-green-400";
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* HEADER */}
      <header className="flex justify-between items-center px-6 py-4 bg-gray-900 border-b border-gray-800">
        <h1 className="text-red-500 font-bold text-xl">
          🛡 REAL-TIME SOC DASHBOARD
        </h1>

        <div className="text-green-400 animate-pulse text-sm">
          ● LIVE WEBSOCKET STREAM
        </div>
      </header>

      {/* FILTER */}
      <div className="flex gap-2 p-4 bg-gray-900 border-b border-gray-800 text-sm">
        {["ALL", "CRITICAL", "HIGH", "MEDIUM", "LOW"].map((level) => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-3 py-1 rounded ${
              filter === level ? "bg-red-600" : "bg-gray-800"
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      {/* MAIN */}
      <div className="p-6 space-y-6">

        {/* METRICS */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-900 p-4 rounded border border-gray-800">
            Live Requests/sec: 1,392
          </div>
          <div className="bg-gray-900 p-4 rounded border border-gray-800 text-red-400">
            Blocked: 4,221
          </div>
          <div className="bg-gray-900 p-4 rounded border border-gray-800 text-green-400">
            Active Rules: 22
          </div>
        </div>

        {/* LIVE FEED */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="text-gray-400 mb-4">
            ⚡ LIVE THREAT STREAM (WEBSOCKET)
          </h2>

          <div className="space-y-2 font-mono text-sm">

            {filteredLogs.length === 0 ? (
              <p className="text-gray-500">Waiting for live attacks...</p>
            ) : (
              filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className={`p-3 bg-gray-800 rounded border-l-4 ${getColor(
                    log.severity
                  )}`}
                >
                  <div className="flex justify-between">
                    <span>{log.type}</span>
                    <span className="text-gray-400">{log.time}</span>

                  </div>
                  <div className="text-xs text-gray-400 mt-1">
  IP: {log.ip} | Severity: {log.severity} | AI Risk:{" "}
  <span
    className={
      log.riskScore > 75
        ? "text-red-400 font-bold"
        : log.riskScore > 40
        ? "text-yellow-400"
        : "text-green-400"
    }
  >
    {log.riskScore}/100
  </span>
</div>
                  <div className="text-xs text-gray-400">
                    IP: {log.ip} | Severity: {log.severity}
                  </div>
                </div>
              ))
            )}

          </div>
        </div>

      </div>
    </div>
  );
}