import { APPLICATION_STATUSES, JOB_TYPES } from './constants';

/**
 * Client-side validator mirroring server-side Mongoose validation rules.
 */
export function validateApplicationForm(values) {
  const errors = {};

  if (!values.companyName?.trim()) {
    errors.companyName = 'Company name is required.';
  } else if (values.companyName.trim().length > 120) {
    errors.companyName = 'Company name cannot exceed 120 characters.';
  }

  if (!values.jobTitle?.trim()) {
    errors.jobTitle = 'Job title is required.';
  } else if (values.jobTitle.trim().length > 120) {
    errors.jobTitle = 'Job title cannot exceed 120 characters.';
  }

  if (values.jobType && !JOB_TYPES.includes(values.jobType)) {
    errors.jobType = 'Please select a valid job type.';
  }

  if (values.status && !APPLICATION_STATUSES.includes(values.status)) {
    errors.status = 'Please select a valid application status.';
  }

  if (values.jobPostingUrl?.trim()) {
    try {
      const parsed = new URL(values.jobPostingUrl.trim());
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.jobPostingUrl = 'URL must start with http:// or https://.';
      }
    } catch {
      errors.jobPostingUrl =
        'Enter a valid URL (e.g., https://company.com/careers).';
    }
  }

  if (values.location && values.location.length > 120) {
    errors.location = 'Location cannot exceed 120 characters.';
  }

  if (values.hrContact && values.hrContact.length > 200) {
    errors.hrContact = 'HR contact cannot exceed 200 characters.';
  }

  if (values.jobDescription && values.jobDescription.length > 5000) {
    errors.jobDescription = 'Job description cannot exceed 5000 characters.';
  }

  if (values.notes && values.notes.length > 3000) {
    errors.notes = 'Notes cannot exceed 3000 characters.';
  }

  return errors;
}
