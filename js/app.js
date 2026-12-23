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

function say(id) {
  message = id;
  updateCaption();
  audioStatus.hidden = true;
  voice.src = 'data:audio/mpeg;base64,' + clips[id];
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
  say(message);
  focusSpace();
};
guide.onclose = focusSpace;
document.querySelector('#family').onclick = () => {
  voice.pause();
  guide.showModal();
};
home.onclick = valley;

function show(title, content) {
  stage.innerHTML = `<h1 tabindex="-1">${title}</h1>${content}`;
  if (!home.hidden) stage.querySelector('h1').focus({preventScroll: true});
}

function valley() {
  voice.pause();
  message = 'bienvenida';
  updateCaption();
  audioStatus.hidden = true;
  home.hidden = true;
  show('El valle de Pío', `
    <button class="hero" aria-label="Escucha a Pío">${art('chick')}${art('speaker')}</button>
    <div class="row adventures">
      <button>${art('pato')}Sonidos</button>
      <button>${art('berry')}Contar</button>
      <button>${art('colors')}Dibujar</button>
      <button>${art('computer')}Compu</button>
    </div>`);
  stage.querySelector('.hero').onclick = () => say('bienvenida');
  const start = [() => sounds(0), () => count(0), drawGame, computer];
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

// Each pair follows the spoken order of its first recording.
const pairs = [
  ['pato', 'pato', ['pala', 'luna'], 'pa'],
  ['luna', 'luna', ['mano', 'lupa'], 'lu'],
  ['mano', 'mano', ['mapa', 'pato'], 'ma'],
  ['parecidas', 'mano', ['mesa', 'mapa'], 'ma'],
  ['letra', 'mesa', ['M', 'P'], 'eme']
];

function sounds(i) {
  const [audio, target, choices, syllable] = pairs[i];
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
      next(syllable, () => i + 1 < pairs.length ? sounds(i + 1) : finish('fin-sonidos'));
    };
  });
  say(audio + take);
}

function bird(berries) {
  return `<span class="bird">${art('chick')}<span>${art('berry').repeat(berries)}</span></span>`;
}

function shuffle(values) {
  for (let i = values.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

const snacks = [[3, 0, 'inicio', 'tres'], [5, 0, 'cinco', 'todos'], [5, 1, 'faltan', 'cuatro']];

function count(i, order = shuffle([3, 4, 5])) {
  const [total, fed, prompt, answer] = snacks[i];
  // Keep the plates fixed between the two five-chick problems.
  const plates = i === 0 ? shuffle([2, 3, 4]) : order;
  const birds = n => `<div class="row birds" role="img" aria-label="${total} pollitos, ${n} con fresa">
    ${bird(1).repeat(n)}${bird(0).repeat(total - n)}</div>`;
  show(fed ? 'Uno ya tiene fresa. ¿Cuántas faltan?' : 'Una fresa para cada pollito', birds(fed) + `
    <div class="row plates">
      ${plates.map(n => `<button aria-label="${n} fresas">${renderFruitDiceGrid(n)}</button>`).join('')}
    </div>
    <div role="status" class="hint"></div>`);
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
