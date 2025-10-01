<template>
  <form @submit.prevent="login">
    <ErrorMessage :message="error" />
    <div class="mb-3">
      <input v-model="email" type="email" placeholder="Email" class="form-control" />
    </div>
    <div class="mb-3">
      <input v-model="password" type="password" placeholder="Password" class="form-control" />
    </div>
    <button class="btn btn-primary w-100">Login</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import ErrorMessage from '../common/ErrorMessage.vue'
import { useAuthStore } from '@/stores/auth'

const email = ref('')
const password = ref('')
const error = ref('')
const auth = useAuthStore()

async function login() {
  try {
    await auth.login({ email: email.value, password: password.value })
  } catch (e) {
    error.value = e.message
  }
}
</script>
