import suite from "../e2e/playwright.config";

export default {
  ...suite,
  timeout: 120_000,
  testDir: ".",
  testMatch: "village-motion-measure.spec.ts",
  globalSetup: "../e2e/global-setup.ts",
  outputDir: "../e2e/artifacts/test-results",
  reporter: [["list"], ["json", { outputFile: "../e2e/artifacts/motion.json" }]],
  projects: [{
    name: "chromium",
    use: {
      browserName: "chromium",
      trace: "off",
      launchOptions: { executablePath: process.env.CHROMIUM_PATH },
    },
  }],
};
