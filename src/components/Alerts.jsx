import { Fuel, OctagonPause, Wrench } from "lucide-react";
import { alerts } from "../data";

const icons = { "Low Fuel": Fuel, "Vehicle Stopped": OctagonPause, "Maintenance Due": Wrench };

function Alerts() {
  return (
    <div className="page-container">
      <div className="page-header"><div><h1>Alerts</h1><p>Issues that need your attention</p></div></div>
      <div className="alert-list">
        {alerts.map((alert) => {
          const Icon = icons[alert.type] || Fuel;
          return (
            <div className={`alert-card severity-${alert.severity}`} key={alert.id}>
              <span className="alert-icon"><Icon size={20} /></span>
              <div className="alert-body">
                <div className="alert-top"><h2>{alert.type}</h2><span className={`status severity-pill-${alert.severity}`}>{alert.severity}</span></div>
                <p><strong>{alert.vehicle}</strong> — {alert.message}</p>
                <small>{alert.time}</small>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default Alerts;
