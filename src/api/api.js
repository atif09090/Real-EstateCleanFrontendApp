import axios from 'axios';

const API_BASE_URL = "https://leopard-massive-treefrog.ngrok-free.app/api";


const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
  withCredentials: false,
});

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

// Auth API calls
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

// Properties API calls
export const propertiesAPI = {
  getAllProperties: () => api.get('/properties/get-all-properties'),
  getPropertyById: (id) => api.get(`/properties/get-property-by-id`, { params: { id } }),
  getPropertiesByFilters: (filters) => api.post('/properties/get-property-by-filters', filters),
  createProperty: (propertyData) => api.post('/properties/create-property', propertyData),
};

// Favorites API calls
export const favoritesAPI = {
  getFavorites: () => api.get('/favorites'),
  toggleFavorite: (propertyId) => api.post(`/favorites/${propertyId}`),
};

export default api;
