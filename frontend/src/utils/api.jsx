import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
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
  getAllBooks: () => api.get('/books'),
  
  // Get book by ID
  getBookById: (id) => api.get(`/books/${id}`),
  
  // Get user's books
  getUserBooks: () => api.get('/books/user/my-books'),
  
  // Create book
  createBook: (formData) => api.post('/books', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
  
  // Update book
  updateBook: (id, formData) => api.put(`/books/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
  
  // Delete book
  deleteBook: (id) => api.delete(`/books/${id}`),
};

// Review API calls
export const reviewAPI = {
  // Get reviews for a book
  getBookReviews: (bookId) => api.get(`/reviews/${bookId}`),
  
  // Create review
  createReview: (bookId, reviewData) => api.post(`/reviews/${bookId}`, reviewData),
};

// Auth API calls
export const authAPI = {
  // Login
  login: (credentials) => api.post('/auth/login', credentials),
  
  // Register
  register: (userData) => api.post('/auth/register', userData),
};

export default api;