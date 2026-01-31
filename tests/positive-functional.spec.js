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

test.describe('Positive Functional Tests - Thanglish to Tamil', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Clear textarea if needed
    const inputBox = page.locator('textarea');
    await inputBox.click();
    await inputBox.fill('');
  });

  test('Pos_Fun_0001: Convert negation statement', async ({ page }, testInfo) => {
    const input = 'naan veetukku pokavila';
    const expertOutput = 'நான் வீட்டுக்கு போகவில்லை';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0002: Convert simple need statement', async ({ page }, testInfo) => {
    const input = 'avanukku sapadu vendum';
    const expertOutput = 'அவனுக்கு சாப்பாடு வேண்டும்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0003: Convert complex sentence with reason', async ({ page }, testInfo) => {
    const input = 'naan veetukku pokavila ennenil mazhai peikirathu';
    const expertOutput = 'நான் வீட்டுக்கு போகவில்லை ஏன்னெனில் மழை பெய்கிறது';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0004: Convert conditional sentence', async ({ page }, testInfo) => {
    const input = 'avan vanthal naan varuven';
    const expertOutput = 'அவன் வந்தால் நான் வருவேன்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0005: Convert question about wellbeing', async ({ page }, testInfo) => {
    const input = 'appa eppdi irukirar?';
    const expertOutput = 'அப்பா எப்படி இருக்கிறார்?';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0006: Convert location-based command', async ({ page }, testInfo) => {
    const input = 'ankei nillu';
    const expertOutput = 'அங்கேய் நில்லு';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0007: Convert sentence with name', async ({ page }, testInfo) => {
    const input = 'maran thann athai seithaan';
    const expertOutput = 'மாறன் தான் அதை செய்தான்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0008: Convert future action with name', async ({ page }, testInfo) => {
    const input = 'keerthi ithai seivan';
    const expertOutput = 'கீர்த்தி இதை செய்வான்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0009: Convert polite help request', async ({ page }, testInfo) => {
    const input = 'konjam uthavi seyvirgalaa?';
    const expertOutput = 'கொஞ்சம் உதவி செய்வீர்களா?';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0010: Convert future intention statement', async ({ page }, testInfo) => {
    const input = 'naan niththira kollappogiren';
    const expertOutput = 'நான் நித்திரை கொள்ளப்போகிறேன்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0011: Convert adverb-based command', async ({ page }, testInfo) => {
    const input = 'methuvaka vaa';
    const expertOutput = 'மெதுவாக வா';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0012: Convert time-based future statement', async ({ page }, testInfo) => {
    const input = 'naan nalakku poven';
    const expertOutput = 'நான் நாளைக்கு போவேன்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0013: Convert plural negative statement', async ({ page }, testInfo) => {
    const input = 'naangal pokamadom';
    const expertOutput = 'நாங்கள் போகமாடோம்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0014: Convert emotion expression', async ({ page }, testInfo) => {
    const input = 'romba romba sandhoshama naan iruken';
    const expertOutput = 'ரொம்ப ரொம்ப சந்தோஷமா நான் இருக்கேன்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0015: Convert acknowledgement statement', async ({ page }, testInfo) => {
    const input = 'purinjuthu naan paaththukolluren';
    const expertOutput = 'புரிஞ்சுது நான் பாத்துகொள்ளுறேன்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0016: Convert greeting with multiple spaces', async ({ page }, testInfo) => {
    const input = 'vanakkam    en   peyar kumar';
    const expertOutput = 'வணக்கம்    என்   பெயர் குமார்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0017: Convert compound question', async ({ page }, testInfo) => {
    const input = 'naan padam paarka nalaikku pokiren yarum vaaringala?';
    const expertOutput = 'நான் படம் பார்க்க நாளைக்கு போகிறேன் யாரும் வாரீங்களா?';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0018: Convert complex desire statement', async ({ page }, testInfo) => {
    const input = 'naanum unnoda nadanthu vara virumbukiren nee pora idathukku';
    const expertOutput = 'நானும் உன்னோட நடந்து வர விரும்புகிறேன் நீ போற இடத்துக்கு';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0019: Convert casual greeting question', async ({ page }, testInfo) => {
    const input = 'Eppadi Sugam? romba naal aachu paathu';
    const expertOutput = 'எப்படி சுகம்? ரொம்ப நாள் ஆச்சு பாத்து';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0020: Convert morning greeting', async ({ page }, testInfo) => {
    const input = 'Kaalai vanakkam, nallaa thoongineengala?';
    const expertOutput = 'காலை வணக்கம், நல்லா தூங்கினீங்களா?';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0021: Convert compound sentence about sun', async ({ page }, testInfo) => {
    const input = 'suriyan kilakl uthikkum merkil maraindhu pogum';
    const expertOutput = 'சூரியன் கிழக்கில் உதிக்கும் மேற்கில் மறைந்து போகும்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0022: Convert informal slang phrase', async ({ page }, testInfo) => {
    const input = 'viduda machan ellam pathukalam';
    const expertOutput = 'விடுடா மச்சான் எல்லாம் பாத்துக்கலாம்';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0023: Convert reassurance statement', async ({ page }, testInfo) => {
    const input = 'bayapadaadha, naan irukken unkku';
    const expertOutput = 'பயப்படாத, நான் இருக்கேன் உனக்கு';
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });

  test('Pos_Fun_0024: Convert multi-paragraph long text', async ({ page }, testInfo) => {
    const input = `naan romba naalaaga indha vishayatha patri yosichchitu irundhen
enna seiyanumunu  epdi nadakkanumunu pala vishayam manasukkulla odittu irundhuchu

ovvoru naalum ithai patriye ninaichchitu irundhen aana sariyana mudivu edukka mudiyala

kadaisila romba yosichchu porumaiyaa sindhichchu oru thelivaana mudivukku vandhen appo manasu romba nimmadhi adainjuthu`;
    const expertOutput = `நான் ரொம்ப நாளாக இந்த விஷயத்தை பற்றி யோசிச்சிட்டு இருந்தேன்
என்ன செய்யனுமுனு  எப்படி நடக்கனுமுனு பல விஷயம் மனசுக்குள்ள ஓடிட்டு இருந்துச்சு

ஒவ்வொரு நாளும் இதை பற்றியே நினைச்சிட்டு இருந்தேன் ஆனா சரியான முடிவு எடுக்க முடியல

கடைசில ரொம்ப யோசிச்சு பொறுமையா சிந்திச்சு ஒரு தெளிவான முடிவுக்கு வந்தேன் அப்போ மனசு ரொம்ப நிம்மதி அடைஞ்சுது`;
    const actualOutput = await typeAndConvert(page, input, testInfo);
    expect(actualOutput).toBe(expertOutput);
  });
});