import api from './api';

export async function checkHealth() {
  const { data } = await api.get('/health');
  return data;
}

export async function fetchApplicationStats() {
  const { data } = await api.get('/applications/stats');
  return data.data;
}

export async function fetchApplications(params = {}) {
  const cleanParams = {};
  if (params.search?.trim()) cleanParams.search = params.search.trim();
  if (params.status && params.status !== 'All') cleanParams.status = params.status;
  if (params.jobType && params.jobType !== 'All') cleanParams.jobType = params.jobType;
  if (params.sortBy) cleanParams.sortBy = params.sortBy;
  if (params.order) cleanParams.order = params.order;

  const { data } = await api.get('/applications', { params: cleanParams });
  return data.data;
}

export async function fetchApplicationById(id) {
  const { data } = await api.get(`/applications/${id}`);
  return data.data;
}

export async function createApplication(payload) {
  const { data } = await api.post('/applications', payload);
  return data.data;
}

export async function updateApplication(id, payload) {
  const { data } = await api.put(`/applications/${id}`, payload);
  return data.data;
}

export async function deleteApplication(id) {
  const { data } = await api.delete(`/applications/${id}`);
  return data.data;
}
