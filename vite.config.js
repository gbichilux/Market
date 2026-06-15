import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})

import { VitePWA } from 'vite-plugin-pwa'

export default {
  plugins: [react(), VitePWA({ registerType: 'autoUpdate' })]
}