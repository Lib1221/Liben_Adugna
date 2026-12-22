import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Vercel serves the site from the domain root. GitHub Pages serves it from /<repo>/, so its
// workflow sets SITE_BASE and SITE_ORIGIN.
const base = (process.env.SITE_BASE ?? '').replace(/\/+$/, '')
const origin = process.env.SITE_ORIGIN ?? 'https://www.liben.dev'

export default defineConfig({
  base: `${base}/`,
  define: {
    __SITE_BASE__: JSON.stringify(base),
    __SITE_ORIGIN__: JSON.stringify(origin),
  },
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Long-lived vendor chunks cache independently of app code changes.
        manualChunks(id) {
          if (id.includes("node_modules/react-dom") || id.includes("node_modules/react/") || id.includes("node_modules/scheduler")) return "react";
          if (id.includes("node_modules/framer-motion") || id.includes("node_modules/motion")) return "motion";
          if (id.includes("node_modules/react-icons") || id.includes("node_modules/lucide-react")) return "icons";
          return undefined;
        },
      },
    },
  },
})
