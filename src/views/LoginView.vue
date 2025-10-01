<template>
  <div class="container py-4" style="max-width:420px">
    <h3 class="mb-3">Login</h3>
    <LoginForm />
    <div class="mt-3 text-center">
      <router-link to="/register">Don't have an account? Register</router-link>
    </div>
  </div>
</template>

<script setup>
import LoginForm from '@/components/auth/LoginForm.vue'
</script>
