<template>
  <div class="row g-3">
    <div v-for="t in tenders" :key="t.id" class="col-md-4">
      <TenderCard :tender="t" />
    </div>
  </div>
</template>

<script setup>
import TenderCard from './TenderCard.vue'
defineProps({ tenders: Array })
</script>
