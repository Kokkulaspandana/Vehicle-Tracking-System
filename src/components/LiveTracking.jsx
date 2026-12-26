import { vehicles } from "../data";
import LiveMap from "./LiveMap";
function LiveTracking({ onTrack, selectedVehicle }) {
  return (
    <div className="page-container">
      <div className="page-header">
        <div><h1>Live Tracking</h1><p>Monitor your vehicles in real time</p></div>
        <div className="live-status"><span></span>Live</div>
      </div>
      <section className="panel map-panel live-map-panel"><LiveMap selectedVehicle={selectedVehicle} /></section>
      <div className="vehicle-grid">
        {vehicles.map((vehicle) => (
          <div className="vehicle-card" key={vehicle.number}>
            <div className="vehicle-card-header"><h2>{vehicle.number}</h2>
              <span className={`status ${vehicle.status === "Active" ? "active" : "stopped"}`}>{vehicle.status}</span></div>
            <div className="vehicle-details">
              <div><span>Driver</span><strong>{vehicle.driver}</strong></div>
              <div><span>Current Speed</span><strong>{vehicle.speed} km/h</strong></div>
              <div><span>Location</span><strong>{vehicle.location}</strong></div>
              <div><span>Fuel</span><strong>{vehicle.fuel}%</strong></div>
            </div>
            <button className="track-button" onClick={() => onTrack(vehicle)}>Track Vehicle</button>
          </div>))}
      </div>
    </div>
  );
}
export default LiveTracking;
