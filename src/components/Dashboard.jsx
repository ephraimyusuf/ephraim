import ThreatSummary from "./ThreatSummary";
import ThreatMap from "./ThreatMap";
import AlertsPanel from "./AlertsPanel";

export default function Dashboard() {
  return (
    <div className="p-6">
      
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-cyan-400">
            Threat Detection Center
          </h1>

          <p className="text-gray-400 mt-2">
            Real-time cybersecurity monitoring dashboard
          </p>
        </div>

        <div className="bg-red-500/20 border border-red-500 px-4 py-2 rounded-xl">
          <span className="text-red-400 font-semibold">
            SYSTEM ACTIVE
          </span>
        </div>
      </div>

      {/* SUMMARY */}
      <ThreatSummary />

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        
        {/* MAP */}
        <div className="lg:col-span-2">
          <ThreatMap />
        </div>

        {/* ALERTS */}
        <div>
          <AlertsPanel />
        </div>

      </div>
    </div>
  );
}