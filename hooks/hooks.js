const { Before, After, BeforeAll, AfterAll, BeforeStep, Status } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');

// Global setup
BeforeAll(async function () {
  console.log('🚀 Starting test execution...');
  
  const browserName = process.env.BROWSER || 'chromium';
  
  // Create necessary directories for browser-specific reports
  const dirs = [
    'reports',
    path.join('reports', browserName),
    path.join('reports', browserName, 'screenshots')
  ];
  
  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
  
  // Clean old screenshots for this browser
  const screenshotsDir = path.join('reports', browserName, 'screenshots');
  if (fs.existsSync(screenshotsDir)) {
    const files = fs.readdirSync(screenshotsDir);
    files.forEach(file => {
      if (file.endsWith('.png')) {
        fs.unlinkSync(path.join(screenshotsDir, file));
      }
    });
  }
});

// Global teardown
AfterAll(async function () {
  console.log('✅ Test execution completed');
  console.log('📊 JSON reports generated for multiple-cucumber-html-reporter');
});

// Before each scenario
Before(async function (scenario) {
  console.log(`\n📝 Starting scenario: ${scenario.pickle.name}`);
  
  // Initialize browser and page
  await this.init();
  
  // Store scenario info
  this.scenarioName = scenario.pickle.name;
  this.scenarioTags = scenario.pickle.tags.map(tag => tag.name);
  
  // Set up page listeners for debugging
  if (process.env.DEBUG === 'true') {
    this.page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    this.page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  }
});

// Before each step
BeforeStep(function ({ pickle, pickleStep }) {
  const stepKeyword = pickleStep.keyword || '';
  const stepText = pickleStep.text || '';
  console.log(`\n🔹 Step: ${stepKeyword}${stepText}`);
});

// After each scenario
After(async function (scenario) {
  const scenarioStatus = scenario.result.status;
  
  // Take screenshot on failure and attach to report
  if (scenarioStatus === Status.FAILED) {
    console.log('❌ Scenario failed, taking screenshot...');
    const screenshotPath = await this.takeScreenshot(`failed-${this.scenarioName.replace(/\s+/g, '-')}`);
    
    if (screenshotPath) {
      // Attach screenshot as base64 for cucumber report
      const screenshot = await this.page.screenshot({ fullPage: true });
      this.attach(screenshot, 'image/png');
    }
  }
  
  // Log scenario result
  const statusEmoji = scenarioStatus === Status.PASSED ? '✅' : 
                     scenarioStatus === Status.FAILED ? '❌' : 
                     scenarioStatus === Status.SKIPPED ? '⏭️' : '❓';
  
  console.log(`${statusEmoji} Scenario: ${this.scenarioName} - ${scenarioStatus}`);
  
  // Cleanup
  await this.cleanup();
});

