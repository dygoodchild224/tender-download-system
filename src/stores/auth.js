// src/stores/auth.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { loginRequest, registerRequest, fetchProfile } from '@/services/authService'
import { saveToken, removeToken } from '@/utils/helpers'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(null)

  async function login({ email, password }) {
    const data = await loginRequest({ email, password })
    // data expected to contain { token, user }
    token.value = data.token
    user.value = data.user || { email } // fallback
    if (token.value) saveToken(token.value)
  }

  async function register({ name, email, password }) {
    const data = await registerRequest({ name, email, password })
    token.value = data.token
    user.value = data.user || { name, email }
    if (token.value) saveToken(token.value)
  }

  async function loadProfile() {
    const profile = await fetchProfile()
    user.value = profile
  }

  function logout() {
    user.value = null
    token.value = null
    removeToken()
  }

  return { user, token, login, register, loadProfile, logout }
})
