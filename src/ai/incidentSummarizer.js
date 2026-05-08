export function generateIncidentSummary(incident) {
    const ip = incident.ip;
    const risk = incident.avgRisk || 0;
    const blocked = incident.blocked ? "was blocked" : "was not blocked";
    const eventCount = (incident.chain || []).length;
  
    // Severity classification
    let severity = "low risk activity";
    if (risk > 75) severity = "highly critical attack";
    else if (risk > 40) severity = "suspicious activity";
  
    // Attack type inference
    const types = (incident.chain || []).map(e => e.type);
    let pattern = "unknown behavior";
  
    if (types.includes("SQL Injection")) pattern = "database injection attempt";
    if (types.includes("Brute Force")) pattern = "authentication brute-force attack";
    if (types.includes("XSS")) pattern = "client-side script injection attempt";
    if (types.includes("Port Scan")) pattern = "reconnaissance scanning activity";
  
    return `
  Incident involving IP ${ip} was detected as ${severity}. 
  The system recorded ${eventCount} events showing patterns consistent with ${pattern}. 
  This activity ${blocked} by the SOC automation engine after AI risk evaluation.
  The final assessment indicates a ${risk}/100 threat level requiring monitoring or escalation depending on organizational policy.
    `.trim();
  }