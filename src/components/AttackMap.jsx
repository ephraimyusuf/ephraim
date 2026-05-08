import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function AttackMap({ attacks = [] }) {
  return (
    <div className="bg-gray-900 p-4 rounded border border-gray-800">
      <h2 className="text-gray-400 mb-2">🌍 Global Attack Map</h2>

      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: "400px", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {attacks
          .filter(a => a.lat && a.lng)
          .map((a) => (
            <Marker key={a.id} position={[a.lat, a.lng]}>
              <Popup>
                <div>
                  <strong>{a.type}</strong>
                  <br />
                  {a.country}
                  <br />
                  Risk: {a.riskScore}/100
                </div>
              </Popup>
            </Marker>
          ))}
      </MapContainer>
    </div>
  );
}