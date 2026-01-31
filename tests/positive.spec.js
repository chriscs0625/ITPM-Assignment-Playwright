const { test, expect } = require('@playwright/test');

async function runTest(page, testInfo, input, expectedOutput) {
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
    expect(actualOutput.trim()).toContain(expectedOutput);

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

/* ---------------- POSITIVE TEST CASES ---------------- */

test('Pass_IO_01: Simple sentence conversion', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'nan pogiren mela mela',
    'நன் போகிறேன் மேல மேல'
  );
});

test('Pass_IO_02: Question sentence conversion', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'naliku nangal kovilukku povomo',
    'நாளைக்கு நங்கள் கோவிலுக்கு போவோமோ'
  );
});

test('Pass_IO_03: Past tense sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'nan nethu veetukku ponen',
    'நன் நேத்து வீட்டுக்கு போனேன்'
  );
});

test('Pass_IO_04: Daily activity sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'avan padikka pogiran',
    'அவன் படிக்க போகிறான்'
  );
});

test('Pass_IO_05: Knowledge quote', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'arivu selvathilum periyathu',
    'அறிவு செல்வத்திலும் பெரியது'
  );
});

test('Pass_IO_06: School sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'naan pallikku selgiren',
    'நான் பள்ளிக்கு செல்கிறேன்'
  );
});

test('Pass_IO_07: Thirukkural sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'karka kasadara karpavai katrapin nirka atharku thaga',
    'கற்க கசடற கற்பவை கற்றபின் நிற்க அதற்கு தக'
  );
});

test('Pass_IO_08: Wisdom sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'buththi ulla manidhan vettri kaanbadhillai',
    'புத்தி உள்ள மனிதன் வெற்றி காண்பதில்லை'
  );
});

test('Pass_IO_09: Poetic comparison', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'avanoda mugam minnal maari irundhathu',
    'அவனோட முகம் மின்னல் மாறி இருந்தது'
  );
});

test('Pass_IO_10: Silence expression', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'mounathin satham romba adhigam',
    'மௌனத்தின் சத்தம் ரொம்ப அதிகம்'
  );
});

test('Pass_IO_11: Dream sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'kanavu pola vazhkkai irukku',
    'கனவு போல வாழ்க்கை இருக்கு'
  );
});

test('Pass_IO_12: Emotional sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'unnai ninaithale manam santhosham',
    'உன்னை நினைத்தாலே மனம் சந்தோசம்'
  );
});

test('Pass_IO_13: Bharathiyar line', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'suttum vizhich sudar thaan kannamma',
    'சுட்டும் விழித் சுடர் தான் கண்ணம்மா'
  );
});

test('Pass_IO_14: Nature description', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'vaanathil natchathiram minnikondirukkirathu',
    'வானத்தில் நட்சத்திரம் மின்னிக்கொண்டிருக்கிறது'
  );
});

test('Pass_IO_15: Rain sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'mazhai peyyudhu',
    'மழை பெய்யுது'
  );
});

test('Pass_IO_16: Simple question', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'nee enga pora',
    'நீ எங்க போற'
  );
});

test('Pass_IO_17: Time question', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'ippa mani enna',
    'இப்ப மணி என்ன'
  );
});

test('Pass_IO_18: Arrival question', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'avargal nalai varuvargala',
    'அவர்கள் நாளை வருவார்களா'
  );
});

test('Pass_IO_19: Proverb conversion', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'kazhudhaikku theriyuma karpoora vaasanai',
    'கழுதைக்கு தெரியுமா கற்பூர வாசனை'
  );
});

test('Pass_IO_20: Effort proverb', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'uzhaippu vettrikku vazhi',
    'உழைப்பு வெற்றிக்கு வழி'
  );
});

test('Pass_IO_21: Morning sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'kaalaiyil suriyan udhikkirathu',
    'காலையில் சூரியன் உதிக்கிறது'
  );
});

test('Pass_IO_22: Food appreciation', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'amma samayal romba nallaa irukku',
    'அம்மா சமையல் ரொம்ப நல்லா இருக்கு'
  );
});

test('Pass_IO_23: Work sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'avan velaiyai nalla seithan',
    'அவன் வேலையை நல்ல செய்தேன்'
  );
});

test('Pass_IO_24: Ownership question', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'ungalukku sondhamanathu ondru aana matravargal adhigam payanpaduthuvargal',
    'உங்களுக்கு சொந்தமானது ஒன்று ஆனா மற்றவர்கள் அதிகம் பயன்படுத்துவார்கள்'
  );
});
