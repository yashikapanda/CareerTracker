import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { createApplication } from '../services/applicationService';
import { useToast } from '../context/ToastContext';
import ApplicationForm from '../components/ApplicationForm';
import ErrorMessage from '../components/ErrorMessage';

export default function AddApplicationPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState([]);

  const handleCreate = async (payload) => {
    setSubmitting(true);
    setError('');
    setFieldErrors([]);
    try {
      const created = await createApplication(payload);
      showToast(
        `Added application for ${created.jobTitle} at ${created.companyName}.`,
        'success'
      );
      navigate(`/applications/${created._id}`);
    } catch (err) {
      setError(err.message || 'Failed to create application.');
      setFieldErrors(err.fieldErrors || []);
      showToast(err.message || 'Failed to create application.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Link to="/applications" className="back-link">
        <ArrowLeft size={16} />
        Back to Applications
      </Link>

      <div className="page-header">
        <div>
          <h1 className="page-title">Add Job Application</h1>
          <p className="page-subtitle">
            Record company details, role information, contacts, and application notes.
          </p>
        </div>
      </div>

      {error ? (
        <ErrorMessage title="Unable to save application" message={error} />
      ) : null}

      <ApplicationForm
        onSubmit={handleCreate}
        submitting={submitting}
        submitLabel="Create Application"
        cancelTo="/applications"
        serverFieldErrors={fieldErrors}
      />
    </div>
  );
}
