import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import { homepage } from "./package.json";

export default defineConfig({
  site: homepage,
  output: "static",
  integrations: [react()],
});
