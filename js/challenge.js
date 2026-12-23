const logKey = 'hyperspeed.retos.v1';
let attempts = [];
let saved = true;
const mode = document.querySelector('#mode');
const report = document.querySelector('#report');

function loadAttempts() {
  try {
    const value = JSON.parse(localStorage.getItem(logKey) ?? '[]');
    if (!validLog(value)) throw new Error('Historial inválido');
    attempts = value;
  } catch {
    saved = false;
  }
}
loadAttempts();

function saveAttempts() {
  if (!saved) return;
  try {
    localStorage.setItem(logKey, JSON.stringify(attempts));
  } catch {
    saved = false;
  }
}

// A reset or another player's turn in a second tab must not be overwritten by a stale question.
window.addEventListener('storage', e => {
  if (e.key !== null && e.key !== logKey && e.key !== letterKey) return;
  if (!mode.hidden || stage.querySelector('.model,.letter-choices,.joining')) valley();
  if (saved && e.key !== letterKey) loadAttempts();
  if (lettersSaved && e.key !== logKey) loadLetters();
  if (!report.hidden) showReport();
});

function localDay() {
  const now = new Date();
  return new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0,10);
}

function challenge(area, previous) {
  const day = localDay();
  const {item, fresh} = plan(bank[area], attempts, day, previous && independent(previous), previous?.id);
  const entry = {id:item.id, day, first:null, help:false, note:''};
  if (fresh) {
    // Reserve on presentation, even if the child exits without answering.
    attempts.push(entry);
    saveAttempts();
  }
  mode.hidden = false;
  mode.textContent = fresh ? 'Nuevo' : 'Repaso';
  const trial = {
    help() {
      if (entry.first !== null) return;
      entry.help = true;
      if (fresh) saveAttempts();
    },
    answer(value) {
      if (entry.first !== null) return;
      firstChoice(entry, value);
      if (fresh) saveAttempts();
    },
    next() {
      if (!previous) return challenge(area, entry);
      mode.hidden = true;
      finish('reto-listo');
    }
  };
  if (area === 'read') readChallenge(item, trial);
  else hiddenProblem(item, trial);
}

function challengeArt(name) {
  return `<img class="art" alt="" src="data:image/svg+xml;base64,${pictures[name]}">`;
}

function readChallenge(item, trial) {
  const word = item.solution;
  const prompt = `<button class="blend challenge-word" aria-label="${word.toUpperCase()}, escuchar ayuda">${word}${art('speaker')}</button>`;
  const ask = () => {
    trial.help();
    say('reto-' + word);
  };
  show('¿Qué dice aquí?', prompt);
  stage.querySelector('.challenge-word').onclick = ask;
  next('reto-leer', () => {
    show('Elige el dibujo', prompt + `<div class="row choices">${shuffle(item.choices).map(name =>
      `<button aria-label="${name}">${challengeArt(name)}</button>`).join('')}</div><div role="status" class="hint"></div>`);
    stage.querySelector('.challenge-word').onclick = ask;
    stage.querySelectorAll('.choices button').forEach(button => {
      button.onclick = () => {
        const answer = button.getAttribute('aria-label');
        trial.answer(answer);
        if (answer !== word) return hint('reto-' + word, 'Escucha y vuelve a intentar.');
        show('¡Lo encontraste!', `<div class="row matched"><div>${challengeArt(word)}
          <span class="word">${word}</span></div></div>`);
        next('reto-' + word, trial.next);
      };
    });
    say('reto-dibujo');
  });
  stage.querySelector('.next').setAttribute('aria-label','Ver dibujos');
}
