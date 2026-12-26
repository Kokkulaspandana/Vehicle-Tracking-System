import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Alerts from "./components/Alerts";
import LiveTracking from "./components/LiveTracking";
import { Vehicles, Drivers, Trips, Analytics, Settings } from "./components/Pages";
import { Navigation, Search, Bell } from "lucide-react";
import { alerts } from "./data";

const titles = { dashboard:"Dashboard","live-tracking":"Live Tracking",vehicles:"Vehicles",drivers:"Drivers",trips:"Trips",alerts:"Alerts",analytics:"Analytics",settings:"Settings" };

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const trackVehicle = (vehicle) => { setSelectedVehicle(vehicle); setActivePage("dashboard"); };
  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="content-wrap">
        <header className="topbar">
          <div className="topbar-brand">
            <span className="topbar-logo"><Navigation size={18} /></span>
            <div><strong>TrackFlow</strong><small>Fleet Intelligence · Hyderabad</small></div>
          </div>
          <div className="topbar-right">
            <label className="search-box"><Search size={16} /><input placeholder="Search vehicle, driver…" /></label>
            <button className="icon-btn" onClick={() => setActivePage("alerts")} aria-label="Alerts">
              <Bell size={18} /><span className="badge">{alerts.length}</span>
            </button>
            <div className="avatar">SK</div>
          </div>
        </header>
        <main className="main-content">
          {activePage === "dashboard" && <Dashboard selectedVehicle={selectedVehicle} setActivePage={setActivePage} onTrack={trackVehicle} />}
          {activePage === "live-tracking" && <LiveTracking onTrack={trackVehicle} />}
          {activePage === "vehicles" && <Vehicles />}
          {activePage === "drivers" && <Drivers />}
          {activePage === "trips" && <Trips />}
          {activePage === "alerts" && <Alerts />}
          {activePage === "analytics" && <Analytics />}
          {activePage === "settings" && <Settings />}
        </main>
      </div>
    </div>
  );
}
export default App;
