export function reconstructAttacks(logs) {
    const incidents = {};
  
    logs.forEach((log) => {
      const key = log.ip; // group by attacker IP
  
      if (!incidents[key]) {
        incidents[key] = {
          ip: key,
          country: log.country,
          events: [],
          risk: 0,
          blocked: false,
        };
      }
  
      incidents[key].events.push(log);
  
      // aggregate risk
      incidents[key].risk = Math.max(
        incidents[key].risk,
        log.finalScore || log.riskScore || 0
      );
  
      if (log.blocked) {
        incidents[key].blocked = true;
      }
    });
  
    return Object.values(incidents).sort((a, b) => b.risk - a.risk);
  }