const { test } = require('node:test');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { chromium, webkit } = require('playwright');

const abc = 'abcdefghijklmnñopqrstuvwxyz';
const game = pathToFileURL(__dirname + '/dist/hyperspeed.html').href;

test('each letter has two forms, a pictured model and two spoken prompts, outside Reto', async t => {
  const browser = await chromium.launch({channel:process.env.CHANNEL || 'chrome'});
  t.after(() => browser.close());
  const page = await browser.newPage({offline:true});
  await page.goto(game);
  assert.equal(await page.locator('.adventures button').first().textContent(),'Lectura');
  const rows = await page.evaluate(async () => {
    const result = [];
    stage.querySelector('.adventures button').click();
    stage.querySelector('.routes button').click();
    const held = bank.read.flatMap(row => row.choices);
    for (const letter of [...document.querySelectorAll('.alphabet button')]) {
      letter.click();
      const card = stage.querySelector('.model');
      const img = card.querySelector('img');
      if (img) await img.decode();
      const word = card.querySelector('.example').textContent;
      const id = message;
      stage.querySelector('.next').click();
      const choices = [...stage.querySelectorAll('.choices button')].map(b => b.textContent);
      result.push([letter.textContent, card.querySelector('b').textContent, choices,
        !held.includes(word), img ? img.naturalWidth > 0 : !!card.querySelector('use'),
        [id,message].every(key => clips[key] && captions[key])]);
    }
    return result;
  });
  assert.equal(rows.length,27);
  for (const [i, [forms, mark, choices, fresh, image, audio]] of rows.entries()) {
    const lower = abc[i], upper = lower.toUpperCase();
    assert.equal(forms, upper + lower);
    assert.equal(mark, lower);
    assert.equal(new Set(choices).size,3);
    assert.ok(choices.includes(upper));
    assert.ok(fresh && image && audio, lower);
  }
  assert.deepEqual(await page.evaluate(() => [...letterPath].sort()), [...abc].sort());
});

test('touch practice, delayed first choice, retry, reload, progression and family reset', async t => {
  const browser = await webkit.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({hasTouch:true,isMobile:true,viewport:{width:768,height:1024}});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(3500);
  await page.route('http://ipad.test/', route => route.fulfill({path:__dirname+'/dist/ipad/index.html'}));
  await page.goto('http://ipad.test/');
  const tap = name => page.getByRole('button',{name,exact:true}).tap();
  const play = async day => {
    await page.reload();
    await page.evaluate(d => { localDay = () => d; }, day);
    await tap('Lectura');
    await tap('Letras');
    assert.ok(await page.evaluate(() => document.body.scrollHeight <= innerHeight + 1));
    await tap('Con Pío');
  };
  const sound = () => page.evaluate(() => message);
  const records = () => page.evaluate(() => JSON.parse(localStorage.getItem(letterKey)));
  await play('2026-01-01');
  assert.equal(await sound(),'abc-m');
  await tap('Seguir');
  await tap('M');
  await tap('m');
  assert.equal(await sound(),'junta-ma');
  await page.waitForFunction(() => voice.currentTime > .76 && !voice.error && document.querySelector('.joining .active')?.textContent === 'a');
  assert.equal(await page.locator('.joining .active').textContent(), 'a');
  await page.waitForFunction(() => voice.currentTime > 1.45 && document.querySelector('.joining .active')?.textContent === 'ma');
  assert.equal(await page.locator('.joining .active').textContent(), 'ma');
  await tap('Seguir');
  assert.equal(await sound(),'dime-mi');
  await tap('ma');
  assert.equal(await sound(),'junta-mi');
  await tap('mi');
  assert.equal(await sound(),'junta-mi');
  await tap('Seguir');
  assert.equal(await sound(),'fin-letras');
  assert.equal((await records())[0].first,null);
  await play('2026-01-01');
  assert.equal(await sound(),'abc-m');
  await page.setViewportSize({width:1024,height:768});
  await play('2026-01-02');
  assert.equal(await sound(),'busca-m');
  assert.equal(await page.locator('.model,.choices img').count(),0);
  const other = (await page.locator('.choices button').allTextContents()).find(c => c !== 'm');
  await tap(other);
  await tap('m');
  assert.equal((await records())[0].first,other);
  assert.equal(await sound(),'abc-m');
  await play('2026-01-02');
  assert.equal(await sound(),'abc-m','a retry after a miss must not unlock a new letter');
  await play('2026-01-03');
  await play('2026-01-03');
  assert.equal(await sound(),'abc-m','leaving a check is not a successful answer');
  await play('2026-01-04');
  await tap('m');
  assert.equal(await sound(),'abc-a');
  assert.equal((await records())[0].first,'m');
  await tap('Guía para familias');
  await tap('Ver avances');
  assert.match(await page.locator('#report').innerText(), /A la primera · M/);
  assert.equal(await page.evaluate(() => localStorage.getItem(logKey)),null);
  await tap('Borrar avances');
  await tap('Sí, borrar');
  assert.equal(await records(),null);
  await tap('Cerrar guía');
  assert.ok(await page.locator('.hero').isVisible());
  assert.deepEqual(errors,[]);
});

test('the guided path reaches every letter and keeps reviewing without new records', async t => {
  const browser = await chromium.launch({channel:process.env.CHANNEL || 'chrome'});
  t.after(() => browser.close());
  const page = await browser.newPage({offline:true});
  await page.goto(game);
  const days = await page.evaluate(() => {
    const sessions = [];
    for (let i=0; i<55; ++i) {
      localDay = () => new Date(2026,0,i+1,12).toISOString().slice(0,10);
      dailyLetter();
      if (message.startsWith('busca-')) {
        const target = message.slice(6).replace('enye','ñ');
        [...stage.querySelectorAll('button')].find(b => b.textContent === target).click();
      }
      sessions.push([message,letters.length]);
    }
    return {sessions,path:letterPath,correct:letters.every(r=>r.first===r.letter)};
  });
  assert.ok(days.correct);
  days.sessions.forEach(([message,count], i) => {
    assert.equal(count,Math.min(27,i+1));
    assert.equal(message,'abc-' + days.path[i < 27 ? i : (i-1)%27].replace('ñ','enye'));
  });
  await page.evaluate(() => {
    localStorage.setItem('unrelated','keep');
    challenge('math');
    const remove = Storage.prototype.removeItem;
    Storage.prototype.removeItem = function(key) {
      if (key === letterKey) throw Error('blocked');
      remove.call(this,key);
    };
    document.querySelector('#family').click();
    document.querySelector('#progress').click();
    report.querySelector('.clear').click();
    report.querySelector('.erase').click();
  });
  assert.match(await page.locator('.confirm').innerText(), /No se pudo borrar/);
  assert.deepEqual(await page.evaluate(() => [attempts.length,letters.length,localStorage.getItem('unrelated')]),[0,27,'keep']);
  await page.evaluate(() => localStorage.setItem(letterKey,'[{"letter":"<img src=x>"}]'));
  await page.reload();
  assert.ok(await page.evaluate(() => !lettersSaved && letters.length === 0));
});
