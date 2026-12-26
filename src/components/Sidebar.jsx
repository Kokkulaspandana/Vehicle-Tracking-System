import {
  LayoutDashboard,
  MapPinned,
  CarFront,
  Users,
  Route,
  BellRing,
  BarChart3,
  Settings,
  Navigation,
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Live Tracking", icon: MapPinned },
    { name: "Vehicles", icon: CarFront },
    { name: "Drivers", icon: Users },
    { name: "Trips", icon: Route },
    { name: "Alerts", icon: BellRing },
    { name: "Analytics", icon: BarChart3 },
    { name: "Settings", icon: Settings },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Navigation size={24} />
        </div>

        <div>
          <h2>TrackFlow</h2>
          <span>Fleet Intelligence</span>
        </div>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
  key={item.name}
  onClick={() => setActivePage(item.name.toLowerCase().replace(" ", "-"))}
  className={`menu-item ${
    activePage === item.name.toLowerCase().replace(" ", "-") ? "active" : ""
  }`}
>
              <Icon size={20} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="status-dot"></div>

        <div>
          <strong>System Online</strong>
          <p>All services operational</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;