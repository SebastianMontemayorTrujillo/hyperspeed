const { test } = require('node:test');
const assert = require('node:assert/strict');
const { webkit } = require('playwright');

test('build the hidden set, then check and correct it', async t => {
  const browser = await webkit.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.setDefaultTimeout(4000);
  await page.route('http://ipad.test/', route => route.fulfill({ path: __dirname + '/dist/ipad/index.html' }));
  await page.goto('http://ipad.test/');
  await page.context().setOffline(true);
  const button = name => page.getByRole('button', { name, exact: true });
  const count = selector => page.locator(selector).count();
  const fits = async () => assert.ok(await page.evaluate(() =>
    document.body.scrollHeight <= innerHeight + 1 && document.body.scrollWidth <= innerWidth + 1));
  const add = button('Poner una fresa');
  const undo = button('Quitar una fresa');
  const check = button('Revisar mi plato');
  const sizes = [[768, 1024], [1024, 768], [320, 560]];
  const pairs = [[2, 1], [4, 1], [4, 2], [5, 4], [6, 1], [6, 2], [6, 3], [6, 4], [6, 5]];
  for (const [i, [total, outside]] of pairs.entries()) {
    const [width, height] = sizes[i % sizes.length];
    await page.setViewportSize({ width, height });
    await page.evaluate(({item, showText}) => {
      home.hidden = false;
      subtitles.checked = showText;
      window.answers = [];
      hiddenProblem(item, {
        answer: n => answers.push([n, stage.querySelectorAll('.empty').length, message]),
        next: () => answers.push('next')
      });
    }, { item: {total, outside}, showText: i % 2 === 0 });
    const word = {2:'dos', 4:'cuatro', 5:'cinco', 6:'seis'}[total];
    assert.equal(await count('.collection .art'), total);
    assert.equal(await page.evaluate(() => message), 'grupo-' + word);
    await fits();
    await button('Esconder fresas').tap();
    assert.equal(await count('.picnic .collection .art'), outside);
    assert.equal(await count('.answer-plate .art, .empty, .plates'), 0);
    assert.equal(await count('#stage button'), 3);
    assert.ok(await undo.isDisabled() && await check.isDisabled());
    await page.waitForFunction(() => voice.readyState >= 2 && !voice.error);
    await fits();
    const hidden = total - outside;
    const expected = [];
    let n = 0;
    if (total === 6) {
      for (; n < 5; n++) await add.tap();
      assert.ok(await add.isDisabled());
      if (hidden === 5) { await undo.tap(); n--; }
      assert.equal(await count('.empty'), 0);
      await check.tap();
      expected.push([n, 0, 'arma-' + word]);
      assert.equal(await count('.empty'), hidden);
      assert.equal(await count('.answer-plate .art'), n);
      await fits();
    }
    for (; n > hidden; n--) await undo.tap();
    for (; n < hidden; n++) await add.tap();
    await check.tap();
    expected.push([n, total === 6 ? hidden : 0, total === 6 ? 'pista-arma' : 'arma-' + word]);
    assert.deepEqual(await page.evaluate(() => answers), expected);
    assert.equal(await page.locator('h1').innerText(), outside + ' + ' + hidden + ' = ' + total);
    assert.equal(await count('.inside .art'), hidden);
    assert.equal(await page.evaluate(() => message), 'suma' + outside + hidden);
    await page.waitForFunction(() => voice.readyState >= 2 && !voice.error);
    await fits();
    await button('Seguir').tap();
    assert.deepEqual(await page.evaluate(() => answers), [...expected, 'next']);
  }
  assert.deepEqual(errors, []);
});
