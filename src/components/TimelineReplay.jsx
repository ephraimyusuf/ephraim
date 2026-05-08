import { useState, useEffect } from "react";

export default function TimelineReplay({ logs = [] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Reset timeline when new logs arrive
  useEffect(() => {
    setIndex(0);
    setPlaying(false);
  }, [logs.length]);

  // Playback engine
  useEffect(() => {
    if (!playing || logs.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev >= logs.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 700);

    return () => clearInterval(interval);
  }, [playing, logs.length]);

  const currentLog = logs[index];

  return (
    <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl">

      {/* HEADER */}
      <h2 className="text-gray-400 mb-3 font-semibold">
        ⏪ SOC INCIDENT TIMELINE REPLAY
      </h2>

      {/* CONTROLS */}
      <div className="flex items-center gap-3 mb-4">

        <button
          onClick={() => setPlaying(!playing)}
          className="px-3 py-1 bg-cyan-600 rounded text-sm"
        >
          {playing ? "Pause" : "Play"}
        </button>

        <button
          onClick={() => {
            setIndex(0);
            setPlaying(false);
          }}
          className="px-3 py-1 bg-gray-800 rounded text-sm"
        >
          Reset
        </button>

        {/* scrubber */}
        <input
          type="range"
          min="0"
          max={logs.length > 0 ? logs.length - 1 : 0}
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
          className="w-full"
        />
      </div>

      {/* TIMELINE OVERVIEW STRIP (Splunk-style) */}
      <div className="flex gap-1 mb-4 h-8 items-end">
        {logs.slice(0, index + 1).map((l, i) => (
          <div
            key={l.id || i}
            className={`w-1 ${
              l.riskScore > 75
                ? "bg-red-500"
                : l.riskScore > 40
                ? "bg-yellow-400"
                : "bg-green-400"
            }`}
            style={{ height: `${Math.max(10, l.riskScore || 10)}%` }}
          />
        ))}
      </div>

      {/* CURRENT EVENT (FORENSIC VIEW) */}
      {currentLog ? (
        <div className="bg-gray-800 p-3 rounded border-l-4 border-cyan-500 font-mono text-sm">

          <div className="flex justify-between">
            <span className="font-semibold">{currentLog.type}</span>
            <span className="text-gray-400 text-xs">{currentLog.time}</span>
          </div>

          {/* CONTEXT DETAILS */}
          <div className="text-xs text-gray-400 mt-2 space-y-1">

            <div>IP: {currentLog.ip}</div>

            {currentLog.country && (
              <div>Country: {currentLog.country}</div>
            )}

            <div>
              AI Risk:{" "}
              <span className="text-yellow-400">
                {currentLog.riskScore}/100
              </span>
            </div>

            {currentLog.anomalyScore !== undefined && (
              <div>
                Anomaly:{" "}
                <span className="text-orange-400">
                  {currentLog.anomalyScore}/100
                </span>
              </div>
            )}

            {currentLog.finalScore !== undefined && (
              <div>
                Final Score:{" "}
                <span className="text-white font-bold">
                  {currentLog.finalScore}/100
                </span>
              </div>
            )}

            {currentLog.blocked && (
              <div className="text-red-500 font-bold">
                🚫 BLOCKED BY SOC ENGINE
              </div>
            )}

          </div>
        </div>
      ) : (
        <p className="text-gray-500">No logs available</p>
      )}

    </div>
  );
}