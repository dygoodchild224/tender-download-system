// src/services/authService.js
import api from './api'

export async function loginRequest({ email, password }) {
  // fake fallback if no backend: simulate response
  // Remove fallback when you have a real backend
  try {
    const res = await api.post('/auth/login', { email, password })
    return res.data
  } catch (err) {
    if (err.response) throw new Error(err.response.data.message || 'Login failed')
    throw new Error('Network error')
  }
}

export async function registerRequest({ name, email, password }) {
  try {
    const res = await api.post('/auth/register', { name, email, password })
    return res.data
  } catch (err) {
    if (err.response) throw new Error(err.response.data.message || 'Registration failed')
    throw new Error('Network error')
  }
}

export async function fetchProfile() {
  try {
    const res = await api.get('/auth/profile')
    return res.data
  } catch (err) {
    throw new Error('Failed to fetch profile')
  }
}
