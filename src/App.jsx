import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Alerts from "./components/Alerts";
import LiveTracking from "./components/LiveTracking";
import { Vehicles, Drivers, Trips, Analytics, Settings } from "./components/Pages";

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const trackVehicle = (vehicle) => { setSelectedVehicle(vehicle); setActivePage("dashboard"); };
  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">
        {activePage === "dashboard" && <Dashboard selectedVehicle={selectedVehicle} setActivePage={setActivePage} />}
        {activePage === "live-tracking" && <LiveTracking onTrack={trackVehicle} />}
        {activePage === "vehicles" && <Vehicles />}
        {activePage === "drivers" && <Drivers />}
        {activePage === "trips" && <Trips />}
        {activePage === "alerts" && <Alerts />}
        {activePage === "analytics" && <Analytics />}
        {activePage === "settings" && <Settings />}
      </main>
    </div>
  );
}
export default App;
