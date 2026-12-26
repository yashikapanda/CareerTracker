import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Pencil,
  StickyNote,
  Trash2,
} from 'lucide-react';
import { APPLICATION_STATUSES, STATUS_COLORS } from '../utils/constants';
import {
  formatDate,
  getCompanyInitials,
  getSafeExternalUrl,
} from '../utils/formatters';
import {
  deleteApplication,
  fetchApplicationById,
  updateApplication,
} from '../services/applicationService';
import { useToast } from '../context/ToastContext';
import StatusBadge from '../components/StatusBadge';
import ConfirmationModal from '../components/ConfirmationModal';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function ApplicationDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const loadApplication = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchApplicationById(id);
      setApplication(data);
    } catch (err) {
      setError(err.message || 'Unable to load application details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadApplication();
  }, [loadApplication]);

  const handleStatusChange = async (event) => {
    const nextStatus = event.target.value;
    setUpdatingStatus(true);
    try {
      const updated = await updateApplication(id, { status: nextStatus });
      setApplication(updated);
      showToast(`Status updated to ${nextStatus}.`, 'success');
    } catch (err) {
      showToast(err.message || 'Failed to update status.', 'error');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteApplication(id);
      showToast(
        `Deleted application for ${application?.companyName || 'company'}.`,
        'success'
      );
      navigate('/applications');
    } catch (err) {
      showToast(err.message || 'Failed to delete application.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="card">
        <LoadingSpinner label="Loading application details..." />
      </div>
    );
  }

  if (error || !application) {
    return (
      <div>
        <Link to="/applications" className="back-link">
          <ArrowLeft size={16} />
          Back to Applications
        </Link>
        <ErrorMessage
          title="Application unavailable"
          message={error || 'The requested application could not be found.'}
          onRetry={loadApplication}
        />
      </div>
    );
  }

  const safeUrl = getSafeExternalUrl(application.jobPostingUrl);
  const palette = STATUS_COLORS[application.status] || STATUS_COLORS.Applied;

  return (
    <div>
      <Link to="/applications" className="back-link">
        <ArrowLeft size={16} />
        Back to Applications
      </Link>

      <div className="card card-padding" style={{ marginBottom: '1.25rem' }}>
        <div className="details-hero" style={{ marginBottom: 0 }}>
          <div className="details-hero-left">
            <div className="company-avatar lg" aria-hidden="true">
              {getCompanyInitials(application.companyName)}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <h1 className="details-title">{application.jobTitle}</h1>
                <StatusBadge status={application.status} />
              </div>
              <div className="details-company">
                {application.companyName} · {application.jobType}
                {application.location ? ` · ${application.location}` : ''}
              </div>
            </div>
          </div>

          <div className="header-actions">
            <Link
              to={`/applications/${application._id}/edit`}
              className="btn btn-secondary"
            >
              <Pencil size={15} />
              Edit
            </Link>
            <button
              type="button"
              className="btn btn-danger-outline"
              onClick={() => setShowDeleteModal(true)}
            >
              <Trash2 size={15} />
              Delete
            </button>
          </div>
        </div>
      </div>

      <div className="details-grid">
        <section className="card card-padding">
          <h2 className="details-block-title">
            <FileText size={16} color="var(--primary)" />
            Job Description
          </h2>
          {application.jobDescription ? (
            <p className="details-prose">{application.jobDescription}</p>
          ) : (
            <p className="details-empty-text">
              No job description saved yet. Click Edit to add role requirements or responsibilities.
            </p>
          )}

          <div className="details-divider" />

          <h2 className="details-block-title">
            <StickyNote size={16} color="var(--primary)" />
            Notes &amp; Follow-ups
          </h2>
          {application.notes ? (
            <p className="details-prose">{application.notes}</p>
          ) : (
            <p className="details-empty-text">
              No personal notes added yet. Capture interview feedback or next steps here.
            </p>
          )}
        </section>

        <aside className="card card-padding">
          <h2 className="details-block-title">Application Overview</h2>

          <div className="info-list">
            <div className="info-item">
              <label htmlFor="details-status-select" className="info-label">
                Quick Status Update
              </label>
              <select
                id="details-status-select"
                className="form-select"
                value={application.status}
                disabled={updatingStatus}
                onChange={handleStatusChange}
                style={{
                  color: palette.text,
                  backgroundColor: palette.bg,
                  borderColor: palette.border,
                  fontWeight: 600,
                }}
              >
                {APPLICATION_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div className="info-item">
              <span className="info-label">Application Date</span>
              <span className="info-value meta-item">
                <Calendar size={14} color="var(--text-muted)" />
                {formatDate(application.applicationDate)}
              </span>
            </div>

            <div className="info-item">
              <span className="info-label">Location</span>
              <span className="info-value meta-item">
                <MapPin size={14} color="var(--text-muted)" />
                {application.location || 'Not specified'}
              </span>
            </div>

            <div className="info-item">
              <span className="info-label">HR Contact</span>
              <span className="info-value meta-item">
                <Mail size={14} color="var(--text-muted)" />
                {application.hrContact || 'Not specified'}
              </span>
            </div>

            <div className="info-item">
              <span className="info-label">Job Posting</span>
              {safeUrl ? (
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="info-link"
                >
                  Open External Posting
                  <ExternalLink size={14} />
                </a>
              ) : (
                <span className="details-empty-text">No link provided</span>
              )}
            </div>

            <div className="details-divider" style={{ margin: '0.4rem 0' }} />

            <div className="info-item">
              <span className="info-label">Last Updated</span>
              <span className="info-value" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                {formatDate(application.updatedAt)}
              </span>
            </div>
          </div>
        </aside>
      </div>

      <ConfirmationModal
        isOpen={showDeleteModal}
        title="Delete Application?"
        message={`This will permanently remove your application for "${application.jobTitle}" at ${application.companyName}. This action cannot be undone.`}
        confirmLabel="Delete Application"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
}
