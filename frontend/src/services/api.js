// const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000/api';

// async function request(path, method = 'GET', body = null, needsAuth = true) {
//   const headers = {};
//   if (body && !(body instanceof FormData)) headers['Content-Type'] = 'application/json';
//   const token = localStorage.getItem('token');
//   if (needsAuth && token) headers['Authorization'] = `Bearer ${token}`;

//   const res = await fetch(`${API_BASE}${path}`, {
//     method,
//     headers,
//     body: body && !(body instanceof FormData) ? JSON.stringify(body) : body,
//   });

//   const text = await res.text();
//   let data;
//   try { data = JSON.parse(text); } catch { data = text; }

//   if (!res.ok) {
//     const err = new Error(data?.message || 'Request failed');
//     err.status = res.status;
//     err.data = data;
//     throw err;
//   }
//   return data;
// }

// export const api = {
//   get: (path) => request(path, 'GET'),
//   post: (path, body, needsAuth = true) => request(path, 'POST', body, needsAuth),
// };
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function for making API requests
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  // Add auth token if available
  const token = localStorage.getItem('authToken');
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Auth API
export const authAPI = {
  login: (email, password) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (userData) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  logout: () => {
    localStorage.removeItem('authToken');
  },
};

// ECG API
export const ecgAPI = {
  analyzeECG: (formData) =>
    apiRequest('/ecg/analyze', {
      method: 'POST',
      headers: {}, // Let browser set Content-Type for FormData
      body: formData,
    }),

  getHistory: () =>
    apiRequest('/ecg/history'),

  getById: (id) =>
    apiRequest(`/ecg/${id}`),
};

// Patient API
export const patientAPI = {
  getAll: () =>
    apiRequest('/patients'),

  getById: (id) =>
    apiRequest(`/patients/${id}`),

  create: (patientData) =>
    apiRequest('/patients', {
      method: 'POST',
      body: JSON.stringify(patientData),
    }),

  update: (id, patientData) =>
    apiRequest(`/patients/${id}`, {
      method: 'PUT',
      body: JSON.stringify(patientData),
    }),

  delete: (id) =>
    apiRequest(`/patients/${id}`, {
      method: 'DELETE',
    }),

  getHistory: (id) =>
    apiRequest(`/patients/${id}/history`),
};

export default {
  auth: authAPI,
  ecg: ecgAPI,
  patient: patientAPI,
};
