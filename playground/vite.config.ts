import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import restart from "vite-plugin-restart";
import { reactClickToComponent } from "../dist/index.js";

export default defineConfig({
  plugins: [
    react(),
    reactClickToComponent(),
    restart({ restart: ["../dist/client.js", "../dist/index.js"] }),
  ],
  server: { open: true },
  // experimental: { bundledDev: true },
});
