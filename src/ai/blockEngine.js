const blockedIPs = new Set();

export function shouldBlock(event) {
  return event.riskScore >= 80;
}

export function blockIP(ip) {
  blockedIPs.add(ip);
}

export function isBlocked(ip) {
  return blockedIPs.has(ip);
}

export function getBlockedIPs() {
  return Array.from(blockedIPs);
}