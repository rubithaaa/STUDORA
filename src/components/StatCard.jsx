
function StatCard({ title, value, change, icon: Icon, color }) {
  return (
    <div className={`stat-card ${color}`}>
      <div className="stat-card-top">
        <div>
          <p className="stat-title">{title}</p>
          <h2 className="stat-value">{value}</h2>
        </div>

        <div className="stat-icon">
          <Icon size={24} />
        </div>
      </div>

      <div className="stat-change">
        <span>{change}</span>
      </div>
    </div>
  );
}

export default StatCard;
