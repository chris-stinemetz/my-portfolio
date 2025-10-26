import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/portfolio/", // 👈 replace 'portfolio' with your repo name
  build: {
    outDir: "dist", // default output folder
  },
  server: {
    open: true, // automatically open browser on `npm run dev`
  },
});
