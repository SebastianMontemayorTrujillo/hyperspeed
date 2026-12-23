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
  await click('Guía para familias');
  await click('Tarjetas sin pistas');
  const cards = page.locator('#cards');
  for (const symbols of ['IM', 'MI']) {
    assert.equal(await cards.locator('.symbols').textContent(), symbols);
    assert.ok(await page.evaluate(() => voice.paused));
    await click('Siguiente tarjeta');
  }
  assert.match(await cards.locator('.symbols').textContent(), /^(I[AEOU]|[AEOU]I)$/);
  await click('Siguiente tarjeta');
  assert.equal(await cards.locator('button.fruit').count(), 3);
  await cards.locator('button.fruit').first().click();
  assert.equal(await cards.getByRole('img', {name: 'Fresa', exact: true}).count(), 2);
  assert.equal(await page.evaluate(() => document.activeElement.ariaLabel), 'Cerrar guía');
  assert.ok(await page.evaluate(() => voice.paused));
  await click('Cerrar guía');
  assert.deepEqual(await page.evaluate(() => {
    const original = Object.freeze([1, 2, 3]);
    return shuffle(original).sort();
  }), [1, 2, 3]);
  await click('Escucha a Pío');
  await check('bienvenida');
  const checkSpokenOrder = async () => {
    const order = await page.locator('.choices button').evaluateAll(buttons => buttons.map(b => b.ariaLabel));
    const transcript = await page.evaluate(() => captions[message].toLowerCase());
    assert.ok(transcript.endsWith(order.join(', o ') + '?'), transcript);
  };
  await page.evaluate(() => { Math.random = () => 0.99; });
  await click('Lectura');
  await click('Escuchar');
  await check('pato-b');
  assert.equal(await page.locator('.choices button').first().getAttribute('aria-label'), 'luna');
  for (const [wrong, right] of [['luna', 'pala'], ['mano', 'lupa'], ['pato', 'mariposa'], ['mesa', 'mapa']]) {
    for (const answer of [wrong, right]) {
      await checkSpokenOrder();
      await click(answer);
    }
    const feedback = await page.evaluate(() => captions[message].toLowerCase());
    assert.ok(feedback.includes(right));
    if (right === 'mariposa') assert.doesNotMatch(feedback, /mapa/);
    await click('Seguir');
  }
  await exit();
  await page.evaluate(() => { Math.random = () => 0; });
  await click('Lectura');
  await click('Escuchar');
  for (const [wrong, right, clue] of [
    ['luna', 'pala', 'pa'], ['mano', 'lupa', 'lu'], ['pato', 'mariposa', 'ma'],
    ['mesa', 'mapa', 'parecidas'], ['P', 'M', 'eme']
  ]) {
    if (right === 'M') {
      assert.doesNotMatch(await page.locator('h1').innerText(), /eme/i);
      assert.doesNotMatch(await page.evaluate(() => captions[message]), /eme/i);
    } else await checkSpokenOrder();
    await click(wrong);
    await check('pista-' + clue);
    if (right !== 'M') await checkSpokenOrder();
    await click(right);
    await click('Seguir');
  }
  await check('fin-sonidos');
  await exit();
  for (const reversed of [false, true]) {
    await page.evaluate(reverse => {
      const pick = reverse ? 0.99 : 0;
      const draws = [pick, 0.99, pick, 0, pick, 0.99];
      Math.random = () => draws.shift() ?? pick;
    }, reversed);
    await click('Lectura');
    await click('Leer');
    for (const pair of [['luna', 'lupa'], ['mano', 'mapa'], ['pato', 'pala']]) {
      const [right, wrong] = reversed ? [...pair].reverse() : pair;
      const print = page.locator('.blend');
      assert.equal((await print.textContent()).toLowerCase(), right);
      const names = () => page.locator('.choices button').evaluateAll(btns => btns.map(b => b.ariaLabel));
      const choices = await names();
      assert.deepEqual(choices, pair[0] === 'mano' ? [...pair].reverse() : pair);
      assert.ok(!await page.evaluate(word => captions[message].toLowerCase().includes(word), right));
      await click(wrong);
      await check('pista-leer');
      assert.deepEqual(await names(), choices);
      await print.click();
      await check('silaba-' + right.slice(0, 2));
      await page.waitForFunction(part => message === 'silaba-' + part, right.slice(2));
      await page.waitForFunction(() => voice.ended && !document.querySelector('.blend[data-part]'));
      await print.click();
      await click(right);
      await check('lee-' + right);
      assert.equal(await page.locator('.matched .word').textContent(), right.toUpperCase());
      await click('Seguir');
    }
    await click('Ver dibujos');
    await click('oso');
    await click('Seguir');
    await check('fin-leer');
    await exit();
  }
  await click('Lectura');
  await click('Leer');
  await click('LUPA, escuchar por partes');
  await click('Guía para familias');
  assert.ok(await page.evaluate(() => voice.paused && !voice.onended));
  await click('Cerrar guía');
  await exit();
  await click('Contar');
  await click('Esconder');
  let layout;
  for (const [total, visible, hidden] of [[3, 1, 2], [3, 2, 1], [5, 2, 3]]) {
    assert.equal(await page.locator('.collection .art').count(), total);
    assert.equal(await page.locator('.plates').count(), 0);
    await click('Esconder fresas');
    await check(total === 3 ? 'ocultas-tres' : 'ocultas-cinco');
    const plates = page.locator('.plates button');
    const order = await plates.evaluateAll(buttons => buttons.map(b => b.ariaLabel));
    layout ??= order;
    assert.deepEqual(order, layout);
    assert.equal(await page.locator('.collection .art').count(), visible);
    assert.equal(await page.locator('.empty').count(), 0);
    await click(visible === 1 ? '1 fresa' : '2 fresas');
    await check('pista-ocultas');
    assert.equal(await page.locator('.empty').count(), hidden);
    assert.equal(await page.locator('.collection').getAttribute('aria-label'),
      total + ' lugares con ' + (visible === 1 ? '1 fresa' : '2 fresas'));
    await click(hidden === 1 ? '1 fresa' : hidden + ' fresas');
    await check('suma' + visible + hidden);
    assert.equal(await page.locator('.collection .art').count(), total);
    assert.equal(await page.locator('.inside .art').count(), hidden);
    assert.equal(await page.locator('h1').innerText(), visible + ' + ' + hidden + ' = ' + total);
    await click('Seguir');
  }
  await check('fin-esconder');
  await exit();
  await click('Contar');
  await click('Repartir');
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
  const sizes = [[768, 1024], [1024, 768]];
  for (const [visit, [width, height]] of sizes.entries()) {
    await page.setViewportSize({width, height});
    await tap('Escucha a Pío');
    await page.waitForFunction(() => voice.currentTime > 0 && !voice.paused);
    assert.match(await page.evaluate(() => captions.bienvenida), /tocar y arrastrar/);
    assert.ok(await page.evaluate(() => document.body.scrollHeight <= innerHeight + 1));
    await tap('Guía para familias');
    await tap('Tarjetas sin pistas');
    assert.ok(await page.evaluate(() => voice.paused));
    for (let i = 0; i < 3; i++) await tap('Siguiente tarjeta');
    await tap('Quitar fresa 2');
    assert.equal(await page.locator('#cards .fruit:visible').count(), 2);
    await tap('Cerrar guía');
    await tap('Lectura');
    await tap('Escuchar');
    for (const answer of ['pala', 'lupa', 'mariposa', 'mapa', 'M']) {
      await tap(answer);
      if (answer === 'mariposa') {
        assert.equal(await page.locator('.matched b').last().textContent(), 'ma');
        const wordFits = () => page.locator('.matched div').last().evaluate(el => el.scrollWidth <= el.clientWidth);
        assert.ok(await wordFits());
        await page.setViewportSize({width: 320, height: 560});
        assert.ok(await wordFits(), 'MARIPOSA fits the card on a narrow screen');
        await page.setViewportSize({width, height});
      }
      await tap('Seguir');
    }
    await exit();
    await tap('Lectura');
    await tap('Leer');
    for (let i = 0; i < 3; i++) {
      const word = (await page.locator('.blend').textContent()).toLowerCase();
      if (i === 0) {
        await tap(word.toUpperCase() + ', escuchar por partes');
        await page.waitForFunction(part => message === 'silaba-' + part && voice.currentTime > 0, word.slice(2));
      }
      await tap(word);
      await tap('Seguir');
    }
    const [actor, object] = (await page.locator('.sentence').textContent()).match(/pato|oso/g);
    await tap('Ver dibujos');
    await tap(await page.evaluate(() => message) === 'frase-quien' ? actor : object);
    await tap('Seguir');
    assert.equal(await page.evaluate(() => message), 'fin-leer');
    await exit();
    await tap('Contar');
    await tap('Esconder');
    const problems = visit === 0 ? [[3, 1, 2], [3, 2, 1], [5, 2, 3]] : [[5, 2, 3], [5, 3, 2], [4, 3, 1]];
    for (const [total, visible, hidden] of problems) {
      assert.equal(await page.locator('.collection .art').count(), total);
      await tap('Esconder fresas');
      assert.equal(await page.evaluate(() => message), {3: 'ocultas-tres', 4: 'ocultas-cuatro', 5: 'ocultas-cinco'}[total]);
      assert.equal(await page.locator('.collection .art').count(), visible);
      await tap(hidden === 1 ? '1 fresa' : hidden + ' fresas');
      assert.equal(await page.evaluate(() => message), 'suma' + visible + hidden);
      assert.equal(await page.locator('h1').innerText(), visible + ' + ' + hidden + ' = ' + total);
      await tap('Seguir');
    }
    assert.equal(await page.evaluate(() => message), 'fin-esconder');
    await exit();
    await tap('Contar');
    await tap('Repartir');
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
