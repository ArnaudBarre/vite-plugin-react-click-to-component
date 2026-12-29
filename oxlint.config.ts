import baseConfig from "@arnaud-barre/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [baseConfig],
  options: {
    typeAware: true,
    denyWarnings: true,
    reportUnusedDisableDirectives: "warn",
  },
  ignorePatterns: ["/dist/"],
  overrides: [
    { files: ["*.config.ts"], rules: { "import/no-default-export": "off" } },
  ],
});
