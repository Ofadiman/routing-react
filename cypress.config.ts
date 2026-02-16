import react from "@vitejs/plugin-react";
import { defineConfig } from "cypress";

export default defineConfig({
  allowCypressEnv: false,
  component: {
    devServer: {
      viteConfig: {
        plugins: [react()],
      },
      framework: "react",
      bundler: "vite",
    },
  },
  e2e: {
    baseUrl: "http://localhost:3000",
  },
});
