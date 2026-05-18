import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage.js";
import { DashboardPage } from "../pages/dashboardPage.js";
import testData from "../data/testData.json";
import { logError } from "../utils/logError.js";

test.describe.serial("Logout Tests", () => {
  test("User Login and Logout", async ({ page }, testInfo) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    const creds =
      (Array.isArray(testData) &&
        testData.find((c) => c.expected === "valid")) ||
      testData[0];

    try {
      await test.step("Navigate to login page", async () => {
        await loginPage.goto();
      });

      await test.step(`Login as ${creds.username}`, async () => {
        await loginPage.login(creds.username, creds.password);

        const visible = await dashboardPage.isDashboardVisible();
        expect(visible).toBeTruthy();
      });

      await test.step("Verify user is logged in", async () => {
        await expect(loginPage.userDropdown).toBeVisible();
      });

      await test.step("Logout from application", async () => {
        const logoutSuccess = await loginPage.logout();
        expect(logoutSuccess).toBeTruthy();
      });

      await test.step("Verify logout successful", async () => {
        const isLoggedOut = await loginPage.isLoggedOut();
        expect(isLoggedOut).toBeTruthy();
      });
    } catch (err) {
      logError("Logout Test", err);

      await testInfo.attach("Error Screenshot", {
        body: await page.screenshot(),
        contentType: "image/png",
      });
      await testInfo.attach("Error Message", {
        body: err.message,
        contentType: "text/plain",
      });
      throw err;
    }
  });
});
