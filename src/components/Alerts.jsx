import { alerts } from "../data";
function Alerts() {

  return (
    <div style={{ padding: "25px" }}>
      <h2>Vehicle Alerts</h2>

      {alerts.map((alert) => (
        <div
          key={alert.id}
          style={{
            background: "#fff",
            marginBottom: "20px",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            borderLeft: `6px solid ${alert.severity === "high" ? "red" : "orange"}`,
          }}
        >
          <h3>{alert.type}</h3>

          <p>
            <strong>Vehicle:</strong> {alert.vehicle}
          </p>

          <p>{alert.message}</p>

          <small>{alert.time}</small>
        </div>
      ))}
    </div>
  );
}

export default Alerts;