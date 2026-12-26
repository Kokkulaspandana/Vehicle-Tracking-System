import { Car, Activity, Users, Bell } from "lucide-react";
import LiveMap from "./LiveMap";
import { vehicles, drivers, alerts } from "../data";
function Dashboard({ selectedVehicle, setActivePage }) {
  const stats = [
    {
      title: "Total Vehicles",
      value: String(vehicles.length),
      icon: <Car size={24} />,
    },
    {
      title: "Active Vehicles",
      value: String(vehicles.filter(v => v.status === "Active").length),
      icon: <Activity size={24} />,
    },
    {
      title: "Drivers",
      value: String(drivers.length),
      icon: <Users size={24} />,
    },
    {
      title: "Alerts",
      value: String(alerts.length),
      icon: <Bell size={24} />,
    },
  ];

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h1>Fleet Dashboard</h1>
        <p>Monitor and manage your vehicles in real time.</p>
      </div>

      <div className="stats-grid">
        {stats.map((item) => (
          <div className="stat-card" key={item.title}>
            <div className="stat-icon">{item.icon}</div>

            <div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          </div>
        ))}
      </div>

      <div className="tracking-section">
        <div className="section-header">
          <div>
            <h2>Live Vehicle Tracking</h2>
            <p>Track your active vehicles in real time</p>
          </div>

          <button className="view-map-btn" onClick={() => setActivePage("live-tracking")}>
            View Full Map
          </button>
        </div>

        <LiveMap selectedVehicle={selectedVehicle} />
      </div>

    </div>
  );
}

export default Dashboard;