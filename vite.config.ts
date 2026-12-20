import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' — сборка работает и в корне домена, и в подпапке (GitHub Pages и т.п.)
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })
