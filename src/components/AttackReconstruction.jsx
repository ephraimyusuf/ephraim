import { exportIncidentReport } from "../ai/pdfExporter";
import { generateIncidentSummary } from "../ai/incidentSummarizer";

export default function AttackReconstruction({ incidents = [] }) {

  const handleExport = () => {
    console.log("Export clicked", incidents);
    exportIncidentReport(incidents);
  };

  return (
    <div className="bg-gray-900 p-4 rounded-xl">

      {/* HEADER */}
      <div className="flex justify-between mb-4">
        <h2 className="text-gray-400">
          🧬 ATTACK RECONSTRUCTION MODE
        </h2>

        <button
          onClick={handleExport}
          className="px-3 py-1 bg-cyan-600 rounded text-sm"
        >
          Export PDF
        </button>
      </div>

      {/* EMPTY STATE */}
      {incidents.length === 0 ? (
        <p className="text-gray-500">No incidents detected</p>
      ) : (
        incidents.map((incident) => (
          <div
            key={incident.ip}
            className="mb-4 bg-gray-800 p-3 rounded border border-gray-700"
          >

            {/* HEADER */}
            <div className="flex justify-between mb-2">
              <span className="font-bold text-white">
                INCIDENT — {incident.ip}
              </span>

              <span
                className={
                  incident.avgRisk > 75
                    ? "text-red-400"
                    : incident.avgRisk > 40
                    ? "text-yellow-400"
                    : "text-green-400"
                }
              >
                Avg Risk {incident.avgRisk}/100
              </span>
            </div>

            {/* EVENT CHAIN */}
            <div className="space-y-1 text-sm font-mono text-gray-300">
              {(incident.chain || []).map((e, i) => (
                <div key={i} className="flex justify-between">
                  <span>{i + 1}. {e.type}</span>
                  <span className="text-gray-500">{e.time}</span>
                </div>
              ))}
            </div>

            {/* 🧠 AI SUMMARY (FIXED LOCATION) */}
            <div className="mt-3 p-3 bg-gray-900 border border-gray-700 rounded text-xs text-gray-300">

              <span className="text-cyan-400 font-semibold">
                AI Summary:
              </span>

              <p className="mt-1 leading-relaxed">
                {generateIncidentSummary(incident)}
              </p>

            </div>

            {/* STATUS */}
            {incident.blocked && (
              <div className="mt-2 text-red-500 font-bold">
                🚫 ATTACK BLOCKED
              </div>
            )}

          </div>
        ))
      )}

    </div>
  );
}