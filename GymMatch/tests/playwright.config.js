// Playwright settings for testing GymMatch.
// Runs the tests in the Microsoft Edge browser already installed on Windows.
const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: ".",
  outputDir: "../test-results/playwright-artifacts",
  reporter: [
    ["list"],
    ["html", { outputFolder: "../test-results/playwright-report", open: "never" }],
    ["json", { outputFile: "../test-results/playwright-results.json" }]
  ],
  use: {
    channel: "msedge",
    screenshot: "only-on-failure"
  }
});
