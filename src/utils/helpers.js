// src/utils/helpers.js
import { TENDER_STATUS } from './constants'

/**
 * Format a date into a readable string
 */
export function formatDate(date) {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

/**
 * Format an amount into currency
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount)
}

/**
 * Get badge classes for tender status
 */
export function getTenderStatusClass(status) {
  const classes = {
    [TENDER_STATUS.OPEN]: 'badge bg-success',
    [TENDER_STATUS.CLOSED]: 'badge bg-secondary',
    [TENDER_STATUS.PENDING]: 'badge bg-warning',
    [TENDER_STATUS.AWARDED]: 'badge bg-primary'
  }
  return classes[status] || 'badge bg-secondary'
}

/**
 * AUTH HELPERS
 * Manage token in localStorage
 */
export function saveToken(token) {
  localStorage.setItem('auth_token', token)
}

export function removeToken() {
  localStorage.removeItem('auth_token')
}

export function getToken() {
  return localStorage.getItem('auth_token')
}
