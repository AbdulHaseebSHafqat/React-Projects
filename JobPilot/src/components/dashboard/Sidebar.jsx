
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

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Find Jobs", icon: Search, path: "/find-jobs" },
  { name: "My Applications", icon: BriefcaseBusiness, path: "/applications" },
  { name: "Saved Jobs", icon: Bookmark, path: "/saved-jobs" },
  { name: "Resume & Profile", icon: FileUser, path: "/resume-profile" },
  { name: "AI Assistant", icon: Bot, path: "/ai-assistant" },
  { name: "Analytics", icon: ChartNoAxesColumnIncreasing, path: "/analytics" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    navigate("/login");
  }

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
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `sidebar-item ${isActive ? "active" : ""}`
              }
              key={item.name}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="sidebar-footer">
        <button
          className="sidebar-item logout-btn"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;
