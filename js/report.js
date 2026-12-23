function resultText(entry) {
  if (entry.note === 'miss') return 'Respuesta oral distinta';
  if (entry.note === 'help') return 'Ayuda externa';
  if (entry.help) return 'Con pista';
  return independent(entry) ? 'A la primera' : 'Primer intento distinto';
}

function summary(title, pool) {
  const shown = attempts.filter(e => pool.includes(items.get(e.id)));
  const tried = shown.filter(e => e.first !== null);
  const correct = tried.filter(independent);
  const later = tried.filter(e => e.day > tried[0].day);
  const firstDay = tried.filter(e => e.day === tried[0].day);
  const baseline = firstDay.length ? firstDay.filter(independent).length + ' de ' + firstDay.length : 'Pendiente';
  const followup = later.length ? later.filter(independent).length + ' de ' + later.length : 'Pendiente';
  const observed = correct.filter(e => e.note === 'heard').length;
  return `<section><h3>${title}</h3>
    <strong>${correct.length} de ${tried.length}</strong> a la primera sin pista
    <p>Primer día · <b>${baseline}</b></p>
    <p>En días posteriores · <b>${followup}</b></p>
    <p>En voz alta · ${observed} de ${correct.length} confirmados</p>
    <p>Sin respuesta · ${shown.length - tried.length}<br>Por estrenar · ${pool.length - shown.length}</p></section>`;
}

function showReport() {
  instructions.hidden = true;
  report.hidden = false;
  const oldScroll = guide.scrollTop;
  const rows = attempts.filter(e => e.first !== null).reverse();
  report.innerHTML = `<button class="back">Volver a la guía</button>
    <p class="storage">${saved && lettersSaved ? 'Un historial compartido en este navegador. No se envía a nadie.' :
      'No se pudo leer o guardar el historial. Solo se muestran datos de esta pestaña. Borrar aquí podría dejar datos en el navegador.'}</p>
    ${letterReport()}
    <h3>Primeros intentos en Reto</h3>
    <div class="summaries">${summary('Lectura',bank.read)}${summary('Matemáticas',bank.math)}</div>
    <p>Se reservan hasta dos preguntas nuevas por área al día. Prueben otro día antes de practicar. El repaso y los reintentos no cambian estos resultados.</p>
    <p>Escucha antes de mostrar dibujos o armar el plato. Un toque puede ser un acierto al azar. Si alguien dio la respuesta o un lector de pantalla leyó la palabra, marca la ayuda.</p>
    <div class="records"></div>
    <button class="clear">Borrar avances</button>
    <div class="confirm" hidden><p>¿Borrar Letras y Reto en este navegador? Las preguntas volverán a contar como nuevas.</p>
      <button class="cancel">Cancelar</button> <button class="erase">Sí, borrar</button></div>`;
  const records = report.querySelector('.records');
  for (const entry of rows) {
    const item = items.get(entry.id);
    const name = item.choices ? item.id.toUpperCase() : `${item.total} en total · ${item.outside} afuera`;
    const row = document.createElement('div');
    row.className = 'record';
    row.innerHTML = `<small>${entry.day} · ${item.choices ? 'Lectura' : 'Matemáticas'}</small>
      <p><b>${name}</b> · ${resultText(entry)}</p>
      <p>Eligió ${entry.first} · Se esperaba ${item.solution}</p>
      <label>Observación
        <select aria-label="Observación de ${name}">
          <option value="">Sin observar</option>
          <option value="heard">Lo dijo bien antes de elegir</option>
          <option value="miss">Se equivocó en voz alta</option>
          <option value="help">Recibió ayuda externa</option>
        </select>
      </label>`;
    const select = row.querySelector('select');
    select.value = entry.note;
    select.onchange = () => {
      entry.note = select.value;
      saveAttempts();
      showReport();
      report.querySelectorAll('select')[rows.indexOf(entry)].focus({preventScroll:true});
    };
    records.append(row);
  }
  const clear = report.querySelector('.clear');
  const confirm = report.querySelector('.confirm');
  clear.hidden = !attempts.length && !letters.length && saved && lettersSaved;
  clear.onclick = () => {
    clear.hidden = true;
    confirm.hidden = false;
    confirm.querySelector('.cancel').focus();
  };
  confirm.querySelector('.cancel').onclick = () => {
    confirm.hidden = true;
    clear.hidden = false;
    clear.focus();
  };
  confirm.querySelector('.erase').onclick = () => {
    let failed = false;
    try {
      localStorage.removeItem(logKey);
      saved = true;
      attempts = [];
    } catch {
      if (!saved) attempts = [];
      failed = true;
    }
    try {
      localStorage.removeItem(letterKey);
      lettersSaved = true;
      letters = [];
    } catch {
      if (!lettersSaved) letters = [];
      failed = true;
    }
    if (!mode.hidden || stage.querySelector('.model,.letter-choices,.joining')) valley();
    showReport();
    if (failed) {
      report.querySelector('.clear').hidden = true;
      report.querySelector('.confirm').hidden = false;
      report.querySelector('.confirm p').textContent = 'No se pudo borrar todo. Puede quedar historial en el navegador.';
    }
    guide.scrollTop = 0;
    report.querySelector('.back').focus();
  };
  report.querySelector('.back').onclick = () => {
    report.hidden = true;
    instructions.hidden = false;
    document.querySelector('#progress').focus();
  };
  guide.scrollTop = oldScroll;
}

document.querySelector('#progress').onclick = () => {
  showReport();
  guide.scrollTop = 0;
  report.querySelector('.back').focus();
};
