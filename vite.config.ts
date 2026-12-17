import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// `base: "./"` genera rutas relativas, por lo que el build funciona igual en
// GitHub Pages (https://usuario.github.io/repo/) y en cualquier otro hosting.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { sourcemap: false, chunkSizeWarningLimit: 800 },
  test: { environment: "node", include: ["src/**/*.test.ts"] },
});
