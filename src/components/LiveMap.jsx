import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import carIconImage from "../assets/car.png";
import { vehicles as initialVehicles } from "../data";

const carIcon = new L.Icon({ iconUrl: carIconImage, iconSize: [35, 35], iconAnchor: [17, 35], popupAnchor: [0, -35] });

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
          <Polyline positions={vehicle.route} pathOptions={{ color: "#2563eb", weight: 4, opacity: 0.6 }} />
          <Marker position={vehicle.position} icon={carIcon}>
            <Popup><strong>{vehicle.number}</strong><br />Driver: {vehicle.driver}<br />
              Speed: {vehicle.speed} km/h<br />Location: {vehicle.location}<br />Fuel: {vehicle.fuel}%</Popup>
          </Marker>
        </span>))}
    </MapContainer>
  );
}
export default LiveMap;
