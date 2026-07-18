import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import imagemin from "vite-plugin-imagemin";

export default defineConfig({
  plugins: [
    tanstackStart(),
    react({
      // Exclude @vercel/analytics/react from being wrapped - it doesn't need React refresh
      exclude: [/node_modules\/@vercel/],
      // Only include src for HMR (excludes ui components which are dead code anyway)
      include: [/src\/components\/manali/, /src\/components\/Snowfall/, /src\/hooks/, /src\/lib/, /src\/routeTree\.gen\.ts/],
    }),
    tailwindcss(),
        imagemin({
      mozjpeg: { progressive: true, quality: 80 },
      pngquant: { quality: [0.8, 0.9] },
      webp: { quality: 85 },
      svgo: { plugins: [{ name: "preset-default", params: { precision: 8 } }] },
      gifsicle: { optimizationLevel: 3 },
    }),
  ],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    // Manual chunk splitting for optimal loading
    rollupOptions: {
      output: {
        // Split vendor chunks by dependency category
        manualChunks(id) {
          if (id.includes("node_modules")) {
            // 3D/Graphics libraries - largest bundle
            if (id.includes("three") || id.includes("@react-three") || id.includes("postprocessing")) {
              return "vendor-3d";
            }
            // Animation libraries
            if (id.includes("framer-motion")) {
              return "vendor-motion";
            }
            // UI framework
            if (id.includes("@tanstack/react-router") || id.includes("@tanstack/react-query") || id.includes("@tanstack/react-start") || id.includes("@tanstack/router-plugin")) {
              return "vendor-tanstack";
            }
            // Form/validation libraries
            if (id.includes("@hookform") || id.includes("react-hook-form") || id.includes("zod")) {
              return "vendor-forms";
            }
            // Icons
            if (id.includes("lucide-react")) {
              return "vendor-icons";
            }
            // Date/number formatting
            if (id.includes("date-fns")) {
              return "vendor-date";
            }
            // Large utility libraries
            if (id.includes("recharts")) {
              return "vendor-charts";
            }
            // Other utilities
            if (id.includes("clsx") || id.includes("tailwind-merge") || id.includes("class-variance-authority")) {
              return "vendor-css";
            }
          }
        },
        // Optimize chunk naming for caching
        chunkFileNames: (chunkInfo) => {
          const facadeModuleId = chunkInfo.facadeModuleId || "";
          if (facadeModuleId.includes("manali")) return "pages/[name].js";
          if (facadeModuleId.includes("assets")) return "assets/[name].js";
          return "chunks/[name].js";
        },
      },
    },
    // Minification with terser-like optimizations
    minify: "esbuild",
    // Target modern browsers
    target: "esnext",
    // Source maps for debugging production issues
    sourcemap: false,
    // Report compressed size
    reportCompressedSize: true,
    // Optimize chunk size warnings
    chunkSizeWarningLimit: 1000,
  },
  // Optimize dependencies pre-bundling
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "framer-motion",
      "three",
      "@react-three/fiber",
      "@react-three/drei",
      "@tanstack/react-query",
      "@tanstack/react-router",
      "lucide-react",
    ],
    exclude: [
      // Exclude dead UI component library from optimization
      "@radix-ui/react-accordion",
      "@radix-ui/react-alert-dialog",
      "@radix-ui/react-aspect-ratio",
      "@radix-ui/react-avatar",
      "@radix-ui/react-checkbox",
      "@radix-ui/react-collapsible",
      "@radix-ui/react-context-menu",
      "@radix-ui/react-dialog",
      "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-hover-card",
      "@radix-ui/react-label",
      "@radix-ui/react-menubar",
      "@radix-ui/react-navigation-menu",
      "@radix-ui/react-popover",
      "@radix-ui/react-progress",
      "@radix-ui/react-radio-group",
      "@radix-ui/react-scroll-area",
      "@radix-ui/react-select",
      "@radix-ui/react-separator",
      "@radix-ui/react-slider",
      "@radix-ui/react-slot",
      "@radix-ui/react-switch",
      "@radix-ui/react-tabs",
      "@radix-ui/react-toggle",
      "@radix-ui/react-toggle-group",
      "@radix-ui/react-tooltip",
      "@react-three/postprocessing",
    ],
  },
  // Development optimizations
  server: {
    fs: {
      // Allow serving files from outside the project root
      allow: [".."],
    },
  },
});
