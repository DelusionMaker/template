import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import glsl from 'vite-plugin-glsl'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    glsl(),
    visualizer({
      filename: 'bundle-analysis.html',
      open: true,
    }),
  ],
  optimizeDeps: {
    include: ['three', 'react-three-fiber', 'drei'],
  },
})
