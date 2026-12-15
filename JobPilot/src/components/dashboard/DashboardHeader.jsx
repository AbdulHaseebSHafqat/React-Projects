
import { Search, Bell, UserRound } from "lucide-react";

function DashboardHeader() {
  return (
    <header className="dashboard-header">
      <div className="header-left">
        <h2>Dashboard</h2>
        <p>Welcome back! Here's your job search overview.</p>
      </div>

      <div className="header-right">
        <div className="header-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search anything..."
          />
        </div>

        <button className="notification-btn">
          <Bell size={20} />
        </button>

        <div className="header-profile">
          <UserRound size={22} />
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
