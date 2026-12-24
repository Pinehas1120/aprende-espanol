import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // Alamat relatif, supaya hasil build berjalan di subfolder GitHub Pages maupun di domain sendiri
  base: "./",
  plugins: [react()],
});
