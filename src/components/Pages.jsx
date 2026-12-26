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
        <span className={`status ${d.status === "Available" ? "active" : "stopped"}`}>{d.status}</span></div>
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
      <td><span className={`status ${t.status === "Completed" ? "active" : "stopped"}`}>{t.status}</span></td></tr>))}
      </tbody></table></div></div>);
}
export function Analytics() {
  const active = vehicles.filter(v => v.status === "Active").length;
  const avgSpeed = Math.round(vehicles.reduce((s, v) => s + v.speed, 0) / vehicles.length);
  const avgFuel = Math.round(vehicles.reduce((s, v) => s + v.fuel, 0) / vehicles.length);
  const bars = vehicles.map(v => ({ label: v.number, value: v.fuel }));
  return (<div className="page-container"><Header title="Analytics" sub="Fleet performance overview" />
    <div className="stats-grid">
      <div className="stat-card"><div><p>Active Vehicles</p><h2>{active}/{vehicles.length}</h2></div></div>
      <div className="stat-card"><div><p>Average Speed</p><h2>{avgSpeed} km/h</h2></div></div>
      <div className="stat-card"><div><p>Average Fuel</p><h2>{avgFuel}%</h2></div></div>
      <div className="stat-card"><div><p>Total Trips</p><h2>{trips.length}</h2></div></div>
    </div>
    <div className="tracking-section"><h2>Fuel Level by Vehicle</h2>
      {bars.map(b => (<div className="bar-row" key={b.label}><span>{b.label}</span>
        <div className="fuel-bar grow"><div style={{ width: `${b.value}%`, background: b.value < 20 ? "#ef4444" : "#2563eb" }} /></div>
        <strong>{b.value}%</strong></div>))}
    </div></div>);
}
export function Settings() {
  return (<div className="page-container"><Header title="Settings" sub="Fleet preferences" />
    <div className="table-card settings-card">
      <label>Company Name<input defaultValue="TrackFlow Fleet" /></label>
      <label>Speed Limit (km/h)<input type="number" defaultValue="80" /></label>
      <label>Low Fuel Alert (%)<input type="number" defaultValue="15" /></label>
      <label className="check"><input type="checkbox" defaultChecked /> Email alerts</label>
      <label className="check"><input type="checkbox" defaultChecked /> Overspeed alerts</label>
      <button className="track-button" onClick={() => alert("Settings saved (demo)")}>Save Settings</button>
    </div></div>);
}
