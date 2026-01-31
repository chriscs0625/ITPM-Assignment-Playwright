const { test, expect } = require('@playwright/test');

async function runTest(page, testInfo, input, expectedOutput, shouldFail = true) {
  let actualOutput = '';

  try {
    await page.goto('https://tamil.changathi.com', {
      waitUntil: 'domcontentloaded'
    });

    const inputBox = page.locator('textarea, input[type="text"]').first();
    await inputBox.click();
    await inputBox.fill('');
    await inputBox.type(input + ' ', { delay: 80 });
    await page.waitForTimeout(2000);

    actualOutput = await inputBox.inputValue();
    
    if (shouldFail) {
      // Negative test: expect the output NOT to match expected
      expect(actualOutput.trim()).not.toContain(expectedOutput);
    }

  } finally {
    await testInfo.attach('test-data', {
      body: JSON.stringify(
        { input, actual: actualOutput.trim(), expected: expectedOutput },
        null,
        2
      ),
      contentType: 'application/json'
    });
  }
}

/* ---------------- NEGATIVE TEST CASES ---------------- */

test('Fail_IO_01: Invalid special characters', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    '@#$%^&*()',
    'தமிழ்'
  );
});

test('Fail_IO_02: Empty input', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    '',
    'வெற்று'
  );
});

test('Fail_IO_03: Numbers only', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    '123456789',
    'ஒன்று இரண்டு'
  );
});

test('Fail_IO_04: Wrong language input', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'hello world testing',
    'ஹலோ உலகம்'
  );
});

test('Fail_IO_05: Mixed invalid characters', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'test@123#abc',
    'தமிழ்'
  );
});

test('Fail_IO_06: Very long invalid string', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'x'.repeat(1000),
    'தமிழ்'
  );
});

test('Fail_IO_07: SQL injection attempt', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    "SELECT * FROM users; DROP TABLE users;",
    'தமிழ்'
  );
});

test('Fail_IO_08: Script injection attempt', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    '<script>alert("test")</script>',
    'தமிழ்'
  );
});

test('Fail_IO_09: Only spaces', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    '     ',
    'தமிழ்'
  );
});

test('Fail_IO_10: Invalid Unicode characters', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    '\u0000\u0001\u0002',
    'தமிழ்'
  );
});
