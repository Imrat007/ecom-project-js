import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  base: './', // ensures correct relative paths after build
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "about.html"),
        contact: resolve(__dirname, "contact.html"),
        product: resolve(__dirname, "product.html"),
        addToCart: resolve(__dirname, "addToCart.html"),
      },
    },
  },
});
