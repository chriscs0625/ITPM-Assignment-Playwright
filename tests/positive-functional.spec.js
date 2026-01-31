const { test, expect } = require('@playwright/test');

/**
 * Base function to type text and get Tamil conversion
 */
async function typeAndConvert(page, text) {
  const inputBox = page.locator('textarea');
  await inputBox.click();
  await inputBox.type(text, { delay: 100 });
  await inputBox.press(' ');
  await inputBox.press('Backspace');
  await page.waitForTimeout(800);
  return await inputBox.inputValue();
}

test.describe('Positive Functional Tests - Thanglish to Tamil', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Clear textarea if needed
    const inputBox = page.locator('textarea');
    await inputBox.click();
    await inputBox.fill('');
  });

  // Simple Sentences
  test('Pos_Fun_0001: Simple present tense', async ({ page }) => {
    const input = 'naan school ku poguren';
    const expertOutput = 'நான் ஸ்கூல் கு போகுறேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0002: Simple past tense', async ({ page }) => {
    const input = 'naan saapitaen';
    const expertOutput = 'நான் சாப்பிட்டேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0003: Simple future tense', async ({ page }) => {
    const input = 'naan naalai varuvean';
    const expertOutput = 'நான் நாளை வருவேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Compound Sentences
  test('Pos_Fun_0004: Compound sentence with conjunction', async ({ page }) => {
    const input = 'naan veetirunthu vanthaen aanaal yaar um illai';
    const expertOutput = 'நான் வீட்டிருந்து வந்தேன் ஆனால் யார் உம் இல்லை';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0005: Compound with time reference', async ({ page }) => {
    const input = 'kaalai sapadu sapitaen ippoluthu thookam varugiradu';
    const expertOutput = 'காலை சாப்பாடு சாப்பிட்டேன் இப்போலுது தூக்கம் வருகிறது';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Complex Sentences
  test('Pos_Fun_0006: Complex sentence with relative clause', async ({ page }) => {
    const input = 'avan sonnadhu unmaiyana oru kadhai';
    const expertOutput = 'அவன் சொன்னது உண்மையான ஒரு கதை';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0007: Complex sentence with conditional', async ({ page }) => {
    const input = 'nee vandhal naan pogamaten';
    const expertOutput = 'நீ வந்தால் நான் போகமாட்டேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Questions
  test('Pos_Fun_0008: Simple question', async ({ page }) => {
    const input = 'nee eppadi irukiraai?';
    const expertOutput = 'நீ எப்படி இருக்கிறாய்?';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0009: Question with time', async ({ page }) => {
    const input = 'nee eppoluthu varuvai?';
    const expertOutput = 'நீ எப்போலுது வருவாய்?';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Commands
  test('Pos_Fun_0010: Direct command', async ({ page }) => {
    const input = 'inge vaa';
    const expertOutput = 'இங்கே வா';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0011: Polite command', async ({ page }) => {
    const input = 'thayavu seithu ange sellavum';
    const expertOutput = 'தயவு செய்து அங்கே செல்லவும்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Informal Usage
  test('Pos_Fun_0012: Informal greeting', async ({ page }) => {
    const input = 'da enna panre?';
    const expertOutput = 'டா என்ன பண்றே?';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0013: Informal conversation', async ({ page }) => {
    const input = 'naan pakkalam nu nenaichean';
    const expertOutput = 'நான் பக்கலம் னு நெனச்சேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Mixed English Words
  test('Pos_Fun_0014: Tamil with English names', async ({ page }) => {
    const input = 'naan John udan pesuvaen';
    const expertOutput = 'நான் ஜான் உடன் பேசுவேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0015: Tamil with English technical words', async ({ page }) => {
    const input = 'computer la work pannuren';
    const expertOutput = 'கம்ப்யூட்டர் ல வொர்க் பண்ணுறேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Numbers
  test('Pos_Fun_0016: Sentence with numbers', async ({ page }) => {
    const input = 'enakku 5 books irukku';
    const expertOutput = 'எனக்கு 5 புக்ஸ் இருக்கு';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0017: Time with numbers', async ({ page }) => {
    const input = 'kaalai 6 manikku elunthiruppean';
    const expertOutput = 'காலை 6 மணிக்கு எழுந்திருப்பேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Punctuation
  test('Pos_Fun_0018: Sentence with comma', async ({ page }) => {
    const input = 'naan vanthen, pathen, jeyithen';
    const expertOutput = 'நான் வந்தேன், பத்தேன், ஜெயித்தேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0019: Sentence with exclamation', async ({ page }) => {
    const input = 'romba nandri!';
    const expertOutput = 'ரொம்ப நன்றி!';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Dates
  test('Pos_Fun_0020: Sentence with date', async ({ page }) => {
    const input = 'January 15 andru naan vandhen';
    const expertOutput = 'ஜனவரி 15 அன்று நான் வந்தேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Polite/Formal Usage
  test('Pos_Fun_0021: Formal greeting', async ({ page }) => {
    const input = 'vanakkam sir';
    const expertOutput = 'வணக்கம் சர்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0022: Polite request', async ({ page }) => {
    const input = 'thaayavu seithu udhavi seyyunga';
    const expertOutput = 'தாயவு செய்து உதவி செய்யுங்க';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Long Sentences
  test('Pos_Fun_0023: Moderately long sentence', async ({ page }) => {
    const input = 'naan kaalai ezhunthathum fresh aagi sapadu sapittu office ku kelambuvaen';
    const expertOutput = 'நான் காலை எழுந்ததும் ஃப்ரெஷ் ஆகி சாப்பாடு சாப்பிட்டு ஒஃபிஸ் கு கெலம்புவேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0024: Complex narrative', async ({ page }) => {
    const input = 'netru oru nimisham matum theivam enai kaapattirunthal indru naan inge iruppaen illai';
    const expertOutput = 'நெற்று ஒரு நிமிஷம் மட்டும் தெய்வம் எனை காப்பாட்டிருந்தால் இன்று நான் இங்கே இருப்பேன் இல்லை';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });
});
