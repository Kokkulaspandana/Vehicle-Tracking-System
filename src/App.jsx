import { useState, useEffect } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Alerts from "./components/Alerts";
import LiveTracking from "./components/LiveTracking";
import { Vehicles, Drivers, Trips, Analytics, Settings } from "./components/Pages";
import { Navigation, Search, Bell } from "lucide-react";
import { alerts, vehicles } from "./data";

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [searchMsg, setSearchMsg] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const selector = ".stat-card, .fleet-panel, .vehicle-card, .table-card";
    const onMove = (e) => {
      const card = e.target.closest(selector);
      document.querySelectorAll(".tilt-active").forEach(el => { if (el !== card) { el.style.transform = ""; el.classList.remove("tilt-active"); } });
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add("tilt-active");
      card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px) scale(1.015)`;
      card.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
      card.style.setProperty("--my", `${(y + 0.5) * 100}%`);
    };
    const onLeave = () => document.querySelectorAll(".tilt-active").forEach(el => { el.style.transform = ""; el.classList.remove("tilt-active"); });
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => { window.removeEventListener("mousemove", onMove); document.removeEventListener("mouseleave", onLeave); };
  }, []);
  const trackVehicle = (vehicle) => { setSelectedVehicle(vehicle); if (vehicle) setActivePage("dashboard"); };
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
            <div className="search-wrap"><label className="search-box"><Search size={16} /><input placeholder="Search vehicle, driver…" aria-label="Search vehicle or driver" onKeyDown={(e) => { if (e.key !== "Enter") return; const q = e.target.value.trim().toLowerCase(); if (!q) { setSearchMsg("Type a vehicle number or driver name"); return; } const v = vehicles.find(x => x.number.toLowerCase().includes(q) || x.driver.toLowerCase().includes(q)); if (v) { setSearchMsg(""); trackVehicle(v); } else setSearchMsg("No vehicle found for that search"); }} /></label>{searchMsg && <span className="search-msg" role="status">{searchMsg}</span>}</div>
            <button className="icon-btn" onClick={() => setActivePage("alerts")} aria-label="Alerts">
              <Bell size={18} /><span className="badge">{alerts.length}</span>
            </button>
            <div className="avatar" title="Fleet Manager">FM</div>
          </div>
        </header>
        <main className="main-content">
          {activePage === "dashboard" && <Dashboard selectedVehicle={selectedVehicle} setActivePage={setActivePage} onTrack={trackVehicle} />}
          {activePage === "live-tracking" && <LiveTracking onTrack={trackVehicle} selectedVehicle={selectedVehicle} />}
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
