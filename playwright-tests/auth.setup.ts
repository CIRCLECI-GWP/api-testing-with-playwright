import { test as setup, expect } from "@playwright/test";

const authFile = "playwright/.auth/user.json";

setup("authenticate", async ({ request }) => {
  // Send a request to log in the user.
  const response = await request.post("/api/login", {
    data: {
      username: "testUsername",
      password: "testP@ssword",
    },
  });
  expect(response.ok()).toBeTruthy();

  // Save the storage state (the authToken cookie) to playwright/.auth/user.json.
  await request.storageState({ path: authFile });
});
