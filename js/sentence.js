function readSentence() {
  const animals = ['pato', 'oso'];
  const [subject, object] = shuffle(animals);
  const askWho = Math.random() < .5;
  const question = askWho ? 'frase-quien' : 'frase-a-quien';
  const answer = askWho ? subject : object;
  const model = 'frase-' + subject;
  const sentence = captions[model];
  const print = `<button class="blend sentence" aria-label="${sentence} Escuchar la frase">${sentence}${art('speaker')}</button>`;
  const play = () => say(model);
  const picture = name => name === 'oso' ? challengeArt(name) : art(name);

  show('Lee la frase', print);
  stage.querySelector('.sentence').onclick = play;
  next('frase-leer', () => {
    show(captions[question], print + `<div class="row choices">${shuffle(animals).map(name =>
      `<button aria-label="${name}">${picture(name)}</button>`).join('')}</div><div role="status" class="hint"></div>`);
    stage.querySelector('.sentence').onclick = play;
    stage.querySelectorAll('.choices button').forEach(button => {
      button.onclick = () => {
        if (button.getAttribute('aria-label') !== answer) return hint('pista-' + question, 'Lee otra vez.');
        show(sentence, `<div class="row matched sentence-answer"><div>${picture(answer)}<span class="word">${answer}</span></div></div>`);
        next(model, () => finish('fin-leer'));
      };
    });
    say(question);
  });
  stage.querySelector('.next').setAttribute('aria-label', 'Ver dibujos');
}
