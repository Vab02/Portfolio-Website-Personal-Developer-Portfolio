import axios from 'axios';

const API_BASE = import.meta.env.VITE_PRIVATE_API_URL || '';

// Keep CSRF token strictly in memory — never in localStorage or sessionStorage.
let csrfToken = null;
let csrfHeaderName = 'X-XSRF-TOKEN';
let onUnauthorizedHandler = null;

export function setUnauthorizedHandler(fn) {
  onUnauthorizedHandler = fn;
}

export const privateClient = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: {
    'X-Requested-With': 'PrivateSpace',
  },
});

export async function ensureCsrfToken(forceRefresh = false) {
  if (csrfToken && !forceRefresh) return csrfToken;
  const { data } = await axios.get(`${API_BASE}/api/private/auth/csrf`, {
    withCredentials: true,
  });
  csrfToken = data.token;
  csrfHeaderName = data.headerName || 'X-XSRF-TOKEN';
  return csrfToken;
}

privateClient.interceptors.request.use(async (config) => {
  const method = (config.method || 'get').toLowerCase();
  if (['post', 'put', 'patch', 'delete'].includes(method)) {
    const token = await ensureCsrfToken();
    config.headers = config.headers || {};
    config.headers[csrfHeaderName] = token;
  }
  return config;
});

privateClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url || '';
    const isAuthCheck = url.includes('/api/private/auth/login') || url.includes('/api/private/auth/status');

    if (status === 401 && !isAuthCheck && onUnauthorizedHandler) {
      csrfToken = null;
      onUnauthorizedHandler();
    }
    if (status === 403) {
      // Clear cached CSRF token so next mutating call refreshes it
      csrfToken = null;
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  status: () => privateClient.get('/api/private/auth/status').then((r) => r.data),
  me: () => privateClient.get('/api/private/auth/me').then((r) => r.data),
  login: async (password) => {
    await ensureCsrfToken(true);
    const { data } = await privateClient.post('/api/private/auth/login', { password });
    // Refresh CSRF token after session rotation on login
    await ensureCsrfToken(true);
    return data;
  },
  logout: async () => {
    await privateClient.post('/api/private/auth/logout');
    csrfToken = null;
  },
  changePassword: (currentPassword, newPassword) =>
    privateClient
      .post('/api/private/auth/change-password', { currentPassword, newPassword })
      .then((r) => r.data),
};

export const dashboardApi = {
  summary: () => privateClient.get('/api/private/dashboard/summary').then((r) => r.data),
};

export const journalApi = {
  list: (q = '') =>
    privateClient.get('/api/private/journal', { params: q ? { q } : {} }).then((r) => r.data),
  get: (id) => privateClient.get(`/api/private/journal/${id}`).then((r) => r.data),
  create: (payload) => privateClient.post('/api/private/journal', payload).then((r) => r.data),
  update: (id, payload) =>
    privateClient.put(`/api/private/journal/${id}`, payload).then((r) => r.data),
  remove: (id) => privateClient.delete(`/api/private/journal/${id}`),
};

export const notesApi = {
  list: (category = '', q = '') =>
    privateClient
      .get('/api/private/notes', {
        params: {
          ...(category ? { category } : {}),
          ...(q ? { q } : {}),
        },
      })
      .then((r) => r.data),
  create: (payload) => privateClient.post('/api/private/notes', payload).then((r) => r.data),
  update: (id, payload) =>
    privateClient.put(`/api/private/notes/${id}`, payload).then((r) => r.data),
  remove: (id) => privateClient.delete(`/api/private/notes/${id}`),
};

export const goalsApi = {
  list: () => privateClient.get('/api/private/goals').then((r) => r.data),
  create: (payload) => privateClient.post('/api/private/goals', payload).then((r) => r.data),
  update: (id, payload) =>
    privateClient.put(`/api/private/goals/${id}`, payload).then((r) => r.data),
  remove: (id) => privateClient.delete(`/api/private/goals/${id}`),
};

export const memoriesApi = {
  list: () => privateClient.get('/api/private/memories').then((r) => r.data),
  create: (payload) => privateClient.post('/api/private/memories', payload).then((r) => r.data),
  update: (id, payload) =>
    privateClient.put(`/api/private/memories/${id}`, payload).then((r) => r.data),
  uploadImage: (id, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return privateClient
      .post(`/api/private/memories/${id}/image`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      .then((r) => r.data);
  },
  imageUrl: (path) => (path ? `${API_BASE}${path}` : null),
  remove: (id) => privateClient.delete(`/api/private/memories/${id}`),
};

export const thoughtsApi = {
  list: () => privateClient.get('/api/private/thoughts').then((r) => r.data),
  create: (payload) => privateClient.post('/api/private/thoughts', payload).then((r) => r.data),
  update: (id, payload) =>
    privateClient.put(`/api/private/thoughts/${id}`, payload).then((r) => r.data),
  remove: (id) => privateClient.delete(`/api/private/thoughts/${id}`),
};
