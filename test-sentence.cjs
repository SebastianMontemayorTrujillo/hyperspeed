const { test } = require('node:test');
const assert = require('node:assert/strict');
const { webkit } = require('playwright');

test('reading a sentence offline distinguishes who looks from whom they see', async t => {
  const browser = await webkit.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
  page.setDefaultTimeout(4000);
  await page.route('http://ipad.test/', route => route.fulfill({ path: __dirname + '/dist/ipad/index.html' }));
  await page.goto('http://ipad.test/');
  await page.context().setOffline(true);
  const tap = name => page.getByRole('button', { name, exact: true }).tap();
  const printed = page.locator('.sentence');
  const heard = async () => {
    await page.waitForFunction(() => voice.readyState >= 2 && !voice.error);
    return page.evaluate(() => captions[message]);
  };
  const fits = async () => assert.ok(await page.evaluate(() =>
    document.body.scrollHeight <= innerHeight + 1 && document.body.scrollWidth <= innerWidth + 1));
  for (const [first, last, order] of [['oso', 'pato', 0], ['pato', 'oso', .9]]) {
    for (const [question, answer, wrong, role] of [
      ['¿Quién está mirando?', first, last, 0], ['¿A quién mira?', last, first, .9]
    ]) {
      for (const side of [0, .9]) {
        await page.setViewportSize(side ? { width: 1024, height: 768 } : { width: 320, height: 560 });
        await page.evaluate(draws => {
          home.hidden = false;
          subtitles.checked = true;
          Math.random = () => draws.shift();
          readSentence();
        }, [order, role, side]);
        const sentence = `El ${first} mira al ${last}.`;
        assert.equal(await printed.innerText(), sentence);
        assert.equal(await page.locator('.choices').count(), 0);
        assert.doesNotMatch(await heard(), /oso|pato/);
        await fits();
        if (side) {
          await printed.tap();
          assert.equal(await heard(), sentence);
        }
        await tap('Ver dibujos');
        assert.equal(await page.locator('h1').innerText(), question);
        assert.equal(await heard(), question);
        assert.equal(await printed.innerText(), sentence);
        await page.locator('.choices img').evaluate(image => image.decode());
        const choices = () => page.locator('.choices button').evaluateAll(btns => btns.map(b => b.ariaLabel));
        const orderShown = await choices();
        assert.deepEqual(orderShown, side ? ['pato', 'oso'] : ['oso', 'pato']);
        await tap(wrong);
        assert.deepEqual(await choices(), orderShown);
        assert.ok(await page.locator('.hint').innerText());
        assert.doesNotMatch(await heard(), /oso|pato/);
        await fits();
        await printed.tap();
        assert.equal(await heard(), sentence);
        await tap(answer);
        assert.equal(await heard(), sentence);
        assert.equal(await page.locator('.matched .word').textContent(), answer);
        await fits();
        await tap('Seguir');
        assert.equal(await page.evaluate(() => message), 'fin-leer');
      }
    }
  }
  assert.equal(await page.evaluate(() => localStorage.length), 0);
});
