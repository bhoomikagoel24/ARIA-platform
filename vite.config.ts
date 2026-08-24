import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// ARIA — build configuration
// Vite over Next.js: this is a single-page, client-heavy interactive showcase
// (SVG execution simulation, scroll-driven animation, in-memory pipeline state).
// There is no per-request data fetching, no auth, no dynamic routing that would
// benefit from SSR — so Next's server runtime would add build/deploy complexity
// without a corresponding gain. Vite gives fast HMR for iterating on the many
// animated diagrams, and a static build that deploys anywhere (Vercel, GitHub
// Pages, any CDN) with zero server requirement.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
  },
  build: {
    sourcemap: true,
    // Split heavy, section-specific animation code away from the
    // initial bundle so the Hero paints before later modules are needed.
    // Recharts is intentionally NOT reserved here — Performance Dashboard
    // isn't currently in the page (see Home.tsx), and forcing an object-
    // form manualChunks entry for an unimported package makes Rollup
    // emit that chunk anyway, dead weight the build output confirmed.
    // If Recharts is reintroduced, add it back here.
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ["framer-motion"],
        },
      },
    },
  },
});
