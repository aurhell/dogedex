import "./app/assets/main.css"

import { createApp } from "vue"
import { createPinia } from "pinia"

import App from "./App.vue"
import router from "@/app/router"
import { configureDependencies } from "@/core/di/container.config"

// Configure dependencies for production
configureDependencies()

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount("#app")
