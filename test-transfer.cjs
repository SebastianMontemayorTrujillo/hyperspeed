const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

test('fresh questions, two per day, difficulty, exhaustion and first-attempt evidence', () => {
  const source = readFileSync(__dirname + '/js/progress.js', 'utf8');
  const { bank, plan, independent, firstChoice, validLog } = runInNewContext(source +
    '\n;({bank, plan, independent, firstChoice, validLog})');
  const day = '2026-01-01';
  const pools = Object.values(bank).flat();
  assert.equal(new Set(pools.map(item => item.id)).size, pools.length);
  const pictures = bank.read.flatMap(i => i.choices);
  assert.equal(new Set(pictures).size, pictures.length);
  assert.ok(pictures.every(w => !['mapa','mano','luna','lupa','pato','pala','mesa','mariposa'].includes(w)));
  for (const item of bank.math) {
    assert.ok(!['3-1','3-2','5-2','5-3','4-3','5-1'].includes(item.id));
    assert.equal(item.solution, item.total - item.outside);
    assert.ok(item.solution > 0 && item.solution <= 5);
  }
  for (const pool of [bank.read, bank.math]) {
    const log = [];
    const start = plan(pool, log, day);
    assert.equal(start.item.level, 1);
    const entry = {id:start.item.id, day, first:null, help:false, note:''};
    log.push(entry);
    assert.ok(!independent(entry));
    assert.notEqual(plan(pool, log, day).item.id, entry.id);
    firstChoice(entry, start.item.solution);
    assert.ok(independent(entry));
    const up = plan(pool, log, day, true);
    const repeated = [entry, {...entry, id:up.item.id, first:up.item.solution, help:true}];
    const retry = plan(pool, repeated, day, false, entry.id);
    assert.equal(retry.fresh,false);
    assert.ok(retry.item, 'after two exposures a missed review must have a follow-up');
    assert.notEqual(retry.item.id, entry.id);
    const down = plan(pool, log, day, false);
    assert.equal(up.item.level, 2);
    assert.equal(down.item.level, 0);
    assert.equal(plan(pool, log, day, false).fresh, true);
    entry.note = 'help';
    assert.ok(!independent(entry));
    entry.note = 'miss';
    assert.ok(!independent(entry));
    assert.ok(validLog(log));
    entry.note = '';
    const assisted = {id:down.item.id, day, first:null, help:true, note:''};
    firstChoice(assisted, down.item.solution);
    assert.ok(!independent(assisted));
    const missed = {...assisted, first:null, help:false};
    const wrong = pool === bank.read ? down.item.choices[1] : (down.item.solution === 1 ? 2 : 1);
    firstChoice(missed, wrong);
    firstChoice(missed, down.item.solution);
    assert.equal(missed.first, wrong);
    assert.ok(!independent(missed));
    log.push(missed);
    assert.equal(plan(pool, log, day).fresh, false);
    assert.equal(plan(pool, log, '2026-01-02').fresh, true);
    assert.ok(validLog(log));
    assert.ok(!validLog([...log, entry]));
    assert.ok(!validLog([{...entry, first:'<img src=x>'}]));
    for (const item of pool) {
      if (!log.find(e => e.id === item.id)) log.push({...entry,id:item.id,first:item.solution});
    }
    const exhausted = plan(pool, log, '2026-01-03');
    assert.equal(exhausted.fresh, false);
    assert.ok(validLog(log));
  }
});

const { chromium, webkit } = require('playwright');
const { pathToFileURL } = require('node:url');

for (const tablet of [false,true]) test('adaptive challenges and family report on ' + (tablet ? 'tablet' : 'desktop'), async t => {
  const browser = await (tablet ? webkit : chromium).launch(tablet ? {} : {channel: process.env.CHANNEL || 'chrome'});
  t.after(() => browser.close());
  const page = await browser.newPage({isMobile:tablet,hasTouch:tablet,viewport:tablet?{width:768,height:1024}:{width:1200,height:715}});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(4000);
  const url = 'http://ipad.test/';
  await page.route(/^https?:/, r => {
    if (r.request().url() === url) return r.fulfill({path:__dirname + '/dist/ipad/index.html'});
    errors.push(r.request().url()); return r.abort();
  });
  await page.goto(tablet ? url : pathToFileURL(__dirname + '/dist/hyperspeed.html').href);
  const press = name => page.getByRole('button',{name,exact:true})[tablet?'tap':'click']();
  const log = () => page.evaluate(() => JSON.parse(localStorage.getItem(logKey)));
  const challenge = async area => { await press(area); await press('Reto'); };
  const read = () => page.locator('.challenge-word').textContent();
  const home = () => press('Volver al valle');
  await challenge('Sonidos');
  const word = await read();
  assert.equal(await page.locator('.choices button').count(), 0);
  assert.equal((await log())[0].first, null);
  await press('Ver dibujos');
  assert.ok(await page.locator('.choices img').evaluateAll(ims=>ims.length===2 && ims.every(im=>im.naturalWidth>0)));
  await press(word);
  await press('Seguir');
  const harder = await read();
  assert.notEqual(word, harder);
  assert.equal(await page.evaluate(w=>items.get(w).level,harder),2);
  await page.locator('.challenge-word').click();
  await press('Ver dibujos');
  await press(harder);
  await press('Seguir');
  assert.equal((await log())[1].help,true);
  await home();
  await page.reload();
  await challenge('Sonidos');
  assert.ok(await page.getByText('Repaso',{exact:true}).isVisible());
  assert.equal((await log()).length,2);
  await home();
  await challenge('Contar');
  await press('Esconder fresas');
  const hidden = await page.evaluate(()=>items.get(attempts.at(-1).id).solution);
  assert.ok(hidden>=2);
  await press('Poner una fresa');
  await press('Revisar mi plato');
  for(let i=1;i<hidden;i++) await press('Poner una fresa');
  await press('Revisar mi plato');
  await press('Seguir');
  assert.equal((await log())[2].first,1);
  assert.equal(await page.evaluate(()=>items.get(attempts.at(-1).id).level),0);
  await home();
  await press('Guía para familias');
  await press('Ver avances');
  assert.equal(await page.locator('#report .record').count(),3);
  assert.match(await page.locator('#report').innerText(),/Con pista/);
  await page.locator('#report select').last().selectOption('help');
  await page.reload();
  assert.equal((await log())[0].note,'help');
  await press('Dibujar');
  await page.locator('.paper svg').click();
  await press('Guía para familias');
  await press('Ver avances');
  await press('Borrar avances');
  await press('Cancelar');
  assert.equal((await log()).length,4);
  await press('Borrar avances');
  await press('Sí, borrar');
  assert.equal(await log(),null);
  await press('Cerrar guía');
  assert.equal(await page.locator('.paper polyline').count(),1);
  await page.reload();
  assert.equal(await page.evaluate(()=>attempts.length),0);
  assert.deepEqual(errors,[]);
});

test('later days use different items and unobserved work stays separate', async t => {
  const browser = await chromium.launch({channel:process.env.CHANNEL || 'chrome'});
  t.after(() => browser.close());
  const page = await browser.newPage({offline:true});
  const file = pathToFileURL(__dirname + '/dist/hyperspeed.html').href;
  await page.goto(file);
  await page.evaluate(() => {
    localDay = () => '2026-01-01';
    home.hidden = false;
    challenge('read');
    document.querySelector('.next').click();
    document.querySelector('[aria-label="' + attempts[0].id + '"]').click();
    document.querySelector('.next').click();
    valley();
  });
  await page.reload();
  const entries = await page.evaluate(() => {
    localDay = () => '2026-01-02';
    home.hidden = false;
    challenge('read');
    document.querySelector('.next').click();
    document.querySelector('[aria-label="' + attempts[2].id + '"]').click();
    document.querySelector('#family').click();
    document.querySelector('#progress').click();
    return attempts;
  });
  assert.equal(entries.length,3);
  assert.equal(new Set(entries.map(e => e.id)).size,3);
  assert.equal(entries[1].first,null);
  assert.equal(entries[2].day,'2026-01-02');
  const summary = await page.locator('.summaries section').first().innerText();
  assert.match(summary,/En días posteriores · 1 de 1/);
  assert.match(summary,/Sin respuesta · 1/);
  assert.match(summary,/En voz alta · 0 de 2/);
  await page.evaluate(() => { Storage.prototype.removeItem = () => { throw Error('blocked'); }; });
  await page.locator('.clear').click();
  await page.locator('.erase').click();
  assert.match(await page.locator('.confirm').innerText(),/No se pudo borrar/);
  assert.equal(await page.evaluate(()=>attempts.length),3);
});

test('limited storage stays playable and a damaged history never becomes HTML', async t => {
  const browser = await chromium.launch({channel:process.env.CHANNEL || 'chrome'});
  t.after(() => browser.close());
  for (const broken of [true,false]) {
    const page = await browser.newPage({offline:true});
    await page.addInitScript(invalid => {
      if(invalid) localStorage.setItem('hyperspeed.retos.v1','[{"id":"<img onerror=alert(1)>"}]');
      else Object.defineProperty(window,'localStorage',{get(){throw Error('unavailable')}});
    },broken);
    await page.goto(pathToFileURL(__dirname + '/dist/hyperspeed.html').href);
    assert.equal(await page.evaluate(()=>attempts.length),0);
    await page.evaluate(()=>{home.hidden=false;challenge('math');});
    await page.locator('.basket').click();
    await page.locator('.add').click();
    await page.locator('.done').click();
    await page.locator('#family').click();
    await page.locator('#progress').click();
    assert.match(await page.locator('.storage').innerText(),/No se pudo/);
    assert.equal(await page.locator('#report img').count(),0);
    assert.equal(await page.evaluate(()=>attempts[0].first),1);
    await page.close();
  }
});

test('a month of visits never labels a replay as new or leaves the next turn empty', () => {
  const source = readFileSync(__dirname + '/js/progress.js', 'utf8');
  const { bank, plan } = runInNewContext(source + '\n;({bank,plan})');
  for(const pool of Object.values(bank)) {
    for (const pass of [() => true, () => false, n => n%3 === 0]) {
      const log = [];
      for(let d=1;d<=30;d++){
        const day = '2026-01-' + String(d).padStart(2,'0');
        for(let visit=0;visit<3;visit++) {
          let previous, success;
          for (let turn=0;turn<2;turn++) {
            const {item,fresh} = plan(pool,log,day,success,previous);
            assert.ok(item);
            assert.notEqual(item.id,previous);
            assert.equal(fresh,!log.some(e=>e.id===item.id));
            success=pass(d+turn+visit);
            if(fresh) log.push({id:item.id, day, first:item.solution, help:!success, note:''});
            previous=item.id;
          }
        }
        assert.ok(log.filter(entry=>entry.day===day).length<=2);
      }
    }
  }
});
