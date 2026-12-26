import { Car, Activity, Users, Bell, MapPin, Gauge, Fuel, ChevronRight, TriangleAlert } from "lucide-react";
import LiveMap from "./LiveMap";
import { vehicles, drivers, alerts } from "../data";

function Dashboard({ selectedVehicle, setActivePage, onTrack }) {
  const active = vehicles.filter(v => v.status === "Active").length;
  const stats = [
    { title: "Total Vehicles", value: vehicles.length, sub: "4 registered in fleet", icon: <Car size={20} />, tone: "blue" },
    { title: "On the Road", value: active, sub: `${vehicles.length - active} parked / offline`, icon: <Activity size={20} />, tone: "green" },
    { title: "Drivers", value: drivers.length, sub: "3 currently on trip", icon: <Users size={20} />, tone: "violet" },
    { title: "Open Alerts", value: alerts.length, sub: "2 need attention", icon: <Bell size={20} />, tone: "amber" },
  ];
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>{new Date().getHours() < 12 ? "Good morning" : new Date().getHours() < 17 ? "Good afternoon" : "Good evening"}, Spandana</h1>
          <p>Here's what's happening across your Hyderabad fleet right now.</p>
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
