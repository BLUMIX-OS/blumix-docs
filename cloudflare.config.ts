
import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "blumix-docs",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-12",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      VINEXT_KV_CACHE: bindings.kv({
        id: "2a81c442258a418fb7868f14d204cc41",
      }),
      GITHUB_TOKEN: bindings.secret("GITHUB_TOKEN"),

    },
  }),
});
