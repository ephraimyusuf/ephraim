import { extractFeatures } from "./featureExtractor";

export async function detectAnomaly(log) {
  try {
    const features = extractFeatures(log);

    const res = await fetch("http://localhost:5000/anomaly", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(features)
    });

    const data = await res.json();
    return data.anomalyScore || 0;

  } catch (err) {
    console.error("ML anomaly failed:", err);
    return 0;
  }
}