import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4385";

export default defineConfig({
  testDir: "tests/e2e",
  outputDir: ".tmp/playwright",
  workers: 2,
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4385",
    url: baseURL,
  },
});
