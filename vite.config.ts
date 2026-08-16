import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // GitHub Pages serves this repo from /owlinai/, so assets need that prefix.
  // Every other host (Vercel, Netlify, Cloudflare) serves from the root, so the
  // prefix is applied only when the Pages workflow sets GITHUB_PAGES.
  base: process.env.GITHUB_PAGES ? "/owlinai/" : "/",
  server: { port: 5173, open: true },
});
