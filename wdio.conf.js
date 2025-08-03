exports.config = {
  runner: 'local',
  specs: ['./tests/specs/**/*.js'],
  maxInstances: 1,
  capabilities: [{
    platformName: 'Android',
    'appium:deviceName': 'Android Emulator',
    'appium:platformVersion': '12',
    'appium:automationName': 'UiAutomator2',
    'appium:appPackage': 'com.abccompany.app',
    'appium:appActivity': 'com.abccompany.MainActivity',
    'appium:autoGrantPermissions': true
  }],
  logLevel: 'info',
  framework: 'mocha',
  reporters: ['spec'],
  services: ['appium'],
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000
  },
  screenshotPath: './screenshots'
};