import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const getStudents=(params) => api.get('/students', { params });
export const getStats= () => api.get('/students/stats');
export const createStudent=(data) => api.post('/students', data);
export const updateStudent=(id, data) => api.put(`/students/${id}`, data);
export const deleteStudent=(id) => api.delete(`/students/${id}`);

export default api;