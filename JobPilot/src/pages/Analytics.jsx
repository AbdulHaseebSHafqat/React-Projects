
import {
  BriefcaseBusiness,
  CalendarCheck,
  XCircle,
  Trophy,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import DashboardLayout from "../components/dashboard/DashboardLayout";
import { useApplications } from "../context/ApplicationsContext";

function Analytics() {
  const { applications } = useApplications();

  // Calculate Application Statistics
  const totalApplications = applications.length;

  const interviews = applications.filter(
    (app) => app.status.toLowerCase() === "interview"
  ).length;

  const rejected = applications.filter(
    (app) => app.status.toLowerCase() === "rejected"
  ).length;

  const offers = applications.filter(
    (app) => app.status.toLowerCase() === "offer"
  ).length;

  // Status Chart Data
  const statusData = [
    { name: "Applied", value: applications.filter(
      (app) => app.status.toLowerCase() === "applied"
    ).length },
    { name: "Interview", value: interviews },
    { name: "Rejected", value: rejected },
    { name: "Offers", value: offers },
  ];

  const chartColors = [
    "#2563EB",
    "#F59E0B",
    "#DC2626",
    "#16A34A",
  ];

  // Monthly Application Data
  const monthlyData = Object.values(
    applications.reduce((result, app) => {
      const date = new Date(app.date);

      if (isNaN(date.getTime())) return result;

      const month = date.toLocaleString("en-US", {
        month: "short",
        year: "numeric",
      });

      if (!result[month]) {
        result[month] = {
          month,
          applications: 0,
        };
      }

      result[month].applications += 1;

      return result;
    }, {})
  ).sort(
    (a, b) => new Date(a.month) - new Date(b.month)
  );

  // Statistics Cards
  const stats = [
    {
      title: "Total Applications",
      value: totalApplications,
      icon: BriefcaseBusiness,
      color: "#2563EB",
      background: "#EFF6FF",
    },
    {
      title: "Interviews",
      value: interviews,
      icon: CalendarCheck,
      color: "#D97706",
      background: "#FEF3C7",
    },
    {
      title: "Rejections",
      value: rejected,
      icon: XCircle,
      color: "#DC2626",
      background: "#FEE2E2",
    },
    {
      title: "Offers",
      value: offers,
      icon: Trophy,
      color: "#16A34A",
      background: "#DCFCE7",
    },
  ];

  return (
    <DashboardLayout>
      <div className="find-jobs-page analytics-page">

        {/* Page Header */}
        <div className="find-jobs-header">
          <div>
            <h2>Analytics</h2>
            <p>Track your job search performance and progress.</p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="analytics-stats-grid">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="analytics-stat-card" key={stat.title}>
                <div
                  className="analytics-stat-icon"
                  style={{
                    color: stat.color,
                    background: stat.background,
                  }}
                >
                  <Icon size={23} />
                </div>

                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
              </div>
            );
          })}

        </div>

        {/* Charts */}
        <div className="analytics-charts-grid">

          {/* Application Status Chart */}
          <div className="analytics-chart-card">
            <div className="analytics-chart-heading">
              <h3>Application Status</h3>
              <p>Breakdown of your applications.</p>
            </div>

            {totalApplications > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={statusData.filter((item) => item.value > 0)}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label
                  >
                    {statusData
                      .filter((item) => item.value > 0)
                      .map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={
                            chartColors[
                              statusData.indexOf(entry)
                            ]
                          }
                        />
                      ))}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="analytics-empty">
                <ChartNoAxesColumnIncreasing size={35} />
                <p>No application data available yet.</p>
              </div>
            )}
          </div>

          {/* Monthly Applications Chart */}
          <div className="analytics-chart-card">
            <div className="analytics-chart-heading">
              <h3>Application Activity</h3>
              <p>Your applications by month.</p>
            </div>

            {monthlyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={monthlyData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis dataKey="month" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />

                  <Bar
                    dataKey="applications"
                    fill="#2563EB"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="analytics-empty">
                <ChartNoAxesColumnIncreasing size={35} />
                <p>No monthly activity available yet.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default Analytics;
