
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const chartData = [
  { status: "Applied", applications: 18 },
  { status: "Interview", applications: 12 },
  { status: "Rejected", applications: 5 },
  { status: "Offers", applications: 3 },
];

function ApplicationChart() {
  return (
    <div className="application-chart">
      <h3>Application Overview</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis dataKey="status" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="applications"
            fill="#2563EB"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ApplicationChart;
