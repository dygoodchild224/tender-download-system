<template>
  <div class="error-message">
    <div class="alert alert-danger" role="alert">
      <i class="bi bi-exclamation-triangle-fill me-2"></i>
      <strong>Error:</strong> {{ message }}
    </div>
    <button v-if="showRetry" class="btn btn-primary" @click="$emit('retry')">
      Try Again
    </button>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: 'Something went wrong. Please try again.'
  },
  showRetry: {
    type: Boolean,
    default: false
  }
})

defineEmits(['retry'])
</script>

<style scoped>
.error-message {
  padding: 2rem;
  text-align: center;
}

.alert {
  display: inline-flex;
  align-items: center;
  margin-bottom: 1rem;
}
</style>