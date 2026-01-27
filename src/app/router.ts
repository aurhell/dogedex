import { createRouter, createWebHistory } from "vue-router"
import HomeView from "../pages/HomePage.vue"
import { dogsRoutes } from "@/app/domains/dogs/router/dogs.router"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    ...dogsRoutes,
  ],
})

export default router
