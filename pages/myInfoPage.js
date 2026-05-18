import { logError } from "../utils/logError";

export class MyInfoPage {
  constructor(page) {
    this.page = page;

    this.myInfoMenu = page.locator(
      'a[href="/web/index.php/pim/viewMyDetails"]',
    );
    this.personalDetailsHeading = page.locator(
      'h6:has-text("Personal Details")',
    );
    this.pageHeading = '//h6[text()="Personal Details"]';

    this.saveButton = page.locator(
      '//h6[text()="Personal Details"]/following-sibling::hr/following-sibling::form//button[@type="submit"]',
    );
    this.successToast = page.locator(".oxd-toast");

    this.firstName = '//input[@name="firstName"]';
    this.middleName = '//input[@name="middleName"]';
    this.lastName = '//input[@name="lastName"]';
    this.employeeId =
      '//div[label[normalize-space()="Employee Id"]]/following-sibling::div//input';
    this.otherId =
      '//div[label[normalize-space()="Other Id"]]/following-sibling::div//input';
    this.licenseNumber =
      '//div[label[normalize-space()="Driver\'s License Number"]]/following-sibling::div//input';
    this.licenseExpiryDate =
      '//div[label[normalize-space()="License Expiry Date"]]/following-sibling::div//input';
    this.dateOfBirth =
      '//div[label[normalize-space()="Date of Birth"]]/following-sibling::div//input';
    this.radioMale = '//form//label[input[@value="1"]]/span';
    this.radioFemale = '//form//label[input[@value="2"]]/span';

    // DROPDOWNS
    this.nationalityDropdown =
      '//div[label[normalize-space()="Nationality"]]/following-sibling::div//div[contains(@class,"oxd-select-text-input")]';
    this.maritalStatusDropdown =
      '//div[label[normalize-space()="Marital Status"]]/following-sibling::div//div[contains(@class,"oxd-select-text-input")]';

    this.attachmentHeader = page.locator('//h6[text()="Attachments"]');
    this.addButtonAttachment = page.locator(
      '//h6[text()="Attachments"]/following::button[.//i[contains(@class,"bi-plus")]]',
    );
    this.fileInputAttachment = page.locator('//input[@type="file"]');
    this.commentBoxAttachment = page.locator(
      '//textarea[@placeholder="Type comment here"]',
    );
    this.saveButtonAttachment = page.locator(
      '//h6[normalize-space()="Add Attachment"]/following-sibling::hr/following-sibling::form//button[@type="submit" and normalize-space()="Save"]',
    );
    this.toastMessage = page.locator("#oxd-toaster_1 .oxd-toast");
    this.deletePopup = page.locator(
      '//div[contains(@class,"orangehrm-dialog-popup")]',
    );
    this.yesDeleteButton = page.locator('//button[contains(.,"Yes, Delete")]');

    // Dynamic file-related locators (parameterized)
    this.getUploadedFile = (fileName) =>
      page.locator(`//div[@role="table"]//div[contains(text(),"${fileName}")]`);
    this.getDownloadButton = (fileName) =>
      page.locator(
        `//div[text()="${fileName}"]/ancestor::div[@role="row"]//button[i[contains(@class,"bi-download")]]`,
      );
    this.getDeleteButton = (fileName) =>
      page.locator(
        `//div[text()="${fileName}"]/ancestor::div[@role="row"]//button[i[contains(@class,"bi-trash")]]`,
      );
  }

  async openMyInfoMenu(username = "Unknown User", testInfo) {
    try {
      await this.myInfoMenu.click();
      await this.personalDetailsHeading.waitFor({
        state: "visible",
        timeout: 7000,
      });
    } catch (err) {
      await testInfo.attach("Error Screenshot", {
        body: await this.page.screenshot(),
        contentType: "image/png",
      });
      logError(
        username,
        new Error(`Failed to open My Info menu: ${err.message}`),
      );
    }
  }

  async clearField(locator, username = "Unknown User", testInfo) {
    try {
      const isVisible = await locator.isVisible().catch(() => false);
      if (isVisible) {
        await locator.fill("");
        await this.page.waitForTimeout(300);
        const currentValue = await locator.inputValue();
        if (currentValue.trim() !== "") {
          await locator.focus();
          await this.page.keyboard.press("Control+A");
          await this.page.keyboard.press("Backspace");
        }
      }
    } catch (err) {
      await testInfo.attach("Error Screenshot", {
        body: await this.page.screenshot(),
        contentType: "image/png",
      });
      logError(username, new Error(`Failed to clear field: ${err.message}`));
    }
  }

  async fillField(
    locator,
    value,
    fieldLabel,
    delay = 1000,
    username = "Unknown User",
    testInfo,
  ) {
    try {
      const isVisible = await locator.isVisible().catch(() => false);
      if (isVisible) {
        await locator.fill(value);
        await this.page.waitForTimeout(delay);
      } else {
        logError(username, new Error(`Field not visible: ${fieldLabel}`));
      }
    } catch (err) {
      await testInfo.attach("Error Screenshot", {
        body: await this.page.screenshot(),
        contentType: "image/png",
      });
      logError(
        username,
        new Error(`Failed to fill field "${fieldLabel}": ${err.message}`),
      );
    }
  }

  async selectDropdown(
    dropdownXpath,
    optionText,
    delay = 300,
    username = "Unknown User",
    testInfo,
  ) {
    try {
      const dropdown = this.page.locator(dropdownXpath);
      await dropdown.click();
      await this.page.waitForTimeout(200);
      const option = this.page.locator(
        `div[role="option"]:has-text("${optionText}")`,
      );
      await option.click();
      await this.page.waitForTimeout(delay);
    } catch (err) {
      await testInfo.attach("Error Screenshot", {
        body: await this.page.screenshot(),
        contentType: "image/png",
      });
      logError(
        username,
        new Error(
          `Failed to select "${optionText}" from dropdown: ${err.message}`,
        ),
      );
    }
  }

  async selectGender(genderValue, username = "Unknown User", testInfo) {
    try {
      const genderRadio =
        genderValue.toLowerCase() === "male"
          ? this.page.locator(this.radioMale).first()
          : this.page.locator(this.radioFemale).first();

      await genderRadio.click();
      await this.page.waitForTimeout(300);
    } catch (err) {
      await testInfo.attach("Error Screenshot", {
        // body: await this.page.screenshot(),
        contentType: "image/png",
      });
      logError(
        username,
        new Error(`Failed to select gender "${genderValue}": ${err.message}`),
      );
    }
  }

  async saveForm(username = "Unknown User", testInfo) {
    try {
      await Promise.all([
        this.page.locator(this.firstName).waitFor({
          state: "visible",
          timeout: 10000,
        }),
        this.page.locator(this.lastName).waitFor({
          state: "visible",
          timeout: 10000,
        }),
      ]);
      await this.page.waitForTimeout(1000);
      await this.clearField(
        this.page.locator(this.firstName),
        username,
        testInfo,
      );
      await this.clearField(
        this.page.locator(this.lastName),
        username,
        testInfo,
      );
      await this.saveButton.click();
      const formData = {
        firstName: "Sumit",
        middleName: "Savaliya",
        lastName: "Yupp",
        empId: "Emp3869",
        otherId: "Other12345",
        licenseNo: "Lic12345",
        licenseExpiry: "2035-01-01",
        dob: "2001-12-22",
        gender: "male",
        nationality: "Indian",
        maritalStatus: "Single",
      };
      console.log("Filling form fields one by one...");
      await this.fillField(
        this.page.locator(this.firstName),
        formData.firstName,
        "First Name",
        1000,
        username,
        testInfo,
      );
      await this.fillField(
        this.page.locator(this.middleName),
        formData.middleName,
        "Middle Name",
        1000,
        username,
        testInfo,
      );
      await this.fillField(
        this.page.locator(this.lastName),
        formData.lastName,
        "Last Name",
        1000,
        username,
        testInfo,
      );
      await this.fillField(
        this.page.locator(this.employeeId),
        formData.empId,
        "Employee ID",
        1000,
        username,
        testInfo,
      );
      await this.fillField(
        this.page.locator(this.otherId),
        formData.otherId,
        "Other ID",
        1000,
        username,
        testInfo,
      );
      await this.fillField(
        this.page.locator(this.licenseNumber),
        formData.licenseNo,
        "License Number",
        1000,
        username,
        testInfo,
      );
      await this.fillField(
        this.page.locator(this.licenseExpiryDate),
        formData.licenseExpiry,
        "License Expiry Date",
        1000,
        username,
        testInfo,
      );
      await this.fillField(
        this.page.locator(this.dateOfBirth),
        formData.dob,
        "Date of Birth",
        1000,
        username,
        testInfo,
      );
      await this.selectGender(formData.gender, username, testInfo);
      await this.selectDropdown(
        this.nationalityDropdown,
        formData.nationality,
        300,
        username,
        testInfo,
      );
      await this.selectDropdown(
        this.maritalStatusDropdown,
        formData.maritalStatus,
        300,
        username,
        testInfo,
      );
      await this.saveButton.click();
      try {
        await this.successToast.waitFor({
          state: "visible",
          timeout: 5000,
        });
      } catch {
        console.log(
          "Success Toast not visible. There might be a validation error.",
        );
      }
    } catch (err) {
      await testInfo.attach("Error Screenshot", {
        body: await this.page.screenshot(),
        contentType: "image/png",
      });
      logError(username, new Error(`Error in saveForm(): ${err.message}`));
    }
  }
}
