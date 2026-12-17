function setupQuickSets() {
  const exercises = workouts[day];
  const key = 'quickSets:' + planId + ':' + day;
  const actions = JSON.parse(localStorage.getItem(key) || '[]');
  const done = (i, s) => actions.some(a => a.i === i && a.s === s);
  const fields = (i, s) => ['w','r'].map(prefix => $(prefix+'_'+i+'_'+s));
  const previous = prevSession(day);
  function show() {
    const i = Number(moveSelect.value);
    const e = exercises[i];
    const card = exerciseList.children[i];
    const rows = [...card.querySelectorAll('tbody tr')];
    const index = rows.findIndex((row,k) => !done(i,k+1));
    rows.forEach((row,k) => row.classList.toggle('currentSet', k===index));
    const label = card.querySelector('.quickLabel');
    const button = card.querySelector('.completeSet');
    const undo = card.querySelector('.undoSet');
    undo.disabled = !actions.length;
    button.disabled = index < 0;
    label.textContent = 'Ejercicio completado';
    if (index < 0) return;
    const s = index+1;
    const target = rows[index].cells[1].textContent;
    const prior = previousExercise(previous,e.n)?.sets?.[index];
    const last = prior?.r ? ' · Anterior: '+(prior.w || 0)+' kg × '+prior.r : '';
    label.textContent = 'Serie '+s+' de '+e.sets+' · Objetivo: '+target+last;
    const [weight,reps] = fields(i,s);
    weight.placeholder = prior?.w || '0';
    reps.placeholder = prior?.r || target.split(/[–-]/)[0];
    button.onclick = () => {
      const w = weight.value || weight.placeholder;
      const r = reps.value || reps.placeholder;
      if (weight.validity.badInput || reps.validity.badInput || !Number.isFinite(+w) || +w<0 || !Number.isInteger(+r) || +r<1) return alert('Revisa los kilos y las repeticiones.');
      actions.push({i,s,w:weight.value,r:reps.value});
      weight.value=w; reps.value=r;
      localStorage.setItem(key,JSON.stringify(actions)); calc();
      const first = e.pair && e.part==='1/2' && exercises[i+1]?.pair===e.pair;
      const second = e.pair && e.part==='2/2' && exercises[i-1]?.pair===e.pair;
      if (first) closeTimer(); else if(parseRest(e.rest)>0) startTimer(i);
      if (first && !done(i+1,s)) moveSelect.value=i+1;
      else if(second && s<e.sets && !done(i-1,s+1)) moveSelect.value=i-1;
      else if(s===e.sets && i+1<exercises.length) moveSelect.value=i+1;
      moveSelect.onchange();
    };
  }
  for(const card of exerciseList.children) {
    const controls=document.createElement('div');
    controls.className='quickControls';
    controls.innerHTML='<strong class="quickLabel" aria-live="polite"></strong><button class="completeSet">Completar serie</button><button class="undoSet">Deshacer</button>';
    card.querySelector('.setarea').prepend(controls);
    controls.querySelector('.undoSet').onclick=()=>{
      const a=actions.pop();
      if(!a)return;
      const [weight,reps]=fields(a.i,a.s);
      weight.value=a.w; reps.value=a.r;
      localStorage.setItem(key,JSON.stringify(actions));
      closeTimer();calc();moveSelect.value=a.i;moveSelect.onchange();
    };
  }
  const focus=moveSelect.onchange;
  moveSelect.onchange=()=>{focus();show()};
  show();
}
