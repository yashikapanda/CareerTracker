import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  CalendarClock,
  Plus,
  Send,
  XCircle,
} from 'lucide-react';
import { fetchApplicationStats } from '../services/applicationService';
import DashboardStatCard from '../components/DashboardStatCard';
import StatusDistributionChart from '../components/StatusDistributionChart';
import ApplicationTable from '../components/ApplicationTable';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchApplicationStats();
      setStats(data);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Monitor your job applications, interview pipeline, and offer progress in real time.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/applications" className="btn btn-secondary">
            View All Applications
          </Link>
          <Link to="/applications/new" className="btn btn-primary">
            <Plus size={16} />
            Quick Add Application
          </Link>
        </div>
      </div>

      {error ? (
        <ErrorMessage
          title="Could not load dashboard metrics"
          message={error}
          onRetry={loadStats}
        />
      ) : null}

      {loading ? (
        <div className="card">
          <LoadingSpinner label="Loading live statistics from MongoDB..." />
        </div>
      ) : stats ? (
        <>
          <section className="stats-grid" aria-label="Application statistics">
            <DashboardStatCard
              label="Total Applications"
              value={stats.total}
              helper={`${stats.shortlisted} shortlisted`}
              icon={Briefcase}
              accent="indigo"
            />
            <DashboardStatCard
              label="Applied"
              value={stats.applied}
              helper="Awaiting response"
              icon={Send}
              accent="blue"
            />
            <DashboardStatCard
              label="Interviews"
              value={stats.interviews}
              helper={`${stats.interviewRate}% interview+ rate`}
              icon={CalendarClock}
              accent="orange"
            />
            <DashboardStatCard
              label="Offers"
              value={stats.offers}
              helper={`${stats.offerRate}% offer rate`}
              icon={Award}
              accent="green"
            />
            <DashboardStatCard
              label="Rejections"
              value={stats.rejections}
              helper="Closed opportunities"
              icon={XCircle}
              accent="red"
            />
          </section>

          <StatusDistributionChart stats={stats} />

          <section className="card">
            <div className="card-padding" style={{ paddingBottom: '0.75rem' }}>
              <div className="section-header" style={{ marginBottom: 0 }}>
                <div>
                  <h2 className="section-title">Recent Applications</h2>
                  <p className="section-subtitle">
                    Your 5 most recent job applications
                  </p>
                </div>
                <Link to="/applications" className="btn btn-ghost btn-sm">
                  See all
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {stats.recentApplications.length === 0 ? (
              <EmptyState
                title="No applications tracked yet"
                description="Add your first job application to populate your dashboard and pipeline metrics."
                action={
                  <Link to="/applications/new" className="btn btn-primary">
                    <Plus size={16} />
                    Add First Application
                  </Link>
                }
              />
            ) : (
              <ApplicationTable
                applications={stats.recentApplications}
                compact
              />
            )}
          </section>
        </>
      ) : null}
    </div>
  );
}
