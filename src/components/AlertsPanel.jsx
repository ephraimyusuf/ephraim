const alerts = [
    {
      ip: "192.168.1.45",
      type: "DDoS Attack",
      severity: "High",
    },
    {
      ip: "10.0.0.23",
      type: "SQL Injection",
      severity: "Critical",
    },
    {
      ip: "172.16.0.11",
      type: "Brute Force",
      severity: "Medium",
    },
  ];
  
  export default function AlertsPanel() {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 h-[500px] overflow-auto">
        
        <h2 className="text-2xl font-bold text-red-400 mb-6">
          Security Alerts
        </h2>
  
        <div className="space-y-4">
          {alerts.map((alert, index) => (
            <div
              key={index}
              className="border border-zinc-700 rounded-xl p-4 bg-black"
            >
              <p className="text-white font-semibold">
                {alert.type}
              </p>
  
              <p className="text-gray-400 text-sm mt-1">
                Source IP: {alert.ip}
              </p>
  
              <span className="inline-block mt-3 px-3 py-1 rounded-lg bg-red-500/20 text-red-400 text-sm">
                {alert.severity}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }