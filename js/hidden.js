function hiddenProblem({total, outside}, trial) {
  const fruit = art('berry');
  const word = {2: 'dos', 4: 'cuatro', 5: 'cinco', 6: 'seis'}[total];
  show('Cuenta las fresas', `
    <div class="collection whole-set" role="img" aria-label="${berryLabel(total)}">${fruit.repeat(total)}</div>
    <button class="basket" aria-label="Esconder fresas">${art('basket')}${art('arrow')}</button>`);
  say('grupo-' + word);
  stage.querySelector('.basket').onclick = () => {
    show('¿Cuántas se escondieron?', `
      <div class="row picnic berry-table">
        <div class="collection" role="img" aria-label="${berryLabel(outside)} afuera">${fruit.repeat(outside)}</div>
        ${art('basket')}
      </div>
      <div class="answer-plate" role="img" aria-live="polite" aria-label="Plato vacío"></div>
      <div class="paintbox berry-tools">
        <button class="add" aria-label="Poner una fresa">${fruit}</button>
        <button class="undo" aria-label="Quitar una fresa" disabled>
          <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M15 7 5 17l10 10M6 17h18c13 0 13 17 0 17h-5"/></svg>
        </button>
        <button class="done" aria-label="Revisar mi plato" disabled>
          <svg viewBox="0 0 40 40" aria-hidden="true"><path d="m6 21 9 9L34 10"/></svg>
        </button>
      </div>
      <div class="hint" role="status"></div>`);
    say('arma-' + word);
    const plate = stage.querySelector('.answer-plate');
    const [add, undo, check] = stage.querySelectorAll('.berry-tools button');
    let n = 0;
    function change(amount) {
      n += amount;
      plate.innerHTML = n ? renderFruitDiceGrid(n) : '';
      plate.setAttribute('aria-label', n ? berryLabel(n) + ' en mi plato' : 'Plato vacío');
      add.disabled = n === 5;
      undo.disabled = check.disabled = n === 0;
    }
    add.onclick = () => change(1);
    undo.onclick = () => change(-1);
    check.onclick = () => {
      trial.answer(n);
      const hidden = total - outside;
      if (n !== hidden) {
        const row = stage.querySelector('.collection');
        row.innerHTML = fruit.repeat(outside) + '<span class="empty"></span>'.repeat(hidden);
        row.setAttribute('aria-label', total + ' lugares con ' + berryLabel(outside));
        return hint('pista-arma', 'Cuenta los lugares vacíos.');
      }
      show(`${outside} + ${hidden} = ${total}`, `
        <div class="collection whole-set" role="img" aria-label="${berryLabel(outside)} afuera y ${berryLabel(hidden)} adentro">
          ${fruit.repeat(outside)}<span class="inside">${fruit.repeat(hidden)}</span>
        </div>`);
      next('suma' + outside + hidden, trial.next);
    };
  };
}
