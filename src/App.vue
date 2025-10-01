<template>
  <div id="app" class="d-flex flex-column min-vh-100">
    <!-- Background overlay -->
    <div class="background-overlay"></div>

    <!-- Header (Navbar) -->
    <AppHeader />

    <!-- Main content -->
    <main class="flex-grow-1 main-content">
      <router-view />
    </main>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from '@/components/common/AppHeader.vue'
import AppFooter from '@/components/common/AppFooter.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

/* Background image */
#app::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80');
  /* Or use your local image: url('/images/background.jpg') */
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  z-index: -2;
}

.background-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.92);
  z-index: -1;
}

.main-content {
  flex: 1;
  position: relative;
  z-index: 1;
  padding-top: 1rem;
  padding-bottom: 1rem;
}
</style>
