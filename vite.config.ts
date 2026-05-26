import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    watch: {
      ignored: [
        // vscode incluir a pasta automaticamente para trabalhar com IA para evitar re-render durante desenvolvimento deve ser excluido da validação
        "**/.refact/**",
      ],
    },
  },
})
