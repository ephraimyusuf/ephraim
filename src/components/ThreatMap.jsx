export default function ThreatMap() {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 h-[500px]">
        
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-cyan-400">
            Global Threat Map
          </h2>
  
          <span className="text-green-400 text-sm">
            LIVE
          </span>
        </div>
  
        <div className="flex items-center justify-center h-[400px] border border-dashed border-zinc-700 rounded-xl">
          <p className="text-gray-500">
            Interactive threat map coming soon...
          </p>
        </div>
      </div>
    );
  }