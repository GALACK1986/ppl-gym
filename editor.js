const customPlans = JSON.parse(localStorage.getItem('gymCustomPlans') || '{}');
const catalog = Object.values(window.planes).flatMap(plan => Object.values(plan).flat());
Object.assign(window.planes, customPlans);
const form = document.getElementById('planEditor');
const moves = form.elements.exercise;
const unique = new Map(catalog.map(exercise => [exercise.n, exercise]));
for (const name of [...unique.keys()].sort()) moves.add(new Option(name, name));
const pending = [];
form.onsubmit = event => {
  event.preventDefault();
  const day = 'D' + form.elements.trainingDay.value;
  const exercise = {...unique.get(moves.value), sets:Number(form.elements.series.value), reps:form.elements.target.value.trim(), rest:form.elements.pause.value+' s', pair:'', part:''};
  pending.push({day,exercise});
  const item = document.createElement('li');
  item.textContent = day+' · '+exercise.n+' · '+exercise.sets+' × '+exercise.reps;
  form.querySelector('ol').append(item);
};
document.getElementById('undoMove').onclick = () => {
  pending.pop();
  form.querySelector('ol').lastElementChild?.remove();
};
document.getElementById('finishPlan').onclick = () => {
  const name = form.elements.planName.value.trim();
  if (!form.elements.planName.reportValidity() || !name || !pending.length) return alert('Escribe un nombre y añade un ejercicio.');
  const id = 'custom_'+Date.now();
  const plan = {};
  for (const {day,exercise} of pending) (plan[day+' · '+name] ||= []).push(exercise);
  customPlans[id] = plan;
  localStorage.setItem('gymCustomPlans', JSON.stringify(customPlans));
  saveDraft();
  localStorage.setItem('gymPlan', id);
  location.reload();
};
for (const [id, plan] of Object.entries(customPlans)) planSelect.add(new Option(Object.keys(plan)[0].split(' · ').slice(1).join(' · '),id));
