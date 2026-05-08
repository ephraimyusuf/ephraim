import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
  } from "recharts";
  import { useMemo } from "react";
  
  export default function AttackAnalytics({ logs }) {
    // 📊 group by time (simple SOC aggregation)
    const timeSeries = useMemo(() => {
      const map = {};
  
      logs.forEach((log) => {
        const t = log.time || "unknown";
        map[t] = (map[t] || 0) + 1;
      });
  
      return Object.keys(map).map((t) => ({
        time: t,
        attacks: map[t],
      }));
    }, [logs]);
  
    // 🔥 severity breakdown
    const severityData = useMemo(() => {
      const counts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
  
      logs.forEach((l) => {
        if (counts[l.severity] !== undefined) {
          counts[l.severity]++;
        }
      });
  
      return Object.keys(counts).map((k) => ({
        name: k,
        value: counts[k],
      }));
    }, [logs]);
  
    const COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e"];
  
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-8">
  
        <h2 className="text-gray-400">
          📊 ATTACK ANALYTICS (SPLUNK STYLE)
        </h2>
  
        {/* LINE CHART */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timeSeries}>
              <XAxis dataKey="time" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="attacks"
                stroke="#00e5ff"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
  
        {/* PIE CHART */}
        <div className="h-64 flex justify-center">
          <ResponsiveContainer width="80%" height="100%">
            <PieChart>
              <Pie
                data={severityData}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
              >
                {severityData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
  
      </div>
    );
  }