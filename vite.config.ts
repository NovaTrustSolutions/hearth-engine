import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: '/',
  server: {
    host: "::",
    port: 8080,
    middlewareMode: false,
    strictPort: false,
    fs: {
      strict: false,
    },
  },
  preview: {
    port: 4173,
    host: "::",
    middlewareMode: true,
    strictPort: false,
  },
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      console.log(`[Server] ${req.method} ${req.url}`);
      if (req.url && (req.url.endsWith('.js') || req.url.endsWith('.mjs'))) {
        res.setHeader('Content-Type', 'application/javascript');
        console.log(`[Server] JS/MJS Request: ${req.url} - Set Content-Type to application/javascript`);
      }
      next();
    });
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      console.log(`[Preview Server] ${req.method} ${req.url}`);
      if (req.url && (req.url.endsWith('.js') || req.url.endsWith('.mjs'))) {
        res.setHeader('Content-Type', 'application/javascript');
        console.log(`[Preview Server] JS/MJS Request: ${req.url} - Set Content-Type to application/javascript`);
      }
      next();
    });
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
    chunkSizeWarningLimit: 1000,
    target: 'esnext',
    modulePreload: false,
    sourcemap: false,
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));