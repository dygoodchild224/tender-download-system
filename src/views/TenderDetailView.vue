<template>
  <div class="container py-4">
    <button class="btn btn-link mb-3" @click="$router.back()">← Back</button>

    <div v-if="loading">
      <LoadingSpinner />
    </div>

    <div v-else-if="tender">
      <TenderDetails :tender="tender" />
    </div>

    <div v-else>
      <ErrorMessage message="Tender not found." />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTenders } from '@/composables/useTenders'
import TenderDetails from '@/components/tender/TenderDetails.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorMessage from '@/components/common/ErrorMessage.vue'

const route = useRoute()
const id = route.params.id
const { selected, loadTender, loading } = useTenders()

onMounted(() => loadTender(id))
const tender = selected
</script>
