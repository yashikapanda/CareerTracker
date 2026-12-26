import { useCallback, useEffect, useState } from 'react';
import { fetchApplications } from '../services/applicationService';

/**
 * Fetches and manages job applications from the backend API
 * with live search, filtering, and sorting parameters.
 */
export function useApplications(filters) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchApplications(filters);
      setApplications(data);
    } catch (err) {
      setError(err.message || 'Failed to load applications.');
    } finally {
      setLoading(false);
    }
  }, [
    filters.search,
    filters.status,
    filters.jobType,
    filters.sortBy,
    filters.order,
  ]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  return {
    applications,
    setApplications,
    loading,
    error,
    refetch: loadApplications,
  };
}
