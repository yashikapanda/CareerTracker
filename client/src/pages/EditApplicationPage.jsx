import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  fetchApplicationById,
  updateApplication,
} from '../services/applicationService';
import { useToast } from '../context/ToastContext';
import ApplicationForm from '../components/ApplicationForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function EditApplicationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [fieldErrors, setFieldErrors] = useState([]);

  const loadApplication = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await fetchApplicationById(id);
      setApplication(data);
    } catch (err) {
      setLoadError(err.message || 'Unable to load application.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadApplication();
  }, [loadApplication]);

  const handleUpdate = async (payload) => {
    setSubmitting(true);
    setSubmitError('');
    setFieldErrors([]);
    try {
      const updated = await updateApplication(id, payload);
      showToast(
        `Updated application for ${updated.companyName}.`,
        'success'
      );
      navigate(`/applications/${updated._id}`);
    } catch (err) {
      setSubmitError(err.message || 'Failed to update application.');
      setFieldErrors(err.fieldErrors || []);
      showToast(err.message || 'Failed to update application.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Link to={`/applications/${id}`} className="back-link">
        <ArrowLeft size={16} />
        Back to Application Details
      </Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Application</h1>
          <p className="page-subtitle">
            Update job details, interview progress, contact info, or notes.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="card">
          <LoadingSpinner label="Loading application details..." />
        </div>
      ) : loadError ? (
        <ErrorMessage
          title="Could not load application"
          message={loadError}
          onRetry={loadApplication}
        />
      ) : (
        <>
          {submitError ? (
            <ErrorMessage title="Unable to save changes" message={submitError} />
          ) : null}

          <ApplicationForm
            initialValues={application}
            onSubmit={handleUpdate}
            submitting={submitting}
            submitLabel="Save Changes"
            cancelTo={`/applications/${id}`}
            serverFieldErrors={fieldErrors}
          />
        </>
      )}
    </div>
  );
}
