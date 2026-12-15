import "../../styles/dashboard.css";
import {
  LayoutDashboard,
  Search,
  BriefcaseBusiness,
  Bookmark,
  FileUser,
  Bot,
  ChartNoAxesColumnIncreasing,
  Settings,
  LogOut,
} from "lucide-react";

import { useState } from "react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Find Jobs", icon: Search },
  { name: "My Applications", icon: BriefcaseBusiness },
  { name: "Saved Jobs", icon: Bookmark },
  { name: "Resume & Profile", icon: FileUser },
  { name: "AI Assistant", icon: Bot },
  { name: "Analytics", icon: ChartNoAxesColumnIncreasing },
  { name: "Settings", icon: Settings },
];

function Sidebar() {
  const [activeItem, setActiveItem] = useState("Dashboard");

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <BriefcaseBusiness size={26} />
        <p>JobPilot</p>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              className={`sidebar-item ${
                activeItem === item.name ? "active" : ""
              }`}
              key={item.name}
              onClick={() => setActiveItem(item.name)}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </div>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="sidebar-footer">
        <button className="sidebar-item logout-btn">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
