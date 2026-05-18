import { test } from "@playwright/test";
import { LoginPage } from "../pages/loginPage.js";
import testData from "../data/testData.json";
import { logError } from "../utils/logError.js";

test.describe.serial("Login Tests", () => {
  for (const { username, password, expected } of testData) {
    test(`Login Test for ${expected} credentials: ${username}`, async ({
      page,
    }, testInfo) => {
      const loginPage = new LoginPage(page);
      try {
        await loginPage.goto();
        await loginPage.login(username, password);
      } catch (err) {
        logError(username, err);

        // Attach screenshot and message for Allure
        await testInfo.attach(`Error Screenshot - ${username}`, {
          body: await page.screenshot(),
          contentType: "image/png",
        });
        await testInfo.attach(`Error Message - ${username}`, {
          body: err.message,
          contentType: "text/plain",
        });
      }
    });
  }
});
