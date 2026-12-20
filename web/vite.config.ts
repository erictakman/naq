import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";
import type { OxfmtConfig } from "vite-plus/fmt";
import type { OxlintConfig } from "vite-plus/lint";

import oxfmtConfig from "./.oxfmtrc.json" with { type: "json" };
import oxlintConfig from "./.oxlintrc.json" with { type: "json" };

// https://vite.dev/config/
export default defineConfig({
  // Format options live in .oxfmtrc.json so Zed's oxfmt language server
  // (which cannot read this file) and `vp fmt` / `vp check` share them.
  fmt: oxfmtConfig as OxfmtConfig,
  // Lint rules live in .oxlintrc.json for the same reason.
  lint: {
    extends: [oxlintConfig as OxlintConfig],
    // ignorePatterns are not inherited through extends.
    ignorePatterns: oxlintConfig.ignorePatterns,
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
