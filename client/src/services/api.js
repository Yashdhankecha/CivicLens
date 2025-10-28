import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add a request interceptor to include token in headers
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth endpoints
export const register = (userData) => api.post('/auth/register', userData);
export const login = (userData) => api.post('/auth/login', userData);

// Road endpoints
export const getRoads = () => api.get('/roads');
export const getRoadById = (id) => api.get(`/roads/${id}`);
export const createRoad = (roadData) => api.post('/roads', roadData);
export const updateRoad = (id, roadData) => api.put(`/roads/${id}`, roadData);
export const deleteRoad = (id) => api.delete(`/roads/${id}`);

// Contractor endpoints
export const getContractors = () => api.get('/contractors');
export const getContractorById = (id) => api.get(`/contractors/${id}`);
export const createContractor = (contractorData) => api.post('/contractors', contractorData);
export const updateContractor = (id, contractorData) => api.put(`/contractors/${id}`, contractorData);
export const deleteContractor = (id) => api.delete(`/contractors/${id}`);

// Report endpoints
export const createRoadReport = (roadId, reportData) => api.post(`/reports/road/${roadId}`, reportData);
export const createContractorReport = (contractorId, reportData) => api.post(`/reports/contractor/${contractorId}`, reportData);
export const getReportsByReference = (type, id) => api.get(`/reports/${type}/${id}`);
export const verifyReport = (id) => api.put(`/reports/${id}/verify`);

// Admin endpoints
export const getDashboardStats = () => api.get('/admin/stats');
export const getUsers = () => api.get('/admin/users');
export const deleteUser = (id) => api.delete(`/admin/users/${id}`);

export default api;