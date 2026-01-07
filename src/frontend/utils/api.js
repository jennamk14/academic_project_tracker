import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5050/api';

// Projects
export const projectsApi = {
  getAll: () => axios.get(`${API_BASE_URL}/projects`),
  getById: (id) => axios.get(`${API_BASE_URL}/projects/${id}`),
  create: (data) => axios.post(`${API_BASE_URL}/projects`, data),
  update: (id, data) => axios.put(`${API_BASE_URL}/projects/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE_URL}/projects/${id}`)
};

// Tasks
export const tasksApi = {
  getByProject: (projectId, filters) =>
    axios.get(`${API_BASE_URL}/tasks/project/${projectId}`, { params: filters }),
  getById: (id) => axios.get(`${API_BASE_URL}/tasks/${id}`),
  create: (data) => axios.post(`${API_BASE_URL}/tasks`, data),
  update: (id, data) => axios.put(`${API_BASE_URL}/tasks/${id}`, data),
  updateStatus: (id, status) => axios.patch(`${API_BASE_URL}/tasks/${id}/status`, { status }),
  archive: (id) => axios.patch(`${API_BASE_URL}/tasks/${id}/archive`),
  unarchive: (id) => axios.patch(`${API_BASE_URL}/tasks/${id}/unarchive`),
  delete: (id) => axios.delete(`${API_BASE_URL}/tasks/${id}`)
};

// Attachments
export const attachmentsApi = {
  getByTask: (taskId) => axios.get(`${API_BASE_URL}/attachments/task/${taskId}`),
  upload: (taskId, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return axios.post(`${API_BASE_URL}/attachments/task/${taskId}/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  delete: (attachmentId) => axios.delete(`${API_BASE_URL}/attachments/${attachmentId}`),
  download: (attachmentId) => window.open(`${API_BASE_URL}/attachments/${attachmentId}/download`)
};

// Conferences
export const conferencesApi = {
  getAll: () => axios.get(`${API_BASE_URL}/conferences`),
  getUpcoming: (daysAhead = 90) => 
    axios.get(`${API_BASE_URL}/conferences/upcoming`, { params: { daysAhead } }),
  getById: (id) => axios.get(`${API_BASE_URL}/conferences/${id}`),
  create: (data) => axios.post(`${API_BASE_URL}/conferences`, data),
  update: (id, data) => axios.put(`${API_BASE_URL}/conferences/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE_URL}/conferences/${id}`)
};

// Checklist Items
export const checklistApi = {
  getByTask: (taskId) => axios.get(`${API_BASE_URL}/checklist/task/${taskId}`),
  create: (data) => axios.post(`${API_BASE_URL}/checklist`, data),
  update: (id, data) => axios.put(`${API_BASE_URL}/checklist/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE_URL}/checklist/${id}`)
};

// Tags
export const tagsApi = {
  getAll: () => axios.get(`${API_BASE_URL}/tags`),
  getByTask: (taskId) => axios.get(`${API_BASE_URL}/tags/task/${taskId}`),
  create: (data) => axios.post(`${API_BASE_URL}/tags`, data),
  update: (id, data) => axios.put(`${API_BASE_URL}/tags/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE_URL}/tags/${id}`),
  addToTask: (taskId, tagId) => axios.post(`${API_BASE_URL}/tags/task/${taskId}/add/${tagId}`),
  removeFromTask: (taskId, tagId) => axios.delete(`${API_BASE_URL}/tags/task/${taskId}/remove/${tagId}`),
  setTaskTags: (taskId, tagIds) => axios.post(`${API_BASE_URL}/tags/task/${taskId}`, { tagIds })
};

// Goals
export const goalsApi = {
  getAll: (params) => axios.get(`${API_BASE_URL}/goals`, { params }),
  getById: (id) => axios.get(`${API_BASE_URL}/goals/${id}`),
  create: (data) => axios.post(`${API_BASE_URL}/goals`, data),
  update: (id, data) => axios.put(`${API_BASE_URL}/goals/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE_URL}/goals/${id}`),
  addTask: (goalId, taskId) => axios.post(`${API_BASE_URL}/goals/${goalId}/tasks/${taskId}`),
  removeTask: (goalId, taskId) => axios.delete(`${API_BASE_URL}/goals/${goalId}/tasks/${taskId}`),
  addProject: (goalId, projectId) => axios.post(`${API_BASE_URL}/goals/${goalId}/projects/${projectId}`),
  removeProject: (goalId, projectId) => axios.delete(`${API_BASE_URL}/goals/${goalId}/projects/${projectId}`)
};
