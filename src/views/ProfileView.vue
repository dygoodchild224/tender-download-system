<template>
  <div class="container py-4">
    <h2>Profile</h2>
    <div v-if="user">
      <p><strong>Name:</strong> {{ user.name || 'N/A' }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
      <button class="btn btn-danger" @click="logout">Logout</button>
    </div>
    <div v-else>
      <p class="text-muted">No profile loaded.</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

onMounted(async () => {
  // eslint-disable-next-line no-unused-vars
  try { await auth.loadProfile() } catch (e) { /* ignore */ }
})

function logout() {
  auth.logout()
  router.push({ name: 'home' })
}

const user = auth.user
</script>
