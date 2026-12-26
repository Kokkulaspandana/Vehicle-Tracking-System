import { Car, Activity, Users, Bell, MapPin, Gauge, Fuel, ChevronRight, TriangleAlert, X, Star } from "lucide-react";
import LiveMap from "./LiveMap";
import { vehicles, drivers, alerts } from "../data";

function Dashboard({ selectedVehicle, setActivePage, onTrack }) {
  const selDriver = selectedVehicle ? drivers.find(d => d.vehicle === selectedVehicle.number) : null;
  const active = vehicles.filter(v => v.status === "Active").length;
  const stats = [
    { title: "Total Vehicles", value: vehicles.length, sub: `${vehicles.length} registered in fleet`, icon: <Car size={20} />, tone: "blue" },
    { title: "On the Road", value: active, sub: `${vehicles.length - active} parked / offline`, icon: <Activity size={20} />, tone: "green" },
    { title: "Drivers", value: drivers.length, sub: `${drivers.filter(d => d.status === "On Trip").length} currently on trip`, icon: <Users size={20} />, tone: "violet" },
    { title: "Open Alerts", value: alerts.length, sub: `${alerts.filter(a => a.severity !== "low").length} need attention`, icon: <Bell size={20} />, tone: "amber" },
  ];
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Fleet Operations Overview</h1>
          <p>Live status of vehicles moving across Hyderabad right now.</p>
        </div>
        <span className="live-pill"><span className="pulse-dot" /> Live · updated just now</span>
      </div>

      <div className="stats-grid">
        {stats.map(item => (
          <div className="stat-card" key={item.title}>
            <div className={`stat-icon ${item.tone}`}>{item.icon}</div>
            <div className="stat-text"><p>{item.title}</p><h2>{item.value}</h2><small>{item.sub}</small></div>
          </div>
        ))}
      </div>

      <div className="dash-columns">
        <section className="panel map-panel">
          <div className="section-header">
            <div><h2>Live map</h2><p>Vehicles moving across Hyderabad routes</p></div>
            <button className="view-map-btn" onClick={() => setActivePage("live-tracking")}>Full view <ChevronRight size={15} /></button>
          </div>
          <LiveMap selectedVehicle={selectedVehicle} />
        </section>

        <aside className="panel fleet-panel">
          <div className="section-header"><div><h2>Fleet status</h2><p>Tap a vehicle to locate it</p></div></div>
          <div className="fleet-list">
            {vehicles.map(v => (
              <button key={v.id} className={`fleet-row ${selectedVehicle?.id === v.id ? "selected" : ""}`} onClick={() => onTrack(v)}>
                <span className={`fleet-dot ${v.status === "Active" ? "on" : "off"}`} />
                <span className="fleet-main">
                  <strong>{v.number}</strong>
                  <small><MapPin size={11} /> {v.location} · {v.driver}</small>
                </span>
                <span className="fleet-meta">
                  <small><Gauge size={11} /> {v.speed} km/h</small>
                  <small className={v.fuel < 20 ? "low" : ""}><Fuel size={11} /> {v.fuel}%</small>
                </span>
              </button>
            ))}
          </div>
          {selectedVehicle && (
            <div className="vehicle-detail">
              <div className="vehicle-detail-head">
                <div><strong>{selectedVehicle.number}</strong><small>{selectedVehicle.type} · {selectedVehicle.status}</small></div>
                <button aria-label="Close details" onClick={() => onTrack(null)}><X size={16} /></button>
              </div>
              <div className="vehicle-detail-grid">
                <div><span>Driver</span><strong>{selectedVehicle.driver}</strong></div>
                <div><span>Location</span><strong>{selectedVehicle.location}</strong></div>
                <div><span>Speed</span><strong>{selectedVehicle.speed} km/h</strong></div>
                <div><span>Fuel</span><strong className={selectedVehicle.fuel < 20 ? "low" : ""}>{selectedVehicle.fuel}%</strong></div>
                {selDriver && <div><span>Rating</span><strong><Star size={12} /> {selDriver.rating}</strong></div>}
                {selDriver && <div><span>Total Trips</span><strong>{selDriver.trips}</strong></div>}
                {selDriver && <div><span>Phone</span><strong>{selDriver.phone}</strong></div>}
                {selDriver && <div><span>Driver Status</span><strong>{selDriver.status}</strong></div>}
              </div>
              <div className="fuel-bar"><div style={{ width: `${selectedVehicle.fuel}%`, background: selectedVehicle.fuel < 20 ? "#ef4444" : "#0d9488" }} /></div>
            </div>
          )}
          <div className="alert-strip">
            <TriangleAlert size={16} />
            <p><strong>{alerts[0].type}</strong> — {alerts[0].vehicle}, {alerts[0].message.toLowerCase()}.</p>
            <button onClick={() => setActivePage("alerts")}>View</button>
          </div>
        </aside>
      </div>
    </div>
  );
}
export default Dashboard;
