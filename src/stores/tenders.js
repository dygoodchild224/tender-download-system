// src/stores/tenders.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchTenders, fetchTenderById } from '@/services/tenderService'

export const useTendersStore = defineStore('tenders', () => {
  const tenders = ref([])
  const selected = ref(null)

  // Fetch all tenders
  async function fetchAll() {
    try {
      const data = await fetchTenders()
      tenders.value = data
    } catch (e) {
      console.error('Error fetching tenders:', e)
      // fallback dummy data
      tenders.value = [
        { id: 1, title: 'Construction of New Office', deadline: '2025-12-01' },
        { id: 2, title: 'IT Equipment Supply', deadline: '2025-12-15' },
        { id: 3, title: 'Road Maintenance', deadline: '2025-12-20' },
      ]
    }
  }

  // Fetch a single tender by ID
  async function fetchById(id) {
    try {
      const tender = await fetchTenderById(id)
      selected.value = tender
    } catch (e) {
      console.error(`Error fetching tender with ID ${id}:`, e)
      // fallback: look up in dummy data
      selected.value = tenders.value.find(t => t.id == id) || null
    }
  }

  return { tenders, selected, fetchAll, fetchById }
})
