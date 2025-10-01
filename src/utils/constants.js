// src/utils/constants.js

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export const TENDER_STATUS = {
  OPEN: 'open',
  CLOSED: 'closed',
  PENDING: 'pending',
  AWARDED: 'awarded'
}

export const TENDER_CATEGORIES = {
  CONSTRUCTION: 'Construction',
  IT: 'IT',
  HEALTHCARE: 'Healthcare',
  EDUCATION: 'Education',
  AGRICULTURE: 'Agriculture',
  TRANSPORTATION: 'Transportation'
}

export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  VENDOR: 'vendor'
}

// Add more constants as needed
