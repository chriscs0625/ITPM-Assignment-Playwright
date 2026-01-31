const { test, expect } = require('@playwright/test');

/**
 * Base function to type text and get Tamil conversion
 */
async function typeAndConvert(page, text, testInfo) {
  const inputBox = page.locator('textarea');
  await inputBox.click();
  await inputBox.type(text, { delay: 100 });
  await inputBox.press(' ');
  await inputBox.press('Backspace');
  await page.waitForTimeout(800);
  const output = await inputBox.inputValue();
  
  // Attach actual output to test info for reporting
  if (testInfo) {
    testInfo.annotations.push({
      type: 'actual-output',
      description: output
    });
  }
  
  return output;
}

test.describe('Negative Functional Tests - Thanglish to Tamil', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Clear textarea if needed
    const inputBox = page.locator('textarea');
    await inputBox.click();
    await inputBox.fill('');
  });

  test('Neg_Fun_0001: Mixed English words in question', async ({ page }, testInfo) => {
    const input = 'ID irukkaa unnadaa? NIC number correct aa paaththiya?';
    const expertOutput = 'ID இருக்கா உன்னடா? NIC number correct ஆ பாத்தியா?';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Neg_Fun_0002: Mixed English in compound sentence', async ({ page }, testInfo) => {
    const input = 'naan indru office poy velai mudichittu saayankaalam friends santhikaponan';
    const expertOutput = 'நான் இன்று office போய் வேலை முடிச்சிட்டு சாயங்காலம் friends சந்திக்கபோனான்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Neg_Fun_0003: Currency and number handling', async ({ page }, testInfo) => {
    const input = 'kajan enakku RS.5000 kadanaka thanthan';
    const expertOutput = 'கஜன் எனக்கு RS.5000 கடனாக தந்தான்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Neg_Fun_0004: Place name handling', async ({ page }, testInfo) => {
    const input = 'naan Colombo poka vendum';
    const expertOutput = 'நான் Colombo போக வேண்டும்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Neg_Fun_0005: Number format preservation', async ({ page }, testInfo) => {
    const input = 'enaku 5 pensil venum';
    const expertOutput = 'எனக்கு 5 பென்சில் வேணும்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Neg_Fun_0006: English word in Tamil context', async ({ page }, testInfo) => {
    const input = 'naan indru kadakku poy thinks vendikondu vanthen';
    const expertOutput = 'நான் இன்று கடைக்கு போய் thinks வேண்டிக்கொண்டு வந்தேன்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Neg_Fun_0007: Long advice with English word', async ({ page }, testInfo) => {
    const input = `nee kaalaiyil saapadu saapidaama seekiram velila kelambi
ponaal udambu romba weak aagidum, athanaala konjam 
nerathil saapittu appuram pogalaam nu appa unku solla sonnar`;
    const expertOutput = `நீ காலையில் சாப்பாடு சாப்பிடாம சீக்கிரம் வெளில கெளம்பி போனால்  உடம்பு ரொம்ப weak ஆகிடும்,
அதனால  கொஞ்சம்  நேரத்தில  சாப்பிட்டு  அப்புறம்  போகலாம் னு அப்பா உனக்கு சொல்ல சொன்னார்`;
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Neg_Fun_0008: Time format with decimal numbers', async ({ page }, testInfo) => {
    const input = `indru kaalai 10.00 mani mudhal 11.30 mani varai naan veettil
irundhaal pothuma?, andha nerathula konjam uthavi seithaal sarithne`;
    const expertOutput = `இன்று  காலை 10.00 மணி முதல் 11.30 மணி வரை  நான் வீட்டில் இருந்தால்  போதுமா?, அந்த
நேரத்துல கொஞ்சம் உதவி செய்தால் சரிதனே`;
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Neg_Fun_0009: Integer time duration', async ({ page }, testInfo) => {
    const input = 'nee innum 30 nimidathikul vandhaal naangal ellarum sernthu pokalam';
    const expertOutput = 'நீ  இன்னும் 30 நிமிடத்திற்குள் வந்தால் நாங்கள் எல்லாரும் சேர்ந்து போகலாம்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Neg_Fun_0010: English word in urgent request', async ({ page }, testInfo) => {
    const input = `nee konjam seekiram reply pannuvaaya, romba
 mukkiyamana vishayam naan sollanum`;
    const expertOutput = 'நீ கொஞ்சம் சீக்கிரம் reply பண்ணுவாயா, ரொம்ப முக்கியமான விஷயம் நான் சொல்லனும்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });
});