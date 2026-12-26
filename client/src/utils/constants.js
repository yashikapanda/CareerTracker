export const JOB_TYPES = ['Full-time', 'Internship', 'Part-time'];

export const APPLICATION_STATUSES = [
  'Applied',
  'Shortlisted',
  'Interview',
  'Offered',
  'Rejected',
];

export const STATUS_COLORS = {
  Applied: {
    text: '#1D4ED8',
    bg: '#EFF6FF',
    border: '#BFDBFE',
    chart: '#3B82F6',
  },
  Shortlisted: {
    text: '#6D28D9',
    bg: '#F5F3FF',
    border: '#DDD6FE',
    chart: '#7C3AED',
  },
  Interview: {
    text: '#B45309',
    bg: '#FFFBEB',
    border: '#FDE68A',
    chart: '#F59E0B',
  },
  Offered: {
    text: '#047857',
    bg: '#ECFDF5',
    border: '#A7F3D0',
    chart: '#10B981',
  },
  Rejected: {
    text: '#B91C1C',
    bg: '#FEF2F2',
    border: '#FECACA',
    chart: '#EF4444',
  },
};

export const SORT_OPTIONS = [
  { value: 'applicationDate:desc', label: 'Date: Newest first' },
  { value: 'applicationDate:asc', label: 'Date: Oldest first' },
  { value: 'companyName:asc', label: 'Company: A to Z' },
  { value: 'companyName:desc', label: 'Company: Z to A' },
  { value: 'createdAt:desc', label: 'Recently added' },
];
