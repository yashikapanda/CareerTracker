import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import { STATUS_COLORS } from '../utils/constants';
import EmptyState from './EmptyState';

export default function StatusDistributionChart({ stats }) {
  const byStatus = stats?.byStatus || [];
  const byJobType = stats?.byJobType || [];
  const total = stats?.total || 0;

  return (
    <div className="dashboard-grid">
      <section className="card card-padding">
        <div className="section-header">
          <div>
            <h2 className="section-title">Application Pipeline</h2>
            <p className="section-subtitle">
              Real-time distribution across statuses from MongoDB
            </p>
          </div>
        </div>

        {total === 0 ? (
          <EmptyState
            icon={BarChart3}
            title="No data to visualize yet"
            description="Add your first job application to see your pipeline chart and conversion metrics."
          />
        ) : (
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={byStatus}
                margin={{ top: 10, right: 12, left: -18, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="status"
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 8px 24px -6px rgba(15, 23, 42, 0.12)',
                    fontSize: '0.85rem',
                  }}
                />
                <Bar dataKey="count" name="Applications" radius={[6, 6, 0, 0]} maxBarSize={48}>
                  {byStatus.map((entry) => (
                    <Cell
                      key={entry.status}
                      fill={STATUS_COLORS[entry.status]?.chart || '#4f46e5'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className="chart-summary-row">
          <div className="metric-chip">
            <span className="metric-chip-label">Response Rate</span>
            <span className="metric-chip-value">{stats?.responseRate ?? 0}%</span>
          </div>
          <div className="metric-chip">
            <span className="metric-chip-label">Interview Rate</span>
            <span className="metric-chip-value">{stats?.interviewRate ?? 0}%</span>
          </div>
          <div className="metric-chip">
            <span className="metric-chip-label">Offer Rate</span>
            <span className="metric-chip-value">{stats?.offerRate ?? 0}%</span>
          </div>
        </div>
      </section>

      <section className="card card-padding">
        <div className="section-header">
          <div>
            <h2 className="section-title">Status Breakdown</h2>
            <p className="section-subtitle">Share of total tracked applications</p>
          </div>
        </div>

        <div className="status-breakdown-list">
          {byStatus.map((item) => {
            const percent =
              total > 0 ? Math.round((item.count / total) * 100) : 0;
            const color = STATUS_COLORS[item.status]?.chart || '#4f46e5';

            return (
              <div key={item.status} className="breakdown-item">
                <div className="breakdown-meta">
                  <span className="breakdown-name">
                    <span
                      className="breakdown-dot"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                    {item.status}
                  </span>
                  <span className="breakdown-count">
                    {item.count}
                    <span className="breakdown-percent">({percent}%)</span>
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${percent}%`,
                      backgroundColor: color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="jobtype-pills">
          {byJobType.map((item) => (
            <span key={item.jobType} className="jobtype-pill">
              {item.jobType}:<strong>{item.count}</strong>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
