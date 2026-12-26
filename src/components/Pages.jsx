import { useState } from "react";
import { vehicles, drivers, trips } from "../data";

function Header({ title, sub }) {
  return (<div className="page-header"><div><h1>{title}</h1><p>{sub}</p></div></div>);
}
export function Vehicles() {
  return (<div className="page-container"><Header title="Vehicles" sub="All vehicles in your fleet" />
    <div className="vehicle-grid">{vehicles.map(v => (
      <div className="vehicle-card" key={v.id}>
        <div className="vehicle-card-header"><h2>{v.number}</h2>
        <span className={`status ${v.status === "Active" ? "active" : "stopped"}`}>{v.status}</span></div>
        <div className="vehicle-details">
          <div><span>Type</span><strong>{v.type}</strong></div>
          <div><span>Driver</span><strong>{v.driver}</strong></div>
          <div><span>Location</span><strong>{v.location}</strong></div>
          <div><span>Fuel</span><strong>{v.fuel}%</strong></div>
        </div>
        <div className="fuel-bar"><div style={{ width: `${v.fuel}%`, background: v.fuel < 20 ? "#ef4444" : "#22c55e" }} /></div>
      </div>))}</div></div>);
}
export function Drivers() {
  return (<div className="page-container"><Header title="Drivers" sub="Your fleet drivers" />
    <div className="vehicle-grid">{drivers.map(d => (
      <div className="vehicle-card" key={d.name}>
        <div className="vehicle-card-header"><h2>{d.name}</h2>
        <span className={`status ${d.status === "Available" ? "active" : "info"}`}>{d.status}</span></div>
        <div className="vehicle-details">
          <div><span>Vehicle</span><strong>{d.vehicle}</strong></div>
          <div><span>Phone</span><strong>{d.phone}</strong></div>
          <div><span>Rating</span><strong>⭐ {d.rating}</strong></div>
          <div><span>Total Trips</span><strong>{d.trips}</strong></div>
        </div></div>))}</div></div>);
}
export function Trips() {
  return (<div className="page-container"><Header title="Trips" sub="Recent and ongoing trips" />
    <div className="table-card"><table className="data-table"><thead><tr>
      <th>Trip ID</th><th>Vehicle</th><th>From</th><th>To</th><th>Distance</th><th>Status</th></tr></thead>
      <tbody>{trips.map(t => (<tr key={t.id}><td>{t.id}</td><td>{t.vehicle}</td><td>{t.from}</td>
      <td>{t.to}</td><td>{t.distance}</td>
      <td><span className={`status ${t.status === "Completed" ? "active" : "info"}`}>{t.status}</span></td></tr>))}
      </tbody></table></div></div>);
}
export function Analytics() {
  const active = vehicles.filter(v => v.status === "Active").length;
  const moving = vehicles.filter(v => v.status === "Active");
  const avgSpeed = Math.round(moving.reduce((s, v) => s + v.speed, 0) / moving.length);
  const avgFuel = Math.round(vehicles.reduce((s, v) => s + v.fuel, 0) / vehicles.length);
  const bars = vehicles.map(v => ({ label: v.number, value: v.fuel }));
  return (<div className="page-container"><Header title="Analytics" sub="Fleet performance overview" />
    <div className="stats-grid">
      <div className="stat-card"><div><p>Active Vehicles</p><h2>{active}/{vehicles.length}</h2></div></div>
      <div className="stat-card"><div><p>Avg Speed (Moving)</p><h2>{avgSpeed} km/h</h2></div></div>
      <div className="stat-card"><div><p>Average Fuel</p><h2>{avgFuel}%</h2></div></div>
      <div className="stat-card"><div><p>Current Trips</p><h2>{trips.length}</h2></div></div>
    </div>
    <div className="tracking-section"><h2>Fuel Level by Vehicle</h2>
      {bars.map(b => (<div className="bar-row" key={b.label}><span>{b.label}</span>
        <div className="fuel-bar grow"><div style={{ width: `${b.value}%`, background: b.value < 20 ? "#ef4444" : "#2563eb" }} /></div>
        <strong>{b.value}%</strong></div>))}
    </div></div>);
}
export function Settings() {
  const saved = (() => { try { return JSON.parse(localStorage.getItem("trackflow-settings")) || {}; } catch { return {}; } })();
  const [form, setForm] = useState({ company: saved.company || "TrackFlow Fleet", speedLimit: saved.speedLimit || 80, lowFuel: saved.lowFuel || 15, emailAlerts: saved.emailAlerts ?? true, overspeedAlerts: saved.overspeedAlerts ?? true });
  const [savedMsg, setSavedMsg] = useState("");
  const set = (key, value) => { setForm(f => ({ ...f, [key]: value })); setSavedMsg(""); };
  const save = () => { localStorage.setItem("trackflow-settings", JSON.stringify(form)); setSavedMsg("Settings saved ✓"); };
  return (<div className="page-container"><Header title="Settings" sub="Fleet preferences" />
    <div className="table-card settings-card">
      <label>Company Name<input value={form.company} onChange={e => set("company", e.target.value)} /></label>
      <label>Speed Limit (km/h)<input type="number" value={form.speedLimit} onChange={e => set("speedLimit", e.target.value)} /></label>
      <label>Low Fuel Alert (%)<input type="number" value={form.lowFuel} onChange={e => set("lowFuel", e.target.value)} /></label>
      <label className="check"><input type="checkbox" checked={form.emailAlerts} onChange={e => set("emailAlerts", e.target.checked)} /> Email alerts</label>
      <label className="check"><input type="checkbox" checked={form.overspeedAlerts} onChange={e => set("overspeedAlerts", e.target.checked)} /> Overspeed alerts</label>
      <button className="track-button" onClick={save}>Save Settings</button>
      {savedMsg && <p className="saved-msg" role="status">{savedMsg}</p>}
    </div></div>);
}
