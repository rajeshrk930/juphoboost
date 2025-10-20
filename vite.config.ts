import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

const plugins = [
  react(),
  runtimeErrorOverlay(),
];

if (process.env.NODE_ENV !== "production" && process.env.REPL_ID !== undefined) {
  // Only require these plugins in Node.js, not in the browser
  const cartographer = require("@replit/vite-plugin-cartographer").cartographer();
  const devBanner = require("@replit/vite-plugin-dev-banner").devBanner();
  plugins.push(cartographer, devBanner);
}

export default defineConfig({
  plugins,
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  define: {
    'process.env': {}
  }
});
