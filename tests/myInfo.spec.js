import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/loginPage.js";
import { DashboardPage } from "../pages/dashboardPage.js";
import { MyInfoPage } from "../pages/myInfoPage.js";
import testData from "../data/testData.json";

test.describe.serial("My Info Page Flow", () => {
  test("Login → My Info → Verify fields -> Save Form", async ({
    page,
  }, testInfo) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const myInfoPage = new MyInfoPage(page);

    const creds =
      (Array.isArray(testData) &&
        testData.find((c) => c.expected === "valid")) ||
      testData[0];

    await test.step("Open application", async () => {
      await loginPage.goto();
    });

    await test.step(`Login as ${creds.username}`, async () => {
      await loginPage.login(creds.username, creds.password);
      await page.waitForLoadState("networkidle");
      const visible = await dashboardPage.isDashboardVisible();
      expect(visible).toBeTruthy();
    });

    await test.step("Navigate to My Info", async () => {
      await myInfoPage.openMyInfoMenu(creds.username, testInfo);
      await myInfoPage.personalDetailsHeading.waitFor({
        state: "visible",
        timeout: 5000,
      });
    });

    await test.step("Verify Personal Details heading", async () => {
      await expect(myInfoPage.personalDetailsHeading).toBeVisible();
    });

    await test.step("Clear all fields in Form and check validation", async () => {
      await myInfoPage.saveForm(creds.username, testInfo);
    });
  });
});
