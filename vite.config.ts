import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vitejs.dev
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "#": path.resolve(import.meta.dirname, "src"),
      "@": path.resolve(import.meta.dirname, "@"),
      "@Profiles": path.resolve(import.meta.dirname, "src/assets/profiles"),
    },
  },
});
