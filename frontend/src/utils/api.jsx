import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL;

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Book API calls
export const bookAPI = {
  // Get all books
  getAllBooks: () => api.get('/api/books'),
  
  // Get book by ID
  getBookById: (id) => api.get(`/api/books/${id}`),
  
  // Get user's books
  getUserBooks: () => api.get('/api/books/user/my-books'),
  
  // Create book
  createBook: (formData) => api.post('/api/books', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
  
  // Update book
  updateBook: (id, formData) => api.put(`/api/books/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
  
  // Delete book
  deleteBook: (id) => api.delete(`/api/books/${id}`),
};

// Review API calls
export const reviewAPI = {
  // Get reviews for a book
  getBookReviews: (bookId) => api.get(`/api/reviews/${bookId}`),
  
  // Create review
  createReview: (bookId, reviewData) => api.post(`/api/reviews/${bookId}`, reviewData),
};

// Auth API calls
export const authAPI = {
  // Login
  login: (credentials) => api.post('/api/auth/login', credentials),
  
  // Register
  register: (userData) => api.post('/api/auth/register', userData),
};

export default api;
