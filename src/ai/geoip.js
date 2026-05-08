export function getGeoFromIP(ip) {
    const geoDatabase = {
      "185": { country: "Russia", lat: 55.75, lng: 37.61 },
      "102": { country: "Nigeria", lat: 9.08, lng: 8.68 },
      "41": { country: "Kenya", lat: -1.29, lng: 36.82 },
      "154": { country: "South Africa", lat: -26.20, lng: 28.04 },
      "196": { country: "Egypt", lat: 30.04, lng: 31.24 },
    };
  
    const prefix = ip.split(".")[0];
  
    return geoDatabase[prefix] || {
      country: "Unknown",
      lat: 0,
      lng: 0,
    };
  }