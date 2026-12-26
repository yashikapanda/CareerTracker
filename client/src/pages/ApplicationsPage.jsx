import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Download,
  LayoutGrid,
  List,
  Plus,
  RotateCcw,
  SearchX,
} from 'lucide-react';
import {
  APPLICATION_STATUSES,
  JOB_TYPES,
  SORT_OPTIONS,
} from '../utils/constants';
import { exportApplicationsToCsv } from '../utils/formatters';
import {
  deleteApplication,
  updateApplication,
} from '../services/applicationService';
import { useDebounce } from '../hooks/useDebounce';
import { useApplications } from '../hooks/useApplications';
import { useToast } from '../context/ToastContext';
import SearchBar from '../components/SearchBar';
import FilterDropdown from '../components/FilterDropdown';
import ApplicationTable from '../components/ApplicationTable';
import ApplicationCard from '../components/ApplicationCard';
import ConfirmationModal from '../components/ConfirmationModal';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function ApplicationsPage() {
  const { showToast } = useToast();

  const [searchInput, setSearchInput] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [jobTypeFilter, setJobTypeFilter] = useState('All');
  const [sortValue, setSortValue] = useState('applicationDate:desc');
  const [viewMode, setViewMode] = useState('table');

  const [updatingId, setUpdatingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const debouncedSearch = useDebounce(searchInput, 280);
  const [sortBy, order] = sortValue.split(':');

  const filters = useMemo(
    () => ({
      search: debouncedSearch,
      status: statusFilter,
      jobType: jobTypeFilter,
      sortBy,
      order,
    }),
    [debouncedSearch, statusFilter, jobTypeFilter, sortBy, order]
  );

  const { applications, setApplications, loading, error, refetch } =
    useApplications(filters);

  const hasActiveFilters =
    Boolean(searchInput.trim()) ||
    statusFilter !== 'All' ||
    jobTypeFilter !== 'All' ||
    sortValue !== 'applicationDate:desc';

  const handleClearFilters = () => {
    setSearchInput('');
    setStatusFilter('All');
    setJobTypeFilter('All');
    setSortValue('applicationDate:desc');
  };

  const handleStatusChange = async (id, nextStatus) => {
    setUpdatingId(id);
    try {
      const updated = await updateApplication(id, { status: nextStatus });
      setApplications((prev) =>
        prev.map((app) => (app._id === id ? updated : app))
      );
      showToast(`Status updated to ${nextStatus}.`, 'success');
      if (statusFilter !== 'All' && nextStatus !== statusFilter) {
        refetch();
      }
    } catch (err) {
      showToast(err.message || 'Failed to update status.', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteApplication(deleteTarget._id);
      setApplications((prev) =>
        prev.filter((app) => app._id !== deleteTarget._id)
      );
      showToast(
        `Deleted application for ${deleteTarget.companyName}.`,
        'success'
      );
      setDeleteTarget(null);
    } catch (err) {
      showToast(err.message || 'Failed to delete application.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const handleExportCsv = () => {
    if (applications.length === 0) {
      showToast('No applications to export.', 'info');
      return;
    }
    exportApplicationsToCsv(applications);
    showToast(`Exported ${applications.length} application(s) to CSV.`, 'success');
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Job Applications</h1>
          <p className="page-subtitle">
            Search, filter, update statuses, and manage every role you have applied to.
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleExportCsv}
            disabled={loading || applications.length === 0}
          >
            <Download size={16} />
            Export CSV
          </button>
          <Link to="/applications/new" className="btn btn-primary">
            <Plus size={16} />
            Add Application
          </Link>
        </div>
      </div>

      {/* Search & Filters Toolbar */}
      <div className="card filters-bar">
        <SearchBar value={searchInput} onChange={setSearchInput} />

        <FilterDropdown
          id="status-filter"
          label="Filter by application status"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: 'All', label: 'All Statuses' },
            ...APPLICATION_STATUSES.map((s) => ({ value: s, label: s })),
          ]}
        />

        <FilterDropdown
          id="job-type-filter"
          label="Filter by job type"
          value={jobTypeFilter}
          onChange={setJobTypeFilter}
          options={[
            { value: 'All', label: 'All Job Types' },
            ...JOB_TYPES.map((t) => ({ value: t, label: t })),
          ]}
        />

        <FilterDropdown
          id="sort-select"
          label="Sort applications"
          value={sortValue}
          onChange={setSortValue}
          options={SORT_OPTIONS}
        />

        {hasActiveFilters ? (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={handleClearFilters}
          >
            <RotateCcw size={14} />
            Clear Filters
          </button>
        ) : null}
      </div>

      {error ? (
        <ErrorMessage
          title="Could not load applications"
          message={error}
          onRetry={refetch}
        />
      ) : null}

      <div className="results-meta-row">
        <span className="results-count">
          Showing <strong>{applications.length}</strong>{' '}
          {applications.length === 1 ? 'application' : 'applications'}
        </span>

        <div className="view-toggle" role="group" aria-label="View mode">
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
            aria-pressed={viewMode === 'table'}
          >
            <List size={14} />
            Table
          </button>
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
            aria-pressed={viewMode === 'cards'}
          >
            <LayoutGrid size={14} />
            Cards
          </button>
        </div>
      </div>

      {loading ? (
        <div className="card">
          <LoadingSpinner label="Fetching applications..." />
        </div>
      ) : applications.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={hasActiveFilters ? SearchX : undefined}
            title={
              hasActiveFilters
                ? 'No matching applications'
                : 'No job applications yet'
            }
            description={
              hasActiveFilters
                ? 'Try adjusting your search query or clearing your active filters.'
                : 'Keep all your applications, contacts, and interview notes organized in one place.'
            }
            action={
              hasActiveFilters ? (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleClearFilters}
                >
                  <RotateCcw size={15} />
                  Clear Filters
                </button>
              ) : (
                <Link to="/applications/new" className="btn btn-primary">
                  <Plus size={16} />
                  Add Your First Application
                </Link>
              )
            }
          />
        </div>
      ) : viewMode === 'table' ? (
        <div className="card" style={{ overflow: 'hidden' }}>
          <ApplicationTable
            applications={applications}
            onStatusChange={handleStatusChange}
            onDelete={setDeleteTarget}
            updatingId={updatingId}
          />
        </div>
      ) : (
        <div className="applications-grid">
          {applications.map((app) => (
            <ApplicationCard
              key={app._id}
              application={app}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      <ConfirmationModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Application?"
        message={
          deleteTarget
            ? `This will permanently remove your application for "${deleteTarget.jobTitle}" at ${deleteTarget.companyName}. This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Application"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
