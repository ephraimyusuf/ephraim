export function calculateThreatScore(event) {
    let score = 0;
  
    // 1. Severity weight (core intelligence signal)
    switch (event.severity) {
      case "CRITICAL":
        score += 85;
        break;
      case "HIGH":
        score += 65;
        break;
      case "MEDIUM":
        score += 40;
        break;
      default:
        score += 15;
    }
  
    // 2. Attack type intelligence weighting
    const type = event.type.toLowerCase();
  
    if (type.includes("sql")) score += 15;
    if (type.includes("xss")) score += 12;
    if (type.includes("brute")) score += 18;
    if (type.includes("token")) score += 10;
    if (type.includes("injection")) score += 20;
  
    // 3. IP heuristic risk model (basic anomaly scoring)
    const lastOctet = parseInt(event.ip.split(".").pop(), 10);
  
    if (lastOctet % 2 === 0) score += 5;
    if (lastOctet > 200) score += 10;
  
    // 4. Cap score (SOC systems always normalize)
    return Math.min(score, 100);
  }