import { arnaudBarre } from "@arnaud-barre/tsl-config";
import { core, defineConfig } from "tsl";

export default defineConfig({
  rules: [
    ...arnaudBarre.all(),
    arnaudBarre.unusedExport("off"),
    // oxlint has issues: https://github.com/oxc-project/oxc/issues/30588
    core.preferOptionalChain(),
  ],
});
