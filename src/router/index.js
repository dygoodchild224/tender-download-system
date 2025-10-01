import { createRouter, createWebHistory } from "vue-router"

// Import views
import HomeView from "@/views/HomeView.vue"
import TendersView from "@/views/TendersView.vue"
import TenderDetailView from "@/views/TenderDetailView.vue"
import LoginView from "@/views/LoginView.vue"
import ProfileView from "@/views/ProfileView.vue"

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/tenders",
    name: "tenders",
    component: TendersView,
  },
  {
    path: "/tenders/:id",
    name: "tender-detail",
    component: TenderDetailView,
    props: true, // allows us to use :id as a prop inside the view
  },
  {
    path: "/login",
    name: "login",
    component: LoginView,
  },
  {
    path: "/profile",
    name: "profile",
    component: ProfileView,
    meta: { requiresAuth: true }, // add auth guard
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL), // base path from Vite
  routes,
})

// ✅ Example: simple navigation guard for protected routes
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem("token") // replace with Pinia if needed
  if (to.meta.requiresAuth && !isAuthenticated) {
    next("/login")
  } else {
    next()
  }
})

export default router
