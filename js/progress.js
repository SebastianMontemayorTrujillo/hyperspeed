// Challenge pairs are kept out of the teaching activities, including their distractors.
const bank = {
  read: [
    [0,'nota','libro'], [0,'lobo','nube'],
    [1,'gato','gota'], [1,'lana','limón'], [1,'rosa','rana'],
    [2,'cama','casa'], [2,'mono','moto'], [2,'boca','bota'], [2,'pila','pino'],
    [2,'vaca','vaso'], [2,'taco','taza'], [2,'foca','foco']
  ].map(([level,word,foil]) => ({level,id:word,solution:word,choices:[word,foil]})),
  math: [
    [0,2,1], [0,5,4], [1,4,1], [1,4,2],
    [2,6,1], [2,6,2], [2,6,3], [2,6,4], [2,6,5]
  ].map(([level,total,outside]) => ({level,total,outside,id:total+'-'+outside,solution:total-outside}))
};
const items = new Map([...bank.read, ...bank.math].map(item => [item.id,item]));

// Adapted from Kolibri's AssessmentWrapper (MIT). Only the first response affects progress.
function firstChoice(entry, value) {
  if (entry.first === null) entry.first = value;
}

function independent(entry) {
  return !entry.help && !['miss','help'].includes(entry.note) && entry.first === items.get(entry.id).solution;
}

function validLog(log) {
  if (!Array.isArray(log) || log.length > items.size) return false;
  const seen = new Set();
  return log.every(entry => {
    const item = items.get(entry?.id);
    if (!item || seen.has(entry.id)) return false;
    seen.add(entry.id);
    return typeof entry.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(entry.day) &&
      typeof entry.help === 'boolean' && ['','heard','miss','help'].includes(entry.note) &&
      (entry.first === null || (item.choices ? item.choices.includes(entry.first) :
        Number.isInteger(entry.first) && entry.first >= 1 && entry.first <= 5));
  });
}

function plan(pool, log, day, lastSuccess, previousId) {
  const past = log.filter(e => pool.includes(items.get(e.id)));
  const answers = past.filter(e => e.first !== null);
  const last = answers.at(-1);
  // A new visit starts harder only after two clean first responses. React immediately within a visit.
  const level = lastSuccess !== undefined ? (lastSuccess ? 2 : 0)
    : last && !independent(last) ? 0
    : answers.length >= 2 && answers.slice(-2).every(independent) ? 2 : 1;
  const available = pool.filter(item => item.id !== previousId && (level === 2 || item.level < 2));
  const unseen = available.filter(item => !past.some(e => e.id === item.id));
  const fresh = past.filter(e => e.day === day).length < 2 && unseen.length > 0;
  // A review may need the other seen level if only two questions have been opened.
  const candidates = fresh ? unseen : past.filter(e => e.id !== previousId).map(e => items.get(e.id));
  const closest = Math.min(...candidates.map(item => Math.abs(item.level-level)));
  const choices = candidates.filter(item => Math.abs(item.level-level) === closest);
  return {item:choices[Math.floor(Math.random() * choices.length)], fresh};
}
