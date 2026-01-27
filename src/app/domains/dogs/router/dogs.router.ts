import DogCreatePage from "../pages/DogCreatePage.vue"
import DogInfoPage from "../pages/DogInfoPage.vue"
import DogAllPage from "../pages/DogAllPage.vue"

export const dogsRoutes = [
  {
    path: "/dogs",
    component: DogAllPage
  },
  {
    path: "/dogs/create",
    component: DogCreatePage
  },
  {
    path: "/dogs/:id",
    component: DogInfoPage
  }
]
