import { fileURLToPath } from "node:url"
import path from "node:path"
import { defineConfig, configDefaults } from "vitest/config"

export default
defineConfig({
  test: {
    environment: "jsdom",
    exclude: [...configDefaults.exclude, "e2e/**"],
    root: fileURLToPath(new URL("./", import.meta.url)),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
