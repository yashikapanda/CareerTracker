/**
 * Formats an ISO date string into a clean human-readable date.
 */
export function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Formats a Date or ISO string to YYYY-MM-DD for native <input type="date" />.
 */
export function toDateInputValue(value) {
  if (!value) return new Date().toISOString().slice(0, 10);
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return new Date().toISOString().slice(0, 10);
  return date.toISOString().slice(0, 10);
}

/**
 * Returns a safe external URL or null if the URL protocol is unsafe.
 */
export function getSafeExternalUrl(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Extracts a 1-2 character avatar monogram for a company name.
 */
export function getCompanyInitials(companyName = '') {
  const words = companyName.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'CT';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/**
 * Exports an array of applications to a downloadable CSV file.
 */
export function exportApplicationsToCsv(applications = []) {
  const headers = [
    'Company Name',
    'Job Title',
    'Job Type',
    'Location',
    'Application Date',
    'Status',
    'HR Contact',
    'Job Posting URL',
    'Notes',
  ];

  const escapeCsvCell = (value) => {
    const str = String(value ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = applications.map((app) =>
    [
      app.companyName,
      app.jobTitle,
      app.jobType,
      app.location,
      toDateInputValue(app.applicationDate),
      app.status,
      app.hrContact,
      app.jobPostingUrl,
      app.notes,
    ]
      .map(escapeCsvCell)
      .join(',')
  );

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute(
    'download',
    `careertrack-applications-${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
