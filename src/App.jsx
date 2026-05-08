import { useEffect, useState } from "react";

import { calculateThreatScore } from "./ai/threatScoring";
import { blockIP } from "./ai/blockEngine";
import { detectAnomaly } from "./ai/anomalyEngine";
import { getGeoFromIP } from "./ai/geoip";
import { reconstructAttacks } from "./ai/attackReconstruction";

import AttackMap from "./components/AttackMap";
import ThreatLogItem from "./components/ThreatLogItem";
import TimelineReplay from "./components/TimelineReplay";
import AttackReconstruction from "./components/AttackReconstruction";

export default function App() {
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [mapData, setMapData] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // 🧠 INCIDENT ENGINE (Splunk-style grouping)
  const incidents = reconstructAttacks(logs);

  useEffect(() => {
    const socket = new WebSocket("ws://localhost:3001");

    socket.onopen = () => {
      console.log("🟢 SOC WebSocket connected");
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);

      // 🌍 GEO ENRICHMENT
      const geo = getGeoFromIP(data.ip);

      // 🧠 AI SCORING LAYER
      const riskScore = calculateThreatScore(data);
      const anomalyScore = detectAnomaly(data);

      const finalScore = Math.round((riskScore + anomalyScore) / 2);

      const scoredEvent = {
        ...data,
        id: Date.now() + Math.random(),
        riskScore,
        anomalyScore,
        finalScore,
        country: geo?.country || "Unknown",
        lat: geo?.lat || 0,
        lng: geo?.lng || 0,
      };

      // 🚨 ALERT ENGINE
      if (finalScore >= 80) {
        setAlerts((prev) => [scoredEvent, ...prev].slice(0, 5));
      }

      // 🚫 AI AUTO BLOCK
      if (finalScore > 75) {
        blockIP(scoredEvent.ip);
        scoredEvent.blocked = true;
      }

      // 📊 LOG STREAM
      setLogs((prev) => [scoredEvent, ...prev].slice(0, 20));

      // 🌍 MAP STREAM
      if (scoredEvent.lat && scoredEvent.lng) {
        setMapData((prev) => [scoredEvent, ...prev].slice(0, 30));
      }
    };

    return () => socket.close();
  }, []);

  // 🔍 FILTER LOGS
  const filteredLogs =
    filter === "ALL"
      ? logs
      : logs.filter((log) => log.severity === filter);

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* HEADER */}
      <header className="flex justify-between items-center px-6 py-4 bg-gray-900 border-b border-gray-800">
        <h1 className="text-red-500 font-bold text-xl">
          🛡 AI SOC COMMAND CENTER
        </h1>

        <div className="text-green-400 animate-pulse text-sm">
          ● AI + ANOMALY + GEO + INCIDENT ENGINE
        </div>
      </header>

      {/* FILTER */}
      <div className="flex gap-2 p-4 bg-gray-900 border-b border-gray-800 text-sm">
        {["ALL", "CRITICAL", "HIGH", "MEDIUM", "LOW"].map((level) => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-3 py-1 rounded ${
              filter === level
                ? "bg-red-600 text-white"
                : "bg-gray-800 text-gray-300"
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      <div className="p-6 space-y-6">

        {/* METRICS */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-gray-900 p-4 rounded border border-gray-800">
            Requests/sec: 1,392
          </div>
          <div className="bg-gray-900 p-4 rounded border border-gray-800 text-red-400">
            Blocked: 4,221
          </div>
          <div className="bg-gray-900 p-4 rounded border border-gray-800 text-green-400">
            Active Rules: AI-driven
          </div>
        </div>

        {/* 🚨 ALERTS */}
        {alerts.length > 0 && (
          <div className="bg-red-900 border border-red-600 p-4 rounded">
            <h2 className="text-red-300 font-bold mb-2">
              🚨 AI SECURITY ALERTS
            </h2>

            {alerts.map((a) => (
              <div key={a.id} className="text-sm text-white">
                ⚠ {a.type} from {a.ip} — Final Risk {a.finalScore}/100
              </div>
            ))}
          </div>
        )}

        {/* 🌍 HEATMAP */}
        <div className="bg-gray-900 p-4 rounded border border-gray-800">
          <h2 className="text-gray-400 mb-2">
            🔥 GLOBAL ATTACK HEATMAP
          </h2>

          <AttackMap attacks={mapData} />
        </div>

        {/* 🧠 INCIDENT RECONSTRUCTION (FIXED DATA FLOW) */}
        <div className="mt-6">
          <AttackReconstruction incidents={incidents} />
        </div>

        {/* ⏪ TIMELINE REPLAY (FIXED) */}
        <div className="mt-6">
          <TimelineReplay logs={logs} />
        </div>

        {/* LIVE FEED */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h2 className="text-gray-400 mb-4">
            ⚡ LIVE AI THREAT STREAM
          </h2>

          <div className="space-y-2 font-mono text-sm">

            {filteredLogs.length === 0 ? (
              <p className="text-gray-500">Waiting for live attacks...</p>
            ) : (
              filteredLogs.map((log) => (
                <ThreatLogItem key={log.id} log={log} />
              ))
            )}

          </div>
        </div>

      </div>
    </div>
  );
}