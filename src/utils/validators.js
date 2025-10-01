// src/utils/validators.js
export function isEmail(v) {
  if (!v) return false
  return /\S+@\S+\.\S+/.test(v)
}

export function minLength(v, n = 6) {
  return (v || '').length >= n
}
