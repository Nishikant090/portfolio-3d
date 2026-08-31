import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // three.js is inherently large; it's isolated in its own lazy-loaded chunk.
    chunkSizeWarningLimit: 1100,
  },
});
