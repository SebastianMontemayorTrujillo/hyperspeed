const { test } = require('node:test');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

test('four offline adventures, hints, audio and keyboard', async t => {
  const browser = await chromium.launch({ channel: process.env.CHANNEL || 'chrome' });
  t.after(() => browser.close());
  const page = await browser.newPage({ offline: true, reducedMotion: 'reduce' });
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', r => { if (/^https?:/.test(r.url())) errors.push(r.url()); });
  await page.goto(pathToFileURL(__dirname + '/dist/hyperspeed.html').href);
  const click = name => page.getByRole('button', { name, exact: true }).click();
  const check = async name => {
    assert.equal(await page.evaluate(() => message), name);
    await page.waitForFunction(() => voice.readyState >= 2 && !voice.error);
  };
  const exit = () => click('Volver al valle');
  await click('Escucha a Pío');
  await check('bienvenida');
  await page.evaluate(() => { Math.random = () => 0.99; });
  await click('Sonidos');
  await check('pato-b');
  assert.equal(await page.locator('.choices button').first().getAttribute('aria-label'), 'luna');
  for (const [wrong, right] of [['luna', 'pala'], ['mano', 'lupa'], ['pato', 'mapa'], ['mesa', 'mapa']]) {
    const order = await page.locator('.choices button').evaluateAll(buttons => buttons.map(b => b.ariaLabel));
    for (const answer of [wrong, right]) {
      const transcript = await page.evaluate(() => captions[message].toLowerCase());
      assert.ok(transcript.endsWith(order.join(', o ') + '?'));
      await click(answer);
    }
    await click('Seguir');
  }
  await exit();
  await page.evaluate(() => { Math.random = () => 0; });
  await click('Sonidos');
  for (const [wrong, right, clue] of [
    ['luna', 'pala', 'pa'], ['mano', 'lupa', 'lu'], ['pato', 'mapa', 'ma'],
    ['mesa', 'mapa', 'parecidas'], ['P', 'M', 'eme']
  ]) {
    if (right === 'M') {
      assert.doesNotMatch(await page.locator('h1').innerText(), /eme/i);
      assert.doesNotMatch(await page.evaluate(() => captions[message]), /eme/i);
    }
    await click(wrong);
    await check('pista-' + clue);
    await click(right);
    await click('Seguir');
  }
  await check('fin-sonidos');
  await exit();
  await click('Contar');
  await click('2 fresas');
  await check('pocas');
  await click('4 fresas');
  await check('muchas');
  let order;
  for (const n of [3, 5, 4]) {
    const labels = await page.locator('.plates button').evaluateAll(buttons => buttons.map(b => b.ariaLabel));
    if (n === 5) order = labels;
    if (n === 4) assert.deepEqual(labels, order);
    await click(n + ' fresas');
    assert.equal(await page.locator('.bird span .art').count(), n === 3 ? 3 : 5);
    await click('Seguir');
  }
  await click('Pollito con 1 fresa');
  await check('comparte');
  await click('Pollito con 2 fresas');
  await click('Pollito con 1 fresa');
  await check('vacio');
  await click('Pollito con 0 fresas');
  await click('Seguir');
  await check('fin');
  await exit();
  await click('Dibujar');
  await page.locator('.paper svg').click();
  await click('Deshacer el último trazo');
  assert.equal(await page.locator('polyline').count(), 0);
  await page.locator('.paper svg').focus();
  for (const key of ['Space', 'ArrowRight', 'ArrowDown', 'Space']) await page.keyboard.press(key);
  await click('Terminé mi dibujo');
  await check('fin-dibujo');
  assert.equal(await page.locator('.paper polyline').count(), 1);
  await exit();
  for (const drag of [false, true]) {
    await click('Compu');
    await click('Pío');
    if (drag) await page.locator('.pio').dragTo(page.locator('.nest'));
    else await click('Nido');
    await check('tecla');
    await click('Escuchar de nuevo');
    await page.keyboard.press('Space');
    await check('fin-compu');
    await exit();
  }
  assert.deepEqual(errors, []);
});

test('iPad touch edition, portrait and landscape', async t => {
  const browser = await require('playwright').webkit.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ hasTouch: true, isMobile: true });
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const url = 'http://ipad.test/';
  await page.route('**/*', route => {
    if (route.request().url() === url) return route.fulfill({ path: __dirname + '/dist/ipad/index.html' });
    errors.push(route.request().url());
    return route.abort();
  });
  await page.goto(url);
  await page.context().setOffline(true);
  const tap = name => page.getByRole('button', { name, exact: true }).tap();
  const exit = () => tap('Volver al valle');
  for (const [width, height] of [[768, 1024], [1024, 768]]) {
    await page.setViewportSize({width, height});
    await tap('Escucha a Pío');
    await page.waitForFunction(() => voice.currentTime > 0 && !voice.paused);
    assert.match(await page.evaluate(() => captions.bienvenida), /tocar y arrastrar/);
    assert.ok(await page.evaluate(() => document.body.scrollHeight <= innerHeight + 1));
    await tap('Sonidos');
    for (const answer of ['pala', 'lupa', 'mapa', 'mapa', 'M']) {
      await tap(answer);
      await tap('Seguir');
    }
    await exit();
    await tap('Contar');
    for (const n of [3, 5, 4]) {
      await tap(n + ' fresas');
      await tap('Seguir');
    }
    await tap('Pollito con 2 fresas');
    await tap('Pollito con 0 fresas');
    await tap('Seguir');
    await exit();
    await tap('Dibujar');
    await page.locator('.paper svg').tap();
    await tap('Terminé mi dibujo');
    assert.equal(await page.locator('.paper polyline').count(), 1);
    await exit();
    await tap('Compu');
    await tap('Pío');
    await tap('Nido');
    await tap('Barra espaciadora');
    assert.equal(await page.evaluate(() => message), 'fin-compu');
    await exit();
  }
  assert.deepEqual(errors, []);
});
