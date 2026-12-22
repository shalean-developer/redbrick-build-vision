import { defineConfig } from "@playwright/test";

const port = 3210;
export default defineConfig({
  testDir: "tests/e2e",
  workers: 1,
  reporter: "list",
  use: { baseURL: `http://localhost:${port}`, channel: process.env.CI ? undefined : "chrome", trace: "retain-on-failure" },
  webServer: {
    command: `node tests/e2e/prepare.mjs && PORT=${port} node server.cjs`,
    url: `http://localhost:${port}/robots.txt`,
    env: { DATA_DIR: "test-results/data", ALLOW_HTTP_COOKIES: "1", RESEND_API_KEY: "test", RESEND_URL: "http://localhost:3211/" },
  },
});
