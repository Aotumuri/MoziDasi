/** Vite configuration: Vue plugin and relative asset paths so the site works under any sub-path. */
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  plugins: [vue()],
});
