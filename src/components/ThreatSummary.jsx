const stats = [
    {
      title: "Threats Blocked",
      value: "12,847",
      color: "text-cyan-400",
    },
    {
      title: "Active Attacks",
      value: "328",
      color: "text-red-400",
    },
    {
      title: "Protected Nodes",
      value: "89",
      color: "text-green-400",
    },
  ];
  
  export default function ThreatSummary() {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg"
          >
            <p className="text-gray-400">{stat.title}</p>
  
            <h2 className={`text-4xl font-bold mt-3 ${stat.color}`}>
              {stat.value}
            </h2>
          </div>
        ))}
      </div>
    );
  }