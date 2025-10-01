// src/main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from '@/router'
import App from '@/App.vue'

// global styles
import 'bootstrap/dist/css/bootstrap.min.css'
import '@/assets/styles/main.css'

// create app
const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
