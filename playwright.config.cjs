const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  testDir: "./tests/browser", fullyParallel: false, workers: 1,
  timeout: 30000, reporter: "list",
  use: { channel: process.env.PW_CHANNEL || "chrome", headless: true, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 1000 } } },
    { name: "tablet", use: { viewport: { width: 768, height: 1024 }, hasTouch: true } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } }
  ]
});
