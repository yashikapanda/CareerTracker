export default function DashboardStatCard({
  label,
  value,
  helper,
  icon: Icon,
  accent = 'indigo',
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        <div className={`stat-icon ${accent}`} aria-hidden="true">
          <Icon size={18} />
        </div>
      </div>
      <div className="stat-value">{value}</div>
      {helper ? <div className="stat-helper">{helper}</div> : null}
    </div>
  );
}
