import axios from 'axios';

// API base URL - change this based on your backend URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000, // 60 second timeout for AI generation
});

// Request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle different error types
    if (error.response) {
      // Server responded with error status
      console.error('API Error Response:', error.response.data);
      return Promise.reject({
        type: 'API_ERROR',
        message: error.response.data.message || 'An error occurred',
        status: error.response.status,
        errors: error.response.data.errors,
      });
    } else if (error.request) {
      // Request made but no response
      console.error('API No Response:', error.request);
      return Promise.reject({
        type: 'NETWORK_ERROR',
        message: 'No response from server. Please check your connection.',
      });
    } else {
      // Error in setting up request
      console.error('API Request Error:', error.message);
      return Promise.reject({
        type: 'REQUEST_ERROR',
        message: error.message,
      });
    }
  }
);

/**
 * Roadmap API Service
 * Handles all roadmap-related API calls
 */
export const roadmapApi = {
  /**
   * Generate a new roadmap
   * @param {Object} data - Roadmap generation data
   * @param {string} data.topic - Learning topic
   * @param {string} data.level - Skill level (Beginner/Intermediate/Advanced)
   * @param {string} data.goal - Learning goal
   * @param {string} [data.userId] - Optional user ID
   */
  generate: async (data) => {
    const response = await apiClient.post('/roadmap/generate', data);
    return response.data;
  },

  /**
   * Get all roadmaps for a user
   * @param {string} userId - User ID
   */
  getUserRoadmaps: async (userId = 'anonymous') => {
    const response = await apiClient.get('/roadmap', {
      params: { userId },
    });
    return response.data;
  },

  /**
   * Get a single roadmap by ID
   * @param {string} id - Roadmap ID
   */
  getById: async (id) => {
    const response = await apiClient.get(`/roadmap/${id}`);
    return response.data;
  },

  /**
   * Delete a roadmap
   * @param {string} id - Roadmap ID
   */
  delete: async (id) => {
    const response = await apiClient.delete(`/roadmap/${id}`);
    return response.data;
  },
};

/**
 * Health check API
 */
export const healthApi = {
  check: async () => {
    const response = await apiClient.get('/health');
    return response.data;
  },
};

export default apiClient;
