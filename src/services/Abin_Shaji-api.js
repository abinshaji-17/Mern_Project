import axios from 'axios';

// Base URL configuration
// In development, this uses the proxy configured in package.json
// In production, you should set the actual API URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`🚀 API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.config.url}`, response.data);
    return response.data;
  },
  (error) => {
    console.error('❌ Response Error:', error.response?.data || error.message);
    
    // Handle specific error cases
    if (error.response) {
      // Server responded with error status
      throw new Error(error.response.data.message || 'Server error');
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('No response from server. Please check your connection.');
    } else {
      // Error in request configuration
      throw new Error(error.message || 'Request failed');
    }
  }
);

/**
 * Create a new task
 * @param {Object} taskData - Task data (title, description, status)
 * @returns {Promise<Object>} Created task data
 */
export const createTask = async (taskData) => {
  try {
    const response = await api.post('/api/tasks', taskData);
    return response;
  } catch (error) {
    console.error('Error in createTask:', error);
    throw error;
  }
};

/**
 * Get all tasks
 * @param {string} status - Optional status filter ('Pending' or 'Completed')
 * @returns {Promise<Array>} Array of tasks
 */
export const getAllTasks = async (status = null) => {
  try {
    const url = status ? `/api/tasks?status=${status}` : '/api/tasks';
    const response = await api.get(url);
    return response;
  } catch (error) {
    console.error('Error in getAllTasks:', error);
    throw error;
  }
};

/**
 * Get a single task by ID
 * @param {string} id - Task ID
 * @returns {Promise<Object>} Task data
 */
export const getTaskById = async (id) => {
  try {
    const response = await api.get(`/api/tasks/${id}`);
    return response;
  } catch (error) {
    console.error('Error in getTaskById:', error);
    throw error;
  }
};

/**
 * Update a task
 * @param {string} id - Task ID
 * @param {Object} updates - Updated task data
 * @returns {Promise<Object>} Updated task data
 */
export const updateTask = async (id, updates) => {
  try {
    const response = await api.put(`/api/tasks/${id}`, updates);
    return response;
  } catch (error) {
    console.error('Error in updateTask:', error);
    throw error;
  }
};

/**
 * Delete a task
 * @param {string} id - Task ID
 * @returns {Promise<Object>} Deletion confirmation
 */
export const deleteTask = async (id) => {
  try {
    const response = await api.delete(`/api/tasks/${id}`);
    return response;
  } catch (error) {
    console.error('Error in deleteTask:', error);
    throw error;
  }
};

// Export the axios instance for direct use if needed
export default api;
