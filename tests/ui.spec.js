const { test, expect } = require('@playwright/test');

/* ---------------- UI TEST CASES ---------------- */

test('UI_01: Check page elements and functionality', async ({ page }, testInfo) => {
  try {
    // Navigate to the page
    await page.goto('https://tamil.changathi.com', {
      waitUntil: 'domcontentloaded'
    });

    // Check if the page loaded successfully
    expect(await page.title()).toBeTruthy();
    
    // Check if input box exists and is visible
    const inputBox = page.locator('textarea, input[type="text"]').first();
    await expect(inputBox).toBeVisible();
    
    // Check if input box is editable
    await expect(inputBox).toBeEditable();
    
    // Test basic interaction
    await inputBox.click();
    await inputBox.fill('test');
    
    // Verify text was entered
    const value = await inputBox.inputValue();
    expect(value).toContain('test');
    
    // Clear the input
    await inputBox.fill('');
    
    // Take a screenshot for UI validation
    await page.screenshot({ 
      path: 'test-results/ui-test-screenshot.png',
      fullPage: true 
    });

  } catch (error) {
    await testInfo.attach('error-details', {
      body: JSON.stringify(
        { error: error.message, stack: error.stack },
        null,
        2
      ),
      contentType: 'application/json'
    });
    throw error;
  }
});
