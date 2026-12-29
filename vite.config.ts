import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Dirección pública del sitio, para que la imagen al compartir el link tenga una URL completa.
// En Vercel se toma sola. En otro hosting, definí SITE_URL (por ejemplo https://tudominio.com).
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (process.env.SITE_URL || (vercelHost ? `https://${vercelHost}` : "")).replace(/\/$/, "");

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    { name: "site-url", transformIndexHtml: (html) => html.replaceAll("__SITE_URL__", siteUrl) },
  ],
  test: { environment: "jsdom" },
});
