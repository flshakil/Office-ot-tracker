import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The old app's CSS is kept exactly as written: no minifier rewriting, no syntax lowering.
export default defineConfig({
  plugins: [react()],
  define: { __BUILD_ID__: JSON.stringify(Date.now().toString(36)) },
  build: { cssMinify: false, cssTarget: 'esnext', assetsInlineLimit: 0 },
})
