import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { vehicles as initialVehicles } from "../data";

const COLORS = ["#0d9488", "#2563eb", "#7c3aed", "#db2777"];
function carIcon(color, active) {
  return L.divIcon({
    className: "car-marker-wrap",
    html: `<div class="car-marker ${active ? "moving" : "parked"}" style="--car:${color}">
      <svg viewBox="0 0 48 48" width="30" height="30">
        <path d="M14 6 Q24 2 34 6 L36 16 Q38 24 36 34 L34 42 Q24 46 14 42 L12 34 Q10 24 12 16 Z" fill="${color}"/>
        <path d="M16 15 Q24 12 32 15 L31 21 Q24 19 17 21 Z" fill="#dbeafe"/>
        <rect x="16" y="23" width="16" height="9" rx="2" fill="#1e293b" opacity=".85"/>
        <path d="M17 35 Q24 37 31 35 L30 39 Q24 41 18 39 Z" fill="#dbeafe"/>
        <circle cx="15" cy="8" r="2" fill="#fef9c3"/><circle cx="33" cy="8" r="2" fill="#fef9c3"/>
      </svg></div>`,
    iconSize: [44, 44], iconAnchor: [22, 22], popupAnchor: [0, -24],
  });
}

function MapFocus({ vehicle }) {
  const map = useMap();
  useEffect(() => { if (vehicle) map.flyTo(vehicle.position, 15, { duration: 1.5 }); }, [vehicle, map]);
  return null;
}
function interpolate(route, t) {
  const seg = Math.min(Math.floor(t), route.length - 2);
  const f = t - seg;
  const [a, b] = [route[seg], route[seg + 1]];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}
function LiveMap({ selectedVehicle }) {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const progress = useRef(initialVehicles.map(() => 0));
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicles((prev) => prev.map((vehicle, i) => {
        if (vehicle.status !== "Active") return vehicle;
        progress.current[i] = (progress.current[i] + 0.08) % (vehicle.route.length - 1);
        return { ...vehicle, position: interpolate(vehicle.route, progress.current[i]),
                 speed: 35 + Math.round(Math.sin(progress.current[i] * 2) * 15) };
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <MapContainer center={[17.41, 78.49]} zoom={12} style={{ height: "420px", width: "100%", borderRadius: "12px" }}>
      <MapFocus vehicle={selectedVehicle} />
      <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {vehicles.map((vehicle) => (
        <span key={vehicle.id}>
          <Polyline positions={vehicle.route} pathOptions={{ color: COLORS[(vehicle.id - 1) % COLORS.length], weight: 4, opacity: 0.55, dashArray: "1 7", lineCap: "round" }} />
          <Marker position={vehicle.position} icon={carIcon(COLORS[(vehicle.id - 1) % COLORS.length], vehicle.status === "Active")}>
            <Popup><strong>{vehicle.number}</strong><br />Driver: {vehicle.driver}<br />
              Speed: {vehicle.speed} km/h<br />Location: {vehicle.location}<br />Fuel: {vehicle.fuel}%</Popup>
          </Marker>
        </span>))}
    </MapContainer>
  );
}
export default LiveMap;
