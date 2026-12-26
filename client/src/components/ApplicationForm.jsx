import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Save } from 'lucide-react';
import { APPLICATION_STATUSES, JOB_TYPES } from '../utils/constants';
import { toDateInputValue } from '../utils/formatters';
import { validateApplicationForm } from '../utils/validators';
import LoadingSpinner from './LoadingSpinner';

const defaultFormState = {
  companyName: '',
  jobTitle: '',
  jobType: 'Full-time',
  location: '',
  applicationDate: toDateInputValue(new Date()),
  status: 'Applied',
  jobPostingUrl: '',
  hrContact: '',
  jobDescription: '',
  notes: '',
};

export default function ApplicationForm({
  initialValues = null,
  onSubmit,
  submitting = false,
  submitLabel = 'Save Application',
  cancelTo = '/applications',
  serverFieldErrors = [],
}) {
  const [values, setValues] = useState(defaultFormState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setValues({
        companyName: initialValues.companyName || '',
        jobTitle: initialValues.jobTitle || '',
        jobType: initialValues.jobType || 'Full-time',
        location: initialValues.location || '',
        applicationDate: toDateInputValue(initialValues.applicationDate),
        status: initialValues.status || 'Applied',
        jobPostingUrl: initialValues.jobPostingUrl || '',
        hrContact: initialValues.hrContact || '',
        jobDescription: initialValues.jobDescription || '',
        notes: initialValues.notes || '',
      });
    }
  }, [initialValues]);

  useEffect(() => {
    if (serverFieldErrors?.length > 0) {
      const mapped = {};
      for (const err of serverFieldErrors) {
        if (err.field && err.message) {
          mapped[err.field] = err.message;
        }
      }
      setErrors((prev) => ({ ...prev, ...mapped }));
    }
  }, [serverFieldErrors]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateApplicationForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      companyName: values.companyName.trim(),
      jobTitle: values.jobTitle.trim(),
      jobType: values.jobType,
      location: values.location.trim(),
      applicationDate: values.applicationDate,
      status: values.status,
      jobPostingUrl: values.jobPostingUrl.trim(),
      hrContact: values.hrContact.trim(),
      jobDescription: values.jobDescription.trim(),
      notes: values.notes.trim(),
    });
  };

  return (
    <form className="card card-padding" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="companyName" className="form-label">
            Company Name<span className="required-mark">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            className={`form-input ${errors.companyName ? 'input-error' : ''}`}
            placeholder="e.g., Stripe, Atlassian, Frigga"
            value={values.companyName}
            onChange={handleChange}
            maxLength={120}
            required
          />
          {errors.companyName ? (
            <span className="field-error">{errors.companyName}</span>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="jobTitle" className="form-label">
            Job Title<span className="required-mark">*</span>
          </label>
          <input
            id="jobTitle"
            name="jobTitle"
            type="text"
            className={`form-input ${errors.jobTitle ? 'input-error' : ''}`}
            placeholder="e.g., MERN Stack Developer"
            value={values.jobTitle}
            onChange={handleChange}
            maxLength={120}
            required
          />
          {errors.jobTitle ? (
            <span className="field-error">{errors.jobTitle}</span>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="jobType" className="form-label">
            Job Type
          </label>
          <select
            id="jobType"
            name="jobType"
            className={`form-select ${errors.jobType ? 'input-error' : ''}`}
            value={values.jobType}
            onChange={handleChange}
          >
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.jobType ? (
            <span className="field-error">{errors.jobType}</span>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="status" className="form-label">
            Application Status
          </label>
          <select
            id="status"
            name="status"
            className={`form-select ${errors.status ? 'input-error' : ''}`}
            value={values.status}
            onChange={handleChange}
          >
            {APPLICATION_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          {errors.status ? (
            <span className="field-error">{errors.status}</span>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="location" className="form-label">
            Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className={`form-input ${errors.location ? 'input-error' : ''}`}
            placeholder="e.g., Bengaluru, India (Remote)"
            value={values.location}
            onChange={handleChange}
            maxLength={120}
          />
          {errors.location ? (
            <span className="field-error">{errors.location}</span>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="applicationDate" className="form-label">
            Application Date
          </label>
          <input
            id="applicationDate"
            name="applicationDate"
            type="date"
            className="form-input"
            value={values.applicationDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="jobPostingUrl" className="form-label">
            Job Posting URL
          </label>
          <input
            id="jobPostingUrl"
            name="jobPostingUrl"
            type="url"
            className={`form-input ${errors.jobPostingUrl ? 'input-error' : ''}`}
            placeholder="https://company.com/careers/job-id"
            value={values.jobPostingUrl}
            onChange={handleChange}
            maxLength={500}
          />
          {errors.jobPostingUrl ? (
            <span className="field-error">{errors.jobPostingUrl}</span>
          ) : (
            <span className="field-hint">Optional link starting with https://</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="hrContact" className="form-label">
            HR Contact
          </label>
          <input
            id="hrContact"
            name="hrContact"
            type="text"
            className={`form-input ${errors.hrContact ? 'input-error' : ''}`}
            placeholder="e.g., Jane Doe (jane@company.com)"
            value={values.hrContact}
            onChange={handleChange}
            maxLength={200}
          />
          {errors.hrContact ? (
            <span className="field-error">{errors.hrContact}</span>
          ) : null}
        </div>

        <div className="form-group full-width">
          <label htmlFor="jobDescription" className="form-label">
            Job Description
          </label>
          <textarea
            id="jobDescription"
            name="jobDescription"
            className={`form-textarea ${errors.jobDescription ? 'input-error' : ''}`}
            placeholder="Paste key responsibilities, tech stack, or role highlights..."
            value={values.jobDescription}
            onChange={handleChange}
            maxLength={5000}
          />
          {errors.jobDescription ? (
            <span className="field-error">{errors.jobDescription}</span>
          ) : null}
        </div>

        <div className="form-group full-width">
          <label htmlFor="notes" className="form-label">
            Notes &amp; Follow-ups
          </label>
          <textarea
            id="notes"
            name="notes"
            className={`form-textarea ${errors.notes ? 'input-error' : ''}`}
            placeholder="Track referral details, interview rounds, feedback, or next actions..."
            value={values.notes}
            onChange={handleChange}
            maxLength={3000}
          />
          {errors.notes ? (
            <span className="field-error">{errors.notes}</span>
          ) : null}
        </div>
      </div>

      <div className="form-actions">
        <Link to={cancelTo} className="btn btn-secondary">
          Cancel
        </Link>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? (
            <>
              <LoadingSpinner small label="Saving" />
              Saving...
            </>
          ) : (
            <>
              <Save size={16} />
              {submitLabel}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
