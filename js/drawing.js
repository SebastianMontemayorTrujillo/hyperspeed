function drawGame() {
  const colors = { Rojo: '#ec4146', Amarillo: '#ffb613', Verde: '#139264', Azul: '#266dda' };
  stage.innerHTML = `
    <h1>Dibuja una casa para el pollito</h1>
    <div class="paper">
      <svg viewBox="0 0 840 480" tabindex="0" role="application"
           aria-label="Hoja de dibujo. Mueve el lápiz con las flechas. Presiona espacio para empezar o dejar de pintar.">
        <use href="#chick" x="352" y="312" width="136" height="136"/>
        <g fill="none" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"></g>
        <circle cx="420" cy="240" r="13" stroke="#143e44" stroke-width="4"/>
      </svg>
    </div>
    <div class="paintbox" role="group" aria-label="Colores y herramientas">
      ${Object.entries(colors).map(([name, color]) => `
        <button aria-label="${name}" aria-pressed="false" style="background:${color}"></button>`).join('')}
      <button class="undo" aria-label="Deshacer el último trazo" disabled>
        <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M15 7 5 17l10 10M6 17h18c13 0 13 17 0 17h-5"/></svg>
      </button>
      <button class="done" aria-label="Terminé mi dibujo">
        <svg viewBox="0 0 40 40" aria-hidden="true"><path d="m6 21 9 9L34 10"/></svg>
      </button>
    </div>`;

  const sheet = stage.querySelector('.paper svg');
  const ink = sheet.querySelector('g');
  const tip = sheet.querySelector('circle');
  const undo = stage.querySelector('.undo');
  const paints = stage.querySelectorAll('.paintbox [aria-pressed]');
  let path, pointer;
  let x = 420, y = 240;

  function choose(button) {
    for (const paint of paints) paint.setAttribute('aria-pressed', paint === button);
    tip.setAttribute('fill', button.style.backgroundColor);
  }
  for (const paint of paints) paint.onclick = () => choose(paint);
  choose(paints[0]);

  function start() {
    path = document.createElementNS(sheet.namespaceURI, 'polyline');
    path.setAttribute('stroke', tip.getAttribute('fill'));
    // A zero-length line with round ends leaves a dot on a single tap.
    path.setAttribute('points', `${x},${y} ${x},${y}`);
    ink.append(path);
    undo.disabled = false;
    tip.setAttribute('r', 8);
  }
  function move(left, top) {
    x = Math.max(0, Math.min(840, Math.round(left)));
    y = Math.max(0, Math.min(480, Math.round(top)));
    tip.setAttribute('cx', x);
    tip.setAttribute('cy', y);
    if (path) path.points.appendItem(Object.assign(sheet.createSVGPoint(), { x, y }));
  }
  function stop() {
    path = pointer = null;
    tip.setAttribute('r', 13);
  }
  function point(event) {
    const rect = sheet.getBoundingClientRect();
    move((event.clientX - rect.left) * 840 / rect.width, (event.clientY - rect.top) * 480 / rect.height);
  }
  sheet.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0 || pointer != null) return;
    stop();
    pointer = event.pointerId;
    sheet.setPointerCapture(pointer);
    point(event);
    start();
  };
  sheet.onpointermove = event => {
    if (event.pointerId === pointer) point(event);
  };
  sheet.onlostpointercapture = sheet.onpointercancel = sheet.onpointerup = event => {
    if (event.pointerId === pointer) stop();
  };
  sheet.onblur = stop;
  sheet.onkeydown = event => {
    if (pointer != null) return;
    const deltas = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] };
    if (event.key === ' ') {
      if (!event.repeat) path ? stop() : start();
    } else if (Object.hasOwn(deltas, event.key)) {
      const [dx, dy] = deltas[event.key];
      move(x + dx, y + dy);
    } else return;
    event.preventDefault();
  };
  undo.onclick = () => {
    stop();
    ink.lastElementChild?.remove();
    undo.disabled = !ink.childElementCount;
  };
  stage.querySelector('.done').onclick = () => finish('fin-dibujo');
  say('dibujo');
}
