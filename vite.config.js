import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: 'https://funerariasanmartin.com.mx',
  plugins: [react()],
  //assetsInclude: ["**/*.html"]
})
