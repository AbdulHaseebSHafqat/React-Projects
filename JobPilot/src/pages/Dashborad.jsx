
import {
  BriefcaseBusiness,
  CalendarCheck,
  Bookmark,
  XCircle,
} from "lucide-react";

import DashboardLayout from "../components/dashboard/DashboardLayout";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatCard from "../components/dashboard/StatCard";
import RecentApplications from "../components/dashboard/RecentApplications";
import ApplicationChart from "../components/dashboard/ApplicationChart";
import RecommendedJobs from "../components/dashboard/RecommendedJobs";

function Dashboard() {
  const stats = [
    {
      title: "Total Applications",
      value: "48",
      icon: BriefcaseBusiness,
      color: "#2563EB",
      change: "+12% this month",
    },
    {
      title: "Interviews",
      value: "12",
      icon: CalendarCheck,
      color: "#16A34A",
      change: "+8% this month",
    },
    {
      title: "Saved Jobs",
      value: "24",
      icon: Bookmark,
      color: "#D97706",
      change: "Jobs bookmarked",
    },
    {
      title: "Rejected",
      value: "5",
      icon: XCircle,
      color: "#DC2626",
      change: "Applications rejected",
    },
  ];

  return (
    <DashboardLayout>
      {/* Dashboard Header */}
      <DashboardHeader />

      {/* Statistics Cards */}
      <div className="stats-grid">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
            change={stat.change}
          />
        ))}
      </div>

      {/* Recent Applications */}
      <RecentApplications />

      {/* Application Status Chart */}
      <ApplicationChart />

      {/* Recommended Jobs */}
      <RecommendedJobs />
    </DashboardLayout>
  );
}

export default Dashboard;
