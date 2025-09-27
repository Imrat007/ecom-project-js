import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
   base: './',  // base path important for assets and routing in build mode
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "about.html"),
        contact: resolve(__dirname, "contact.html"),
        product: resolve(__dirname, "product.html"), // fixed key name
        addToCart: resolve(__dirname, "addToCart.html"),
        // Add more entry points for other HTML files as needed
      },
    },
  },
});
