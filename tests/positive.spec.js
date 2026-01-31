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
    'naan innikku market pogiren',
    'நான் இன்னிக்கு மார்கெட் போகிறேன்'
  );
});

test('Pass_IO_02: Question sentence conversion', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'nee eppo office varuva',
    'நீ எப்போ ஆபிஸ் வருவ'
  );
});

test('Pass_IO_03: Past tense sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'avan nethu book padichchaan',
    'அவன் நேத்து புக் படிச்சான்'
  );
});

test('Pass_IO_04: Daily activity sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'ava kaalai coffee kudikkiraa',
    'அவ காலை காபி குடிக்கிறா'
  );
});

test('Pass_IO_05: Knowledge quote', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'padippu vazhkaikkku alaghu',
    'படிப்பு வாழ்கைக்கு அலகு'
  );
});

test('Pass_IO_06: School sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'makkal school bus la povanga',
    'மக்கள் ஸ்கூல் பஸ் ல போவாங்க'
  );
});

test('Pass_IO_07: Thirukkural sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'iniyavai kooradhal karama inizhdhavai kooradhal saram',
    'இனியவை கூறதல் காரம இனிழ்தவை கூறதல் சாரம்'
  );
});

test('Pass_IO_08: Wisdom sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'nalla manasu nalla vazhi kaattum',
    'நல்ல மனசு நல்ல வழி காட்டும்'
  );
});

test('Pass_IO_09: Poetic comparison', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'ava sirippu poo maari azhaga irundhadhu',
    'அவ சிரிப்பு பூ மாறி அழக இருந்தது'
  );
});

test('Pass_IO_10: Silence expression', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'kaaththu adikka yaarum illai',
    'காத்து அடிக்க யாரும் இல்லை'
  );
});

test('Pass_IO_11: Dream sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'en kanavu nanaivagum endru nambugiren',
    'என் கனவு நனைவகும் என்று நம்புகிறேன்'
  );
});

test('Pass_IO_12: Emotional sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'unakku pidiccha saapadu naan seidhuren',
    'உனக்கு பிடிச்ச சாப்பாடு நான் செய்துறேன்'
  );
});

test('Pass_IO_13: Bharathiyar line', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'achcham enbadhu madamaiyada anjaadhe anjaadhe',
    'அச்சம் என்பது மடமையடா அஞ்சாதே அஞ்சாதே'
  );
});

test('Pass_IO_14: Nature description', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'kadal alai adhiraadhi kondirukkudhu',
    'கடல் அலை அதிராதி கொண்டிருக்குது'
  );
});

test('Pass_IO_15: Rain sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'innaikku megam moodi irukku',
    'இன்னைக்கு மேகம் மூடி இருக்கு'
  );
});

test('Pass_IO_16: Simple question', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'unakku pasikudha',
    'உனக்கு பசிக்குதா'
  );
});

test('Pass_IO_17: Time question', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'train eppo varum',
    'ட்ரைன் எப்போ வரும்'
  );
});

test('Pass_IO_18: Arrival question', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'amma veetla irukkangala',
    'அம்மா வீட்ல இருக்காங்களா'
  );
});

test('Pass_IO_19: Proverb conversion', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'kai viralukku naduvil idaivelai irukku',
    'கை விரலுக்கு நடுவில் இடைவெளை இருக்கு'
  );
});

test('Pass_IO_20: Effort proverb', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'kashtapattu seidhaal kaappadalam',
    'கஷ்டப்பட்டு செய்தால் காப்பாடலம்'
  );
});

test('Pass_IO_21: Morning sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'kaalai ezhuvadhukku alarm vekkanum',
    'காலை எழுவதுக்கு அலாரம் வெக்கணும்'
  );
});

test('Pass_IO_22: Food appreciation', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'biryani saapadurathukku romba pudikkum',
    'பிரியாணி சாப்பிடுறதுக்கு ரொம்ப புடிக்கும்'
  );
});

test('Pass_IO_23: Work sentence', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'naan project mudichchu submit panniten',
    'நான் ப்ரொஜெக்ட் முடிச்சு சப்மிட் பண்ணிட்டேன்'
  );
});

test('Pass_IO_24: Ownership question', async ({ page }, testInfo) => {
  await runTest(page, testInfo,
    'idhu en mobile aana ella friendsum use pannuvanga',
    'இது என் மொபைல் ஆனா எல்லா ஃப்ரண்ட்ஸம் யூஸ் பண்ணுவாங்க'
  );
});