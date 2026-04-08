import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // Important: This matches your repository name on GitHub
  base: '/fitness-tracker/', 
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: "Fitness Tracker",
        short_name: "Fitness",
        start_url: ".",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#000000",
        icons: [] // Reminder: Add icons here later for mobile install!
      }
    })
  ]
})