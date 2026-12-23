const alphabet = 'abcdefghijklmnñopqrstuvwxyz';
const letterPath = 'maieouslpntdfñbvjcqkzghryxw';
const examples = 'abeja barco conejo delfín elefante fresa gallina helado isla jirafa kiwi luna mano nido piña oso pato queso ratón sol tortuga uva violín wifi taxi yoyó zapato'.split(' ');
const letterKey = 'hyperspeed.letras.v1';
let letters = [];
let lettersSaved = true;

function loadLetters() {
  try {
    const rows = JSON.parse(localStorage.getItem(letterKey) ?? '[]');
    const validDate = day => typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day);
    const validLetter = ch => typeof ch === 'string' && ch.length === 1 && alphabet.includes(ch);
    if (!Array.isArray(rows) || rows.length > alphabet.length ||
        !rows.every(r => validLetter(r?.letter) && validDate(r.started) && validDate(r.day) &&
          (r.first === null || validLetter(r.first))) ||
        new Set(rows.map(r => r.letter)).size !== rows.length) throw Error('Letras inválidas');
    letters = rows;
  } catch {
    lettersSaved = false;
  }
}
loadLetters();

function markLetter(letter, first) {
  let row = letters.find(r => r.letter === letter);
  if (!row) {
    row = {letter, started:localDay(), first:null};
    letters.push(row);
  }
  row.day = localDay();
  if (first !== undefined) row.first = first;
  if (!lettersSaved) return;
  try {
    localStorage.setItem(letterKey, JSON.stringify(letters));
  } catch {
    lettersSaved = false;
  }
}

function alphabetMenu() {
  show('El abecedario', `<button class="daily">${art('chick')}Con Pío${art('arrow')}</button>
    <div class="alphabet">${[...alphabet].map(ch => `<button>${ch.toUpperCase()}<span>${ch}</span></button>`).join('')}</div>`);
  stage.querySelector('.daily').onclick = dailyLetter;
  stage.querySelectorAll('.alphabet button').forEach((btn,i) => {
    btn.onclick = () => modelLetter(alphabet[i]);
  });
  say('abecedario');
}

function dailyLetter() {
  const today = localDay();
  const current = letters.find(r => r.started === today) || letters.find(r => r.day === today);
  if (current) return modelLetter(current.letter);
  const unseen = [...letterPath].find(ch => !letters.some(r => r.letter === ch));
  const due = letters.filter(r => r.day < today).sort((a,b) => a.day.localeCompare(b.day));
  const review = due.find(r => r.first !== r.letter) || due[0];
  if (!review) return modelLetter(unseen || letters.at(-1).letter);
  const ch = review.letter;
  // Reserve this check before the prompt. Leaving and coming back is practice.
  markLetter(ch);
  findLetter(ch, correct => modelLetter(correct && unseen ? unseen : ch), true);
}

function letterClip(ch) {
  return ch === 'ñ' ? 'enye' : ch;
}

function modelLetter(ch) {
  markLetter(ch);
  const word = examples[alphabet.indexOf(ch)];
  const name = word.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const picture = name === 'fresa' ? art('berry') : pictures[name] ? challengeArt(name) : art(name);
  show('Mira y escucha', `<div class="model">
    <span class="forms">${ch.toUpperCase()} <span>${ch}</span></span>
    ${picture}<span class="example">${word.replace(ch,`<b>${ch}</b>`)}</span></div>`);
  next('abc-' + letterClip(ch), () => findLetter(ch.toUpperCase(),
    () => findLetter(ch, () => joinSounds(ch))));
}

// Hold the consonant still. Change only the vowel and let the child try before modeling it.
function joinSounds(ch) {
  if (!'maeiou'.includes(ch)) return finish('fin-letras');
  const vowel = ch === 'm' ? 'a' : ch;
  const first = 'm' + vowel;
  const target = 'm' + ({a:'i',e:'o',i:'a',o:'u',u:'e'})[vowel];
  function model(part, action) {
    show('Junta los sonidos', `<div class="joining"><span>m</span> <span>${part[1]}</span> ${art('arrow')} <span>${part}</span></div>`);
    next('junta-' + part, action);
  }
  model(first, () => {
    show('¿Dónde dice…?', `<div class="row choices letter-choices">${shuffle([first,target]).map(part =>
      `<button>${part}</button>`).join('')}</div><div role="status" class="hint"></div>`);
    stage.querySelectorAll('.choices button').forEach(button => {
      button.onclick = () => {
        if (button.textContent !== target) return hint('junta-' + target, 'm  ' + target[1] + ' → ' + target);
        model(target, () => finish('fin-letras'));
      };
    });
    say('dime-' + target);
  });
}

// Use the GCompris Spanish level 6 and 12 letter contrasts (CC0), with three choices.
function findLetter(target, done, delayed = false) {
  const ch = target.toLowerCase();
  const pool = ['bdgqpnmu','emnñopq','aeiou'].find(group => group.includes(ch)) || alphabet;
  const alternatives = shuffle([...pool.replace(ch,'')]).slice(0,2);
  const choices = shuffle([ch,...alternatives]).map(c => target === ch ? c : c.toUpperCase());
  show('¿Dónde está?', `<div class="row choices letter-choices">${choices.map(c =>
    `<button>${c}</button>`).join('')}</div><div role="status" class="hint"></div>`);
  let first = true;
  stage.querySelectorAll('.choices button').forEach(button => {
    button.onclick = () => {
      const answer = button.textContent;
      if (first && delayed) markLetter(ch, answer);
      if (answer === target) return done(first);
      first = false;
      hint('abc-' + letterClip(ch), `${ch.toUpperCase()}  ${ch} · ${examples[alphabet.indexOf(ch)]}`);
    };
  });
  say('busca-' + letterClip(ch));
}

function letterReport() {
  const list = rows => rows.map(r => r.letter.toUpperCase()).join(' · ') || '—';
  return `<h3>Letras vistas · ${letters.length} de 27</h3>
    <p>${list(letters)}</p>
    <p>Al volver otro día, Pío pide una minúscula por su nombre entre tres opciones. Aquí aparece el primer intento de la última prueba contestada de cada letra.</p>
    <p>A la primera · ${list(letters.filter(r => r.first === r.letter))}<br>
    Para practicar · ${list(letters.filter(r => r.first && r.first !== r.letter))}</p>
    <p>Reconocer la letra es un paso. Prueben también a juntar sus sonidos en una palabra nueva.</p>`;
}
