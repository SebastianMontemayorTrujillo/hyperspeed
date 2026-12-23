const stage = document.querySelector('#stage');
const home = document.querySelector('#home');
const listen = document.querySelector('#listen');
const guide = document.querySelector('dialog');
const audioStatus = document.querySelector('#audio-status');
const caption = document.querySelector('#caption');
const subtitles = document.querySelector('#subtitles');
const voice = new Audio();
let message = 'bienvenida';

function updateCaption() {
  caption.textContent = captions[message];
  caption.hidden = !subtitles.checked;
  document.body.classList.toggle('subtitled', subtitles.checked);
}

subtitles.onchange = updateCaption;

function stopParts() {
  voice.onended = voice.ontimeupdate = null;
  stage.querySelector('.joining .active')?.classList.remove('active');
  stage.querySelector('.blend')?.removeAttribute('data-part');
}

function say(id) {
  stopParts();
  message = id;
  updateCaption();
  audioStatus.hidden = true;
  voice.src = 'data:audio/mpeg;base64,' + clips[id];
  const joining = stage.querySelector('.joining');
  if (joining && id.startsWith('junta-')) {
    // All five recordings place the vowel at 0.76 s and the blend at 1.45 s.
    voice.ontimeupdate = () => {
      const part = voice.currentTime < .76 ? 0 : voice.currentTime < 1.45 ? 1 : 2;
      joining.querySelectorAll('span').forEach((el,i) => el.classList.toggle('active',i === part));
    };
    voice.onended = stopParts;
  }
  voice.play().catch(error => {
    if (error.name !== 'AbortError') audioStatus.hidden = false;
  });
}

function art(id) {
  return `<svg class="art" aria-hidden="true"><use href="#${id}"/></svg>`;
}

function focusSpace() {
  stage.querySelector('.space')?.focus({preventScroll: true});
}
listen.onclick = () => {
  if (message.startsWith('silaba-')) return stage.querySelector('.blend').click();
  say(message);
  focusSpace();
};
const cards = document.querySelector('#cards');
const instructions = document.querySelector('#instructions');
guide.onclose = () => {
  cards.hidden = true;
  report.hidden = true;
  instructions.hidden = false;
  focusSpace();
};
document.querySelector('#family').onclick = () => {
  stopParts();
  voice.pause();
  guide.showModal();
};
home.onclick = valley;

document.querySelector('#practice').onclick = () => {
  // GCompris levels-es.json, level 1 (CC0). Use only unambiguous vowels here.
  const letters = 'a|e|i|o|u|y'.toUpperCase().split('|');
  const other = shuffle(letters.filter(l => l !== 'I' && l !== 'Y'))[0];
  const trials = [['I', 'M'], ['M', 'I'], shuffle(['I', other])];
  instructions.hidden = true;
  cards.hidden = false;
  guide.scrollTop = 0;
  function advance() {
    const pair = trials.shift();
    if (pair) {
      cards.innerHTML = '<div class="row symbols">' + pair.map(l => '<span>' + l + '</span>').join('') +
        '</div><button aria-label="Siguiente tarjeta">' + art('arrow') + '</button>';
      const arrow = cards.querySelector('button');
      arrow.onclick = advance;
      arrow.focus({preventScroll: true});
    } else {
      cards.innerHTML = '<div class="row symbols">' + [1, 2, 3].map(n =>
        '<button class="fruit" aria-label="Quitar fresa ' + n + '">' + art('berry') + '</button>'
      ).join('') + '</div>';
      const row = cards.querySelector('.symbols');
      row.querySelectorAll('button').forEach(button => {
        button.onclick = () => {
          row.innerHTML = ('<span class="fruit" role="img" aria-label="Fresa">' + art('berry') + '</span>').repeat(2);
          guide.querySelector('form button').focus({preventScroll: true});
        };
      });
      row.querySelector('button').focus({preventScroll: true});
    }
  }
  advance();
};

function show(title, content) {
  stage.innerHTML = `<h1 tabindex="-1">${title}</h1>${content}`;
  if (!home.hidden) stage.querySelector('h1').focus({preventScroll: true});
}

function valley() {
  mode.hidden = true;
  stopParts();
  voice.pause();
  message = 'bienvenida';
  updateCaption();
  audioStatus.hidden = true;
  home.hidden = true;
  show('El valle de Pío', `
    <button class="hero" aria-label="Escucha a Pío">${art('chick')}${art('speaker')}</button>
    <div class="row adventures">
      <button>${art('pato')}Lectura</button>
      <button>${art('berry')}Contar</button>
      <button>${art('colors')}Dibujar</button>
      <button>${art('computer')}Compu</button>
    </div>`);
  stage.querySelector('.hero').onclick = () => say('bienvenida');
  const start = [soundsMenu, countMenu, drawGame, computer];
  stage.querySelectorAll('.adventures button').forEach((button, i) => {
    button.onclick = () => {
      home.hidden = false;
      start[i]();
    };
  });
}

function next(id, action) {
  const button = document.createElement('button');
  button.className = 'next';
  button.setAttribute('aria-label', 'Seguir');
  button.innerHTML = art('arrow');
  button.onclick = action;
  stage.append(button);
  say(id);
}

function finish(id) {
  const [title, caption] = {
    'reto-listo': ['¡Terminamos por hoy!', 'Inventa un reto para alguien en casa.'],
    'fin-esconder': ['¡Encontraste las fresas!', 'Dibuja cuatro estrellas. Tapa algunas con tu mano. ¿Cuántas escondiste?'],
    'fin-letras': ['¡Encontraste la letra!', 'Dibújala en el aire con el dedo. Búscala en un cuento.'],
    'fin-leer': ['¡Descubriste las palabras!', 'Dibuja una luna. ¿Cómo cambiarías LUNA para que diga LUPA?'],
    'fin-sonidos': ['¡Todos en el nido!', 'Busca algo que empiece como mano.'],
    'fin': ['¡Todos merendaron!', 'Dibuja animales y reparte frutas de papel. ¿Y si llega uno más?'],
    'fin-dibujo': ['¡Tu dibujo está listo!', 'En papel, dibuja una casa para un pollito gigante.'],
    'fin-compu': ['¡Pío llegó a casa!', 'Da un saltito como Pío y vuelve a tu nido.']
  }[id];
  const drawing = stage.querySelector('.paper');
  show(title, `<div class="flock">${art(id === 'fin-sonidos' ? 'nested' : 'chick').repeat(id === 'fin-sonidos' ? 5 : 1)}</div>
    <p class="note"><strong>Ahora, sin pantalla</strong>${caption}</p>`);
  if (drawing) {
    drawing.inert = true;
    drawing.classList.add('finished');
    stage.querySelector('.flock').replaceWith(drawing);
  }
  say(id);
}

function hint(id, text) {
  stage.querySelector('.hint').textContent = text;
  say(id);
}

function choose(title, clip, area, ...routes) {
  routes.push([challengeArt('estrella'), 'Reto', () => challenge(area)]);
  show(title, '<div class="row adventures routes">' +
    routes.map(([picture, name]) => '<button>' + picture + name + '</button>').join('') +
    '</div>');
  stage.querySelectorAll('button').forEach((button, i) => { button.onclick = routes[i][2]; });
  say(clip);
}

function soundsMenu() {
  choose('Vamos a leer', 'elige-letras', 'read',
    ['<span class="letter-art" aria-hidden="true">ABC</span>', 'Letras', alphabetMenu],
    [art('pato'), 'Escuchar', () => sounds(0)],
    ['<span class="letter-art" aria-hidden="true">MA</span>', 'Leer', () => readWord(0)]);
}

// Adapted from onecourse OC_Sm3c and OC_Segblend by alan (2016–17), Apache-2.0.
// Choose the word before shuffling. Spanish syllables are optional help, with the whole word saved for feedback.
const readingPairs = [['luna', 'lupa'], ['mano', 'mapa'], ['pato', 'pala']];

function readWord(i) {
  const pair = readingPairs[i];
  const word = pair[Math.floor(Math.random() * pair.length)];
  const options = shuffle(pair);
  const parts = [word.slice(0, 2), word.slice(2)];
  show('¿Qué dice aquí?', `
    <button class="blend" aria-label="${word.toUpperCase()}, escuchar por partes"><span>${parts[0]}</span><span>${parts[1]}</span>${art('speaker')}</button>
    <div class="row choices">
      ${options.map(w => `<button aria-label="${w}">${art(w)}</button>`).join('')}
    </div>
    <div role="status" class="hint"></div>`);
  const label = stage.querySelector('.blend');
  function playPart(index) {
    say('silaba-' + parts[index]);
    label.dataset.part = index;
    voice.onended = () => index === 0 ? playPart(1) : stopParts();
  }
  label.onclick = () => playPart(0);
  stage.querySelectorAll('.choices button').forEach((button, j) => {
    button.onclick = () => {
      if (options[j] !== word) return hint('pista-leer', 'Escucha el final.');
      show('¡Lo encontraste!', `<div class="row matched"><div>${art(word)}
        <span class="word">${parts[0].toUpperCase()}<b>${parts[1].toUpperCase()}</b></span></div></div>`);
      next('lee-' + word, () => i + 1 < readingPairs.length ? readWord(i + 1) : readSentence());
    };
  });
  say(i ? 'leer-solo' : 'leer');
}

// Each pair follows the spoken order of its first recording.
const pairs = [
  ['pato', 'pato', ['pala', 'luna'], 'pa'],
  ['luna', 'luna', ['mano', 'lupa'], 'lu'],
  ['mano', 'mano', ['mariposa', 'pato'], 'ma', 'mariposa'],
  ['parecidas', 'mano', ['mesa', 'mapa'], 'ma'],
  ['letra', 'mesa', ['M', 'P'], 'eme']
];

function sounds(i) {
  const [audio, target, choices, syllable, feedback = syllable] = pairs[i];
  const letter = audio === 'letra';
  const reverse = Math.random() >= 0.5;
  const take = reverse && !letter ? '-b' : '';
  const options = reverse ? [...choices].reverse() : choices;
  const match = letter ? 'M' : choices.find(w => w.startsWith(syllable));
  const progress = n => `<div class="trail" role="img" aria-label="${n} de 5 pollitos en casa">
    ${art('nested').repeat(n)}${art('nest').repeat(pairs.length - n)}</div>`;
  const word = w => `<span class="word"><b>${w.slice(0, letter ? 1 : 2)}</b>${w.slice(letter ? 1 : 2)}</span>`;
  const question = audio === 'parecidas' ? '¿Cuál empieza con la misma sílaba?' : '¿Cuál empieza igual?';
  show(letter ? '¿Con qué letra empieza?' : question, `
    ${progress(i)}
    <div class="clue" role="img" aria-label="${target}">${art(target)}</div>
    <div class="row choices">
      ${options.map(w => `<button aria-label="${w}">${letter ? w : art(w)}</button>`).join('')}
    </div>
    <div role="status" class="hint"></div>`);
  stage.querySelectorAll('.choices button').forEach((btn, index) => {
    btn.onclick = () => {
      if (options[index] !== match) {
        const clue = audio === 'parecidas' ? 'parecidas' : syllable;
        hint('pista-' + clue + take, letter ? 'M de MANO' : `Escucha el inicio · ${syllable.toUpperCase()}`);
        return;
      }
      const words = letter ? ['mano', 'mapa', 'mesa'] : [target, match];
      show(letter ? '¡La eme!' : '¡Suenan igual al inicio!', progress(i + 1) +
        `<div class="row matched">${words.map(w => `<div>${art(w)}${word(w)}</div>`).join('')}</div>`);
      next(feedback, () => i + 1 < pairs.length ? sounds(i + 1) : finish('fin-sonidos'));
    };
  });
  say(audio + take);
}

function bird(berries) {
  return `<span class="bird">${art('chick')}<span>${art('berry').repeat(berries)}</span></span>`;
}

// Adapted from jsPsych 6.3.1, jspsych.js lines 2200–2218. MIT notice in LICENSE.
function shuffle(array) {
  const copy = array.slice();
  let m = copy.length;
  while (m > 1) {
    const i = Math.floor(Math.random() * m--);
    [copy[m], copy[i]] = [copy[i], copy[m]];
  }
  return copy;
}

function countMenu() {
  choose('¿Jugamos con las fresas?', 'elige-numeros', 'math',
    [art('berry'), 'Repartir', () => count(0)],
    [art('basket'), 'Esconder', () => hideBerries(0, shuffle([1, 2, 3]))]);
}

function berryLabel(n) {
  return n === 1 ? '1 fresa' : n + ' fresas';
}

function fruitPlates(order) {
  return '<div class="row plates">' + order.map(n =>
    `<button aria-label="${berryLabel(n)}">${renderFruitDiceGrid(n)}</button>`
  ).join('') + '</div><div role="status" class="hint"></div>';
}

// Hold the total fixed first, then hold the visible part fixed.
const basketSets = [
  [[3, 1, 'grupo-tres'], [3, 2, 'otra-tres'], [5, 2, 'grupo-cinco']],
  [[5, 2, 'grupo-cinco'], [5, 3, 'otra-cinco'], [4, 3, 'grupo-cuatro']]
];
let basketSet = 0;

function hideBerries(i, plates) {
  const rounds = basketSets[basketSet];
  const [total, outside, prompt] = rounds[i];
  const hidden = total - outside;
  const fruit = art('berry');
  show('Cuenta las fresas', `
    <div class="collection" role="img" aria-label="${berryLabel(total)}">${fruit.repeat(total)}</div>
    <button class="basket" aria-label="Esconder fresas">${art('basket')}${art('arrow')}</button>`);
  say(prompt);
  stage.querySelector('.basket').onclick = () => {
    show('¿Cuántas se escondieron?', `
      <div class="row picnic">
        <div class="collection" role="img" aria-label="${berryLabel(outside)} afuera">${fruit.repeat(outside)}</div>
        ${art('basket')}
      </div>` + fruitPlates(plates));
    say({3: 'ocultas-tres', 4: 'ocultas-cuatro', 5: 'ocultas-cinco'}[total]);
    stage.querySelectorAll('.plates button').forEach((button, j) => {
      button.onclick = () => {
        if (plates[j] !== hidden) {
          const row = stage.querySelector('.collection');
          row.innerHTML = fruit.repeat(outside) + '<span class="empty"></span>'.repeat(hidden);
          row.setAttribute('aria-label', total + ' lugares con ' + berryLabel(outside));
          return hint('pista-ocultas', 'Cuenta los lugares vacíos.');
        }
        show(`${outside} + ${hidden} = ${total}`, `
          <div class="collection" role="img" aria-label="${berryLabel(outside)} afuera y ${berryLabel(hidden)} adentro">
            ${fruit.repeat(outside)}<span class="inside">${fruit.repeat(hidden)}</span>
          </div>`);
        next('suma' + outside + hidden, () => {
          if (i + 1 < rounds.length) return hideBerries(i + 1, plates);
          basketSet = (basketSet + 1) % basketSets.length;
          finish('fin-esconder');
        });
      };
    });
  };
}

const snacks = [[3, 0, 'inicio', 'tres'], [5, 0, 'cinco', 'todos'], [5, 1, 'faltan', 'cuatro']];

function count(i, order = shuffle([3, 4, 5])) {
  const [total, fed, prompt, answer] = snacks[i];
  // Keep the plates fixed between the two five-chick problems.
  const plates = i === 0 ? shuffle([2, 3, 4]) : order;
  const birds = n => `<div class="row birds" role="img" aria-label="${total} pollitos, ${n} con fresa">
    ${bird(1).repeat(n)}${bird(0).repeat(total - n)}</div>`;
  show(fed ? 'Uno ya tiene fresa. ¿Cuántas faltan?' : 'Una fresa para cada pollito', birds(fed) + fruitPlates(plates));
  stage.querySelectorAll('.plates button').forEach((btn, index) => {
    btn.onclick = () => {
      const chosen = plates[index];
      if (chosen < total - fed) return hint('pocas', 'Faltan fresas. Busca más.');
      if (chosen > total - fed) return hint('muchas', 'Sobran fresas. Busca menos.');
      show('¡Una para cada quien!', birds(total));
      next(answer, () => i + 1 < snacks.length ? count(i + 1, order) : share());
    };
  });
  say(prompt);
}

function share() {
  const servings = shuffle([2, 1, 0]);
  show('¿Quién puede compartir?', `<div class="row sharing">
    ${servings.map(n => `<button aria-label="Pollito con ${n} ${n === 1 ? 'fresa' : 'fresas'}">${bird(n)}</button>`).join('')}
    </div><div role="status" class="hint"></div>`);
  let giving = false;
  stage.querySelectorAll('.sharing button').forEach((btn, index) => {
    btn.onclick = () => {
      if (!giving) {
        if (servings[index] !== 2) return hint('comparte', 'Busca al que tiene dos.');
        giving = true;
        btn.classList.add('giving');
        stage.querySelector('h1').textContent = '¿A quién le damos una?';
        hint('destino', 'Elige al que sigue con hambre.');
      } else if (servings[index] !== 0) {
        hint('vacio', 'Busca al que no tiene ninguna.');
      } else {
        show('¡Un solo movimiento!', `<div class="row birds">${bird(1).repeat(3)}</div>`);
        next('justo', () => finish('fin'));
      }
    };
  });
  say('reparto');
}

function computer() {
  show(tablet ? 'Toca a Pío' : 'Haz clic en Pío', `<div class="row lesson">${tablet ? '' : art('mouse')}
    <button class="pio" aria-label="Pío">${art('chick')}</button></div>`);
  stage.querySelector('button').onclick = moveChick;
  say('raton');
}

function moveChick() {
  show('Lleva a Pío al nido', `<div class="row lesson">
    <button class="pio" aria-label="Mover a Pío">${art('chick')}</button>${art('arrow')}
    <button class="nest" aria-label="Nido">${art('nest')}</button></div>`);
  const pio = stage.querySelector('.pio');
  const nest = stage.querySelector('.nest');
  pio.onclick = () => say('nido');
  nest.onclick = spacebar;
  pio.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    pio.setPointerCapture(e.pointerId);
    pio.onpointermove = move => {
      pio.style.transform = `translate(${move.clientX - e.clientX}px,${move.clientY - e.clientY}px)`;
    };
    pio.onpointerup = up => {
      const rect = nest.getBoundingClientRect();
      if (up.clientX >= rect.left && up.clientX <= rect.right &&
          up.clientY >= rect.top && up.clientY <= rect.bottom) spacebar();
    };
  };
  pio.onlostpointercapture = () => {
    pio.onpointermove = pio.onpointerup = null;
    pio.style.transform = '';
  };
  say('nido');
}

function spacebar() {
  show(tablet ? 'Toca la barra para saltar' : 'Presiona la barra espaciadora', `<div class="perch">${art('nested')}</div>
    <button class="space" aria-label="Barra espaciadora">Espacio</button>`);
  const key = stage.querySelector('.space');
  key.focus({preventScroll: true});
  key.onclick = () => finish('fin-compu');
  say('tecla');
}

valley();
