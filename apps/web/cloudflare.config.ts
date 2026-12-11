import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "waku-web",
    compatibilityDate: "2026-08-08",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "@tanstack/react-start/server-entry",
    observability: {
      enabled: true,
      logs: {
        enabled: true,
        headSamplingRate: 1,
      },
      traces: {
        enabled: true,
        headSamplingRate: 0.05,
      },
    },
  },
});
