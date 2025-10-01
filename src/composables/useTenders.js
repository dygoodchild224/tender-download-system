// src/composables/useTenders.js
import { ref } from 'vue'
import { useTendersStore } from '@/stores/tenders'

export function useTenders() {
  const tendersStore = useTendersStore()
  const loading = ref(false)
  const error = ref(null)

  // Load all tenders
  async function loadTenders() {
    loading.value = true
    error.value = null
    try {
      await tendersStore.fetchAll()
    } catch (e) {
      error.value = e.message || 'Could not load tenders'
    } finally {
      loading.value = false
    }
  }

  // Load a single tender by ID
  async function loadTender(id) {
    loading.value = true
    error.value = null
    try {
      await tendersStore.fetchById(id)
    } catch (e) {
      error.value = e.message || 'Could not load tender'
    } finally {
      loading.value = false
    }
  }

  return {
    tenders: tendersStore.tenders,   // list of tenders
    selected: tendersStore.selected, // single tender
    loading,
    error,
    loadTenders,
    loadTender
  }
}
