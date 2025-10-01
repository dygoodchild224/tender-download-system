// src/composables/useAuth.js
import { computed, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

export function useAuth() {
  const auth = useAuthStore()
  const isAuthenticated = computed(() => !!auth.user)
  const loading = ref(false)
  const error = ref(null)

  async function login(payload) {
    loading.value = true
    error.value = null
    try {
      await auth.login(payload)
    } catch (e) {
      error.value = e.message || 'Login failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  async function register(payload) {
    loading.value = true
    error.value = null
    try {
      await auth.register(payload)
    } catch (e) {
      error.value = e.message || 'Registration failed'
      throw e
    } finally {
      loading.value = false
    }
  }

  function logout() {
    auth.logout()
  }

  return { isAuthenticated, loading, error, login, register, logout, user: computed(() => auth.user) }
}
