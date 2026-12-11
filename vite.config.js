import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Folder name contains ":" ("UI:UX Project"), which trips Vite's fs.allow check on macOS
    fs: { strict: false },
  },
})
