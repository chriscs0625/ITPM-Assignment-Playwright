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

test.describe('Negative Functional Tests - Thanglish to Tamil', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Clear textarea if needed
    const inputBox = page.locator('textarea');
    await inputBox.click();
    await inputBox.fill('');
  });

  // Joined Words (No Spaces)
  test('Neg_Fun_0001: Joined words without spaces', async ({ page }) => {
    const input = 'naanschoolkupoguren';
    const expertOutput = 'நானஸ்கூல்குபோகுறேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Neg_Fun_0002: Multiple joined words', async ({ page }) => {
    const input = 'vanakkameppidiirukinga';
    const expertOutput = 'வனக்கமெப்பிடிஇருகிங்க';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Heavy Slang
  test('Neg_Fun_0003: Slang-heavy sentence', async ({ page }) => {
    const input = 'machan mass scene da';
    const expertOutput = 'மச்சன் மாஸ் ஸ்சீன் டா';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Neg_Fun_0004: Mixed slang and formal', async ({ page }) => {
    const input = 'da semma gethu pa';
    const expertOutput = 'டா செம்ம கெத்து பா';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Long Paragraph
  test('Neg_Fun_0005: Long paragraph test', async ({ page }) => {
    const input = 'naan oru naal oru oor ku ponen ange romba azhagana idam irundhathu andha oorla niraiya makkal nalla irunthanga ellarum nalla varravaetranga aanal oru problem indha oor la sila peruku thanglish theriyala adhanala avanga enna solluranga nu puriyala appo thaan enakku thamizh la pesanum nu thonuchu adhukku nalla practice venumnu nenachen adhaan ippo intha website la practice senji paakkuren';
    const expertOutput = 'நான் ஒரு நாள் ஒரு ஊர் கு போனேன் அங்கே ரொம்ப அழகன இடம் இருந்தது அந்த ஊர்ல நிறைய மக்கள் நல்ல இருந்தாங்க எல்லாரும் நல்ல வர்றவேற்றாங்க ஆனால் ஒரு ப்ரோப்லெம் இந்த ஊர் ல சில பேருக்கு தாங்லிஷ் தெரியல அதனால அவங்க என்ன சொல்லுறாங்க னு புரியல அப்போ தான் எனக்கு தமிழ் ல பேசணும் னு தோனுச்சு அதுக்கு நல்ல ப்ராக்டிஸ் வேணும்னு நெனச்சேன் அதான் இப்போ இந்த வெப்சைட் ல ப்ராக்டிஸ் செஞ்சி பாக்குறேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Formatting Issues
  test('Neg_Fun_0006: Extra spaces between words', async ({ page }) => {
    const input = 'naan    school   ku    poguren';
    const expertOutput = 'நான்    ஸ்கூல்   கு    போகுறேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Neg_Fun_0007: Mixed case input', async ({ page }) => {
    const input = 'NAAN School Ku PoGuReN';
    const expertOutput = 'நான் ஸ்கூல் கு போகுறேன்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Special Characters
  test('Neg_Fun_0008: Input with special characters', async ({ page }) => {
    const input = 'naan@ school# ku% poguren&';
    const expertOutput = 'நான்@ ஸ்கூல்# கு% போகுறேன்&';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Ambiguous Words
  test('Neg_Fun_0009: Ambiguous transliteration', async ({ page }) => {
    const input = 'avan padikka poraan';
    const expertOutput = 'அவன் படிக்க போறான்';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });

  // Incomplete Sentences
  test('Neg_Fun_0010: Incomplete sentence fragment', async ({ page }) => {
    const input = 'naan... avan...';
    const expertOutput = 'நான்... அவன்...';
    const actualOutput = await typeAndConvert(page, input);
    expect(actualOutput).toBe(expertOutput);
  });
});
