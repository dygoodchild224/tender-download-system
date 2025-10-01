// src/composables/useSearch.js
import { ref, computed } from 'vue'

export function useSearch(itemsRef, key = 'title') {
  const query = ref('')
  const results = computed(() => {
    if (!query.value) return itemsRef.value
    const q = query.value.toLowerCase()
    return itemsRef.value.filter(i => {
      const v = (i[key] || '').toString().toLowerCase()
      const desc = (i.description || '').toString().toLowerCase()
      return v.includes(q) || desc.includes(q)
    })
  })

  return { query, results }
}
