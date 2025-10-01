// src/services/api.js
import axios from 'axios'
import { getToken } from '@/utils/helpers'

const api = axios.create({
  baseURL: '/api', // change to actual backend URL when available
  timeout: 10000,
})

// Attach token if present
api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
}, (error) => Promise.reject(error))

export default api
