import react from "@vitejs/plugin-react";
import { inspectAttr } from "kimi-plugin-inspect-react";
import path from "path";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [inspectAttr(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: true, // Permite acceso desde otros dispositivos
    port: 5173,
    strictPort: false,
    open: false,
    cors: true,
    hmr: {
      overlay: true,
    },
  },
  preview: {
    host: true,
    port: 4173,
    strictPort: false,
    cors: true,
  },
  build: {
    // Target modern browsers for smaller bundles
    target: "es2020",
    sourcemap: false,
    cssCodeSplit: true,
    minify: "esbuild", // esbuild is faster and works out of the box
    rollupOptions: {
      output: {
        // Manual chunk splitting for better caching
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          "gsap-vendor": ["gsap", "@gsap/react"],
          "radix-ui": [
            "@radix-ui/react-accordion",
            "@radix-ui/react-dialog",
            "@radix-ui/react-dropdown-menu",
            "@radix-ui/react-popover",
            "@radix-ui/react-select",
            "@radix-ui/react-tabs",
            "@radix-ui/react-toast",
          ],
          icons: ["lucide-react"],
        },
        // Optimize chunk names
        chunkFileNames: "assets/js/[name]-[hash].js",
        entryFileNames: "assets/js/[name]-[hash].js",
        assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
      },
    },
    chunkSizeWarningLimit: 1000,
    assetsInlineLimit: 4096,
    reportCompressedSize: true,
  },
  optimizeDeps: {
    include: ["react", "react-dom", "gsap", "@gsap/react", "lucide-react"],
  },
  esbuild: {
    logOverride: { "this-is-undefined-in-esm": "silent" },
    treeShaking: true,
    // Remove console logs in production
    drop: process.env.NODE_ENV === "production" ? ["console", "debugger"] : [],
  },
});
