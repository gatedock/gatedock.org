import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: resolve(import.meta.dirname, "app.html"),
      output: {
        entryFileNames: "assets/bridge-game.js",
        chunkFileNames: "assets/bridge-game-[name].js",
        assetFileNames: "assets/bridge-game[extname]",
      },
    },
  },
});
