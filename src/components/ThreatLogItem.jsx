export default function ThreatLogItem({ log }) {
    return (
      <div className="p-3 bg-gray-800 rounded border-l-4 border-gray-600">
  
        <div className="flex justify-between">
          <span>{log.type}</span>
          <span className="text-gray-400 text-xs">{log.time}</span>
        </div>
  
        <div className="text-xs text-gray-400 mt-1 flex gap-3 flex-wrap">
  
          <span>IP: {log.ip}</span>
  
          <span>
            AI Risk:{" "}
            <span className="text-yellow-400">
              {log.riskScore}/100
            </span>
          </span>
  
          <span>
            Anomaly:{" "}
            <span
              className={
                log.anomalyScore > 70
                  ? "text-red-400"
                  : log.anomalyScore > 40
                  ? "text-yellow-400"
                  : "text-green-400"
              }
            >
              {log.anomalyScore}/100
            </span>
          </span>
  
          <span>
            Final:{" "}
            <span className="text-white font-bold">
              {log.finalScore}/100
            </span>
          </span>
  
          {log.blocked && (
            <span className="text-red-500 font-bold">
              🚫 BLOCKED
            </span>
          )}
  
        </div>
      </div>
    );
  }