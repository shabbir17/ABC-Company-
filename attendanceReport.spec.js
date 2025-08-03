describe('Attendance Report Search', () => {
  it('should filter attendance and take a screenshot', async () => {
    await $('android=new UiSelector().text("HR")').click();
    await $('android=new UiSelector().text("My Attendance")').click();

    await $('~fromDate').click();
    await $('android=new UiSelector().text("1")').click();
    await $('android=new UiSelector().text("OK")').click();

    await $('~toDate').click();
    await $('android=new UiSelector().text("28")').click();
    await $('android=new UiSelector().text("OK")').click();

    await $('android=new UiSelector().text("Status")').click();
    await $('android=new UiSelector().text("On Leave")').click();

    await $('android=new UiSelector().text("Search")').click();
    await driver.pause(2000);
    await driver.saveScreenshot('./screenshots/attendance_results.png');
  });
});