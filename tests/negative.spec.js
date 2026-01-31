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
    '!@#$%^&*()_+',
    'சிறப்பு எழுத்துக்கள்'
  );
});

test('Fail_IO_02: Empty input', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    '',
    'காலி'
  );
});

test('Fail_IO_03: Numbers only', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    '987654321',
    'எண்கள் மட்டும்'
  );
});

test('Fail_IO_04: Wrong language input', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'good morning everyone',
    'குட் மார்னிங்'
  );
});

test('Fail_IO_05: Mixed invalid characters', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'data@456#xyz',
    'தவறான உள்ளீடு'
  );
});

test('Fail_IO_06: Very long invalid string', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'a'.repeat(1500),
    'நீண்ட சரம்'
  );
});

test('Fail_IO_07: SQL injection attempt', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    "DELETE FROM database WHERE id=1;",
    'தரவுத்தள தாக்குதல்'
  );
});

test('Fail_IO_08: Script injection attempt', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    '<img src=x onerror=alert(1)>',
    'ஸ்கிரிப்ட் தாக்குதல்'
  );
});

test('Fail_IO_09: Only spaces', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    '          ',
    'வெற்றிடம்'
  );
});

test('Fail_IO_10: Invalid Unicode characters', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    '\uFFFD\uFFFE\uFFFF',
    'தவறான யூனிகோட்'
  );
});