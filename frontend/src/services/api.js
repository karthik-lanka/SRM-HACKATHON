import axios from 'axios';

// Get base URL from environment, default to localhost:8000
const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const routeService = {
  calculateRoute: async (data) => {
    try {
      const response = await api.post('/route/calculate', data);
      return response.data;
    } catch (error) {
      console.error('Error calculating route:', error);
      throw error;
    }
  },
  getHistory: async () => {
    try {
      const response = await api.get('/route/history');
      return response.data;
    } catch (error) {
      console.error('Error fetching route history:', error);
      throw error;
    }
  }
};

export const riskService = {
  getCurrentRisks: async () => {
    try {
      const response = await api.get('/risk/current');
      return response.data;
    } catch (error) {
      console.error('Error fetching current risks:', error);
      throw error;
    }
  }
};

export const aiService = {
  analyzeRoute: async (data) => {
    try {
      const response = await api.post('/ai/analyze', data);
      return response.data;
    } catch (error) {
      console.error('Error analyzing route:', error);
      throw error;
    }
  }
};

export default api;
