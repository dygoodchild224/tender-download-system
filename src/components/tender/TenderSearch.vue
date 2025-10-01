<template>
  <div class="mb-3">
    <input
      v-model="query"
      type="text"
      class="form-control"
      placeholder="Search tenders..."
      @input="$emit('search', query)"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
const query = ref('')
</script>
