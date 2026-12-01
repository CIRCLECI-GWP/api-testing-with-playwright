import { defineConfig } from "@playwright/test";

export default defineConfig({
  // On CI, write JUnit results for CircleCI and an HTML report for the artifacts
  reporter: process.env.CI
    ? [["junit", { outputFile: "results/junit.xml" }], ["html", { open: "never" }]]
    : "html",
  use: {
    // All API requests will be prefixed with this baseURL
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    extraHTTPHeaders: {
      // We can add headers that are common for all requests.
      // For example, an authorization token.
      Authorization: `Bearer ${process.env.API_TOKEN}`,
      "Content-Type": "application/json",
    },
  },
  projects: [
    // Logs in through the API and saves the authenticated state
    { name: "setup", testMatch: /.*\.setup\.ts/ },
    {
      name: "tests",
      dependencies: ["setup"],
      // Every test starts with the saved authenticated state
      use: { storageState: "playwright/.auth/user.json" },
    },
  ],
  // Start the demo API from the repository root, unless BASE_URL points elsewhere
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "npm start",
        cwd: "..",
        url: "http://localhost:3000/api/users",
        reuseExistingServer: !process.env.CI,
      },
});
