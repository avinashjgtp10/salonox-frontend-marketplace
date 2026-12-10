import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// App is served under /marketplace on every environment
// (dev.salonox.com/marketplace, qa.salonox.com/marketplace, <prod>/marketplace)
export default defineConfig({
  base: "/marketplace/",
  plugins: [react()],
});
