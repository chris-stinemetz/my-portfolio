import { defineConfig } from "vite";
import { resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "pages/about.html"),
        blog: resolve(__dirname, "pages/blog.html"),
        contact: resolve(__dirname, "pages/contact.html"),
        pics: resolve(__dirname, "pages/pics.html"),
        projects: resolve(__dirname, "pages/projects.html"),
      },
    },
  },
  server: {
    open: true,
  },
});
