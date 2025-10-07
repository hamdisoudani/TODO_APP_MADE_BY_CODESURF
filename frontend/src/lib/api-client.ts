import axios from 'axios'

// Create axios instance with base configuration
export const apiClient = axios.create({
  baseURL: process.env.BACKEND_URL || 'http://backend:3001',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('auth-token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('auth-token')
      window.location.href = '/signin'
    }
    return Promise.reject(error)
  }
)

// API methods for todos
export const todoApi = {
  // Get all todos for current user
  getAll: () => apiClient.get('/todos'),
  
  // Get todo by ID
  getById: (id: string) => apiClient.get(`/todos/${id}`),
  
  // Create new todo
  create: (todo: {
    title: string
    description?: string
    priority?: 'low' | 'medium' | 'high'
    dueDate?: string
  }) => apiClient.post('/todos', todo),
  
  // Update todo
  update: (id: string, todo: {
    title?: string
    description?: string
    priority?: 'low' | 'medium' | 'high'
    status?: 'todo' | 'in-progress' | 'done'
    dueDate?: string
  }) => apiClient.put(`/todos/${id}`, todo),
  
  // Delete todo
  delete: (id: string) => apiClient.delete(`/todos/${id}`),
  
  // Search todos
  search: (query: string) => apiClient.get(`/todos/search?q=${query}`),
}