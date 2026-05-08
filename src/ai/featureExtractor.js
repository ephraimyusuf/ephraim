export function extractFeatures(log) {
    return {
      // categorical → numeric encoding
      type_sql: log.type === "SQL Injection" ? 1 : 0,
      type_bruteforce: log.type === "Brute Force" ? 1 : 0,
      type_xss: log.type === "XSS Attempt" ? 1 : 0,
  
      // behavior features
      hour: new Date(log.time).getHours(),
      ipRisk: ipToScore(log.ip),
  
      // simple derived signals
      isCritical: log.severity === "CRITICAL" ? 1 : 0,
    };
  }
  
  // simple IP heuristic baseline (still useful feature)
  function ipToScore(ip) {
    if (!ip) return 0;
    const last = ip.split(".").pop();
    return Number(last) % 100;
  }