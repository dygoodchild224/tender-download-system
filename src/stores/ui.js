// src/stores/ui.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const loading = ref(false)
  const error = ref(null)

  function setLoading(val) { loading.value = val }
  function setError(msg) { error.value = msg }

  return { loading, error, setLoading, setError }
})
