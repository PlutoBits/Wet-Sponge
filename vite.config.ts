import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { inspectorServer } from "@react-dev-inspector/vite-plugin";

// https://vitejs.dev
export default defineConfig({
  plugins: [react(), tailwindcss(), inspectorServer()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "firebase", test: /node_modules[\\/]firebase/ },
            {
              name: "react",
              test: /node_modules[\\/](react|react-dom|react-router)/,
            },
          ],
        },
      },
    },
  },
  resolve: {
    alias: {
      "#": path.resolve(import.meta.dirname, "src"),
      "@": path.resolve(import.meta.dirname, "@"),
      "@Profiles": path.resolve(import.meta.dirname, "src/assets/profiles"),
    },
  },
});
