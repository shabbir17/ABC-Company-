describe('Check-IN & Leave Application Creation', () => {
  it('should perform check-in and apply for leave', async () => {
    // 1. Launch is automatic

    // 2. Navigate to HR -> Check-IN
    await $('android=new UiSelector().text("HR")').click();
    await $('android=new UiSelector().text("Check-IN")').click();

    // 3. Perform Check-IN (adjust locator as per app)
    await $('android=new UiSelector().text("Check-In")').click();
    await driver.pause(1000); // Wait if needed

    // 4. Navigate to HR -> Leave Application
    await $('android=new UiSelector().text("HR")').click();
    await $('android=new UiSelector().text("Leave Application")').click();

    // 5. Fill required leave fields (adjust locators accordingly)
    await $('~leaveType').click();
    await $('android=new UiSelector().text("Casual Leave")').click();

    await $('~fromDate').click();
    await $('android=new UiSelector().text("1")').click();
    await $('android=new UiSelector().text("OK")').click();

    await $('~toDate').click();
    await $('android=new UiSelector().text("3")').click();
    await $('android=new UiSelector().text("OK")').click();

    await $('~reason').setValue('Medical reason');

    // Submit leave application
    await $('android=new UiSelector().text("Submit")').click();

    // 6. Take screenshot of confirmation
    await driver.pause(2000);
    await driver.saveScreenshot('./screenshots/leave_application.png');
  });
});