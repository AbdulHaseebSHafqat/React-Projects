
function StatCard({ title, value, icon: Icon, color, change }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <p>{title}</p>

        <div
          className="stat-card-icon"
          style={{ color: color }}
        >
          <Icon size={22} />
        </div>
      </div>

      <h2>{value}</h2>

      <p className="stat-card-change">{change}</p>
    </div>
  );
}

export default StatCard;
