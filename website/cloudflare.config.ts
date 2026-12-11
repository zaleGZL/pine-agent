import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "waku",
    compatibilityDate: "2026-08-01",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "@tanstack/react-start/server-entry",
    observability: {
      enabled: true,
    },
  },
});
