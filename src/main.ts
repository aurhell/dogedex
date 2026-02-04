import "./app/assets/main.css"

import { createApp } from "vue"
import { createPinia } from "pinia"

import App from "./App.vue"
import router from "@/app/router"
import { configureDependencies } from "@/core/di/container.config"
import { configureTestDependencies } from "@/core/di/test.config"

// Use test configuration in test mode (set via VITE_APP_MODE=test)
// Otherwise use production configuration
const appMode = import.meta.env.VITE_APP_MODE

if (appMode === "test") {
  // Test mode with in-memory repository
  configureTestDependencies()
} else {
  // Production mode with Supabase repository
  configureDependencies()
}

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount("#app")
