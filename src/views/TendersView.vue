<template>
  <div class="container py-4">
    <h1 class="mb-4">Available Tenders</h1>

    <div v-if="loading" class="text-center py-5">
      <LoadingSpinner message="Loading tenders..." />
    </div>

    <div v-else-if="error">
      <ErrorMessage :message="error" :show-retry="true" @retry="loadTenders" />
    </div>

    <div v-else-if="!tenders || tenders.length === 0" class="alert alert-info">
      No tenders available at the moment.
    </div>

    <div v-else class="row g-4">
      <div v-for="tender in tenders" :key="tender.id" class="col-md-6 col-lg-4">
        <TenderCard :tender="tender" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, watch } from 'vue'
import TenderCard from '@/components/tender/TenderCard.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorMessage from '@/components/common/ErrorMessage.vue'
import { useTenders } from '@/composables/useTenders'

const { tenders, loading, error, loadTenders } = useTenders()

onMounted(async () => {
  console.log('=== TendersView Mounted ===')
  console.log('Initial tenders:', tenders.value)
  console.log('Loading state:', loading.value)

  await loadTenders()

  console.log('After loadTenders:')
  console.log('- Tenders:', tenders.value)
  console.log('- Tenders length:', tenders.value?.length)
  console.log('- Error:', error.value)
})

// Watch tenders for changes
watch(tenders, (newVal) => {
  console.log('Tenders changed:', newVal)
  console.log('Length:', newVal?.length)
}, { deep: true, immediate: true })
</script>

<style scoped>
h1 {
  color: #2c3e50;
  font-weight: 600;
}
</style>
