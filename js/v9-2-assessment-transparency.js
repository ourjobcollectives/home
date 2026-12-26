/* Job Collectives V9.2. No network calls, tracking, or form submission. */
(function () {
  'use strict';
  // Prevent the old mobile contact shortcut from covering assessment controls.
  const matchSection = document.getElementById('va-match');
  if (matchSection && 'IntersectionObserver' in window) {
    const matchVisibility = new IntersectionObserver(entries => {
      document.body.classList.toggle('tjc-match-visible', entries.some(entry => entry.isIntersecting));
    }, {threshold:0.01});
    matchVisibility.observe(matchSection);
  }
  const priceSection=document.getElementById('pricing');
  if(priceSection&&'IntersectionObserver' in window){
    new IntersectionObserver(entries=>document.body.classList.toggle('tjc-pricing-visible',entries.some(e=>e.isIntersecting)),{threshold:.01}).observe(priceSection);
  }
  const matchForm = document.getElementById('tjc-match-form');
  const result = document.getElementById('tjc-match-result-body');
  const inquiry = document.getElementById('contact-form');
  if (matchForm && result) {
    const details = {
      admin: {label:'Executive & administrative support',short:'Administrative and operations assistance'},
      sales: {label:'Sales & CRM',short:'Sales and CRM support'},
      marketing: {label:'Marketing operations',short:'Marketing and creative support'},
      support: {label:'Customer support',short:'Customer support'},
      specialist: {label:'Specialist role / tailored scope',short:'A specialized or advanced role'},
      multi: {label:'Multiple roles / not sure yet',short:'Several support roles'}
    };
    const plans = {
      Foundation: {price:'$995 USD / month',hours:'Up to 20 planned hours per week',position:'Focused part-time generalist support'},
      Growth: {price:'$1,595 USD / month',hours:'40 planned hours per week',position:'One dedicated generalist role'},
      Specialist: {price:'From $1,950 USD / month',hours:'40 planned hours/week for standard scope',position:'Growth + $355 specialist upgrade'},
      Scale: {price:'From $3,200 USD / month',hours:'2–4 roles, subject to individual costing',position:'Coordinated multi-role support; +$355 per upgraded role'}
    };
    const esc = val => String(val).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    let latest = null;
    const initialResult=result.innerHTML;
    const steps=Array.from(matchForm.querySelectorAll('[data-fit-step]'));
    const progress=document.getElementById('fit-progress');
    const back=document.getElementById('fit-back');
    const next=document.getElementById('fit-next');
    const submit=matchForm.querySelector('[type="submit"]');
    let step=0;
    const labels=['Your needs','Weekly capacity','Working schedule'];
    const scrollBehavior=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.matches('[data-at-static="true"]')?'auto':'smooth';
    const showStep=(index,focus=true)=>{
      step=index;
      steps.forEach((el,i)=>{el.hidden=i!==step;});
      progress.hidden=false;
      document.getElementById('fit-step-label').textContent='Step '+(step+1)+' of 3 · '+labels[step];
      progress.querySelectorAll('li').forEach((li,i)=>{
        if(i===step)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current');
        li.classList.toggle('is-complete',i<step);
      });
      back.hidden=step===0;next.hidden=step===2;submit.hidden=step!==2;
      if(focus){ const heading=steps[step].querySelector('legend,.tjc-match-label');heading?.focus();heading?.scrollIntoView({behavior:scrollBehavior(),block:'nearest'}); }
    };
    const filterHours=()=>{
      const role=matchForm.elements.matchRole.value;
      const hours=[...matchForm.querySelectorAll('input[name="matchHours"]')];
      for(const control of hours){
        // Every scope can be discussed; only standard published plans are recommended by this check.
        const allowed=role==='multi'?control.value==='team':role==='specialist'?control.value!=='part':true;
        control.disabled=!allowed;
        control.closest('label').hidden=!allowed;
        if(!allowed)control.checked=false;
      }
      const note=document.getElementById('fit-capacity-note');
      if(note){
        note.hidden=role!=='multi'&&role!=='specialist';
        note.textContent=role==='specialist'?'The standard Specialist plan starts at 40 planned hours per week. Other capacity or unusually costly roles can be discussed in a proposal.':'Scale is designed for multiple roles. You can configure team size and upgrades after your fit check.';
      }
      if(role==='multi'){
        const team=hours.find(c=>c.value==='team'); if(team)team.checked=true;
      }
    };
    const clearResult=()=>{if(latest){latest=null;result.innerHTML=initialResult;}};
    const goNext=()=>{
      const required=steps[step].querySelector('input[type="radio"]:not([disabled])');
      if(required&&!required.checkValidity()){required.reportValidity();required.focus();return;}
      if(step===0){
        if(!matchForm.elements.matchRole.value){required?.focus();return;}
        filterHours();
      }
      if(step===1&&!matchForm.elements.matchHours.value){
        matchForm.querySelector('input[name="matchHours"]:not([disabled])')?.focus();return;
      }
      showStep(Math.min(2,step+1));
    };
    if(steps.length===3&&progress&&back&&next&&submit){
      matchForm.noValidate=true;
      next.addEventListener('click',goNext);
      back.addEventListener('click',()=>{clearResult();showStep(Math.max(0,step-1));});
      matchForm.addEventListener('change',event=>{
        clearResult();if(event.target.name==='matchRole')filterHours();
      });
      matchForm.addEventListener('reset',()=>setTimeout(()=>{latest=null;result.innerHTML=initialResult;filterHours();showStep(0);},0));
      showStep(0,false);
    }
    // Open the actual Scale estimator when recommended instead of showing every package.
    const openScale=()=>{
      const config=document.getElementById('scale-config');
      if(config){config.open=true;config.scrollIntoView({behavior:scrollBehavior(),block:'start'});document.getElementById('specialist-title')?.focus({preventScroll:true});}
    };
    document.querySelectorAll('[data-scale-open]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();openScale();}));
    if(location.hash==='#scale-config')document.getElementById('scale-config').open=true;
    matchForm.addEventListener('submit', event => {
      event.preventDefault();
      if (steps.length===3&&step!==2){goNext();return;}
      if (!matchForm.elements.matchRole.value){showStep(0);return;}
      if (!matchForm.elements.matchHours.value){showStep(1);return;}
      const data = new FormData(matchForm);
      const role = String(data.get('matchRole') || '');
      const hours = String(data.get('matchHours') || '');
      const timezone = String(data.get('matchTimezone') || '');
      const chosen = (role === 'multi' || hours === 'team') ? 'Scale' : role === 'specialist' ? 'Specialist' : hours === 'full' ? 'Growth' : 'Foundation';
      const info = plans[chosen];
      latest = {role, hours, timezone, plan:chosen};
      const capacityReason = chosen === 'Scale'
        ? 'Choose 2–4 roles and add $355/month per existing role upgraded to Specialist. We will confirm each role, hours and scope.'
        : chosen === 'Specialist' ? 'The standard upgrade adds $355 to Growth ($1,950 total); specialized scope, hours and unusually costly roles require written confirmation.'
        : esc(info.hours) + ' aligns with the weekly workload you selected.';
      const reasons = [
        esc(details[role].short) + ' is your primary need.',
        capacityReason,
        timezone ? 'Schedule preference: ' + esc(timezone) + ' (availability to be confirmed).' : 'Working hours and overlap can be planned together.'
      ];
      result.innerHTML = `
        <span class="tjc-rec-eyebrow">YOUR STARTING PLAN</span>
        <h3 tabindex="-1">${esc(chosen)}.</h3>
        <div class="tjc-rec-pill">${esc(info.position)}</div>
        <div class="tjc-rec-price">${esc(info.price)}</div>
        <ul class="tjc-rec-reasons">${reasons.map(reason => '<li>' + reason + '</li>').join('')}</ul>
        <p class="tjc-rec-disclaimer">This is a planning suggestion, not a quote, availability confirmation, staffing commitment, or guarantee. Your final package is based on the agreed scope and service terms.</p>
        <div class="tjc-rec-actions">${chosen==='Scale'?'<button class="tjc-rec-cta" type="button" id="tjc-match-configure">Customize my Scale team ↗</button>':''}<button class="tjc-rec-cta" type="button" id="tjc-match-apply">Use this in my inquiry ↗</button><button class="tjc-rec-reset" type="button" id="tjc-match-reset">Start over</button></div>`;
      // Avoid injecting user-entered data into HTML outside escaped text.
      const viewportResult = document.getElementById('tjc-match-result');
      if (viewportResult && window.innerWidth < 901) viewportResult.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',block:'nearest'});
      result.querySelector('h3')?.focus({preventScroll:true});
      document.getElementById('tjc-match-configure')?.addEventListener('click',openScale);
      document.getElementById('tjc-match-apply')?.addEventListener('click', applyRecommendation);
      document.getElementById('tjc-match-reset')?.addEventListener('click', () => {
        matchForm.reset();
      });
    });
    document.getElementById('scale-use')?.addEventListener('click',()=>{if(latest?.plan==='Scale')applyRecommendation(false);});
    function applyRecommendation(selectPlan=true) {
      if (!latest || !inquiry) return;
      const selected = document.querySelector(`.plan-select[data-plan="${latest.plan}"]`);
      // Trigger existing V9 pricing selection (updates its plan recommendation)
      if (selected&&selectPlan!==false) selected.click();
      const mapping = {
        part:'Up to 20 hours',full:'Around 40 hours',team:'Multiple roles / team'
      };
      for (const [name,value] of [
        ['supportType',details[latest.role].label],
        ['hours',mapping[latest.hours]],
        ['timeZone',latest.timezone]
      ]) {
        const control=inquiry.elements[name];
        if(control && value && [...control.options].some(o=>o.value===value || o.textContent===value)) {
          control.value=value;control.dispatchEvent(new Event('change',{bubbles:true}));
        }
      }
      const notice=document.getElementById('tjc-inquiry-from-check');
      if (notice) notice.hidden=false;
      // Never replace existing free-text user content.
      const challenge=inquiry.elements.challenge;
      if (challenge && !challenge.value.trim()) challenge.value = 'VA fit check: ' + latest.plan + ' suggested for ' + details[latest.role].short.toLowerCase() + '. Please confirm scope, hours, schedule and availability.';
      // Scroll immediately (the existing plan selector also scrolls after its animation).
      document.getElementById('inquiry')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',block:'start'});
    }
  }
  const tabs = Array.from(document.querySelectorAll('[data-ops-tab]'));
  const panel = document.getElementById('ops-tab-panel');
  if (tabs.length && panel) {
    const screens = {
      tasks:{eyebrow:'WORK QUEUE / EXAMPLE',title:'Shared task visibility',desc:'A clear owner, next action, and review stage for every deliverable.',rows:[['Organize new requests','Intake & prioritization','Ready for review','green'],['Prepare weekly update','Work in progress','In progress','sky'],['Confirm next priorities','Client decision required','Waiting','amber']]},
      time:{eyebrow:'WORK LOG / EXAMPLE',title:'Time, with context',desc:'Useful work logs explain what time was spent on, not just whether someone was online.',rows:[['Client inbox triage','Example time entry','1 hr 30 min','sky'],['Workflow documentation','Example time entry','45 min','sky'],['Review current priorities','Example time entry','30 min','sky']]},
      reports:{eyebrow:'ACCOMPLISHMENT VIEW / EXAMPLE',title:'Updates people can act on',desc:'An accomplishment report separates progress, pending approvals, and blockers.',rows:[['Completed','Customer FAQ review','Done','green'],['In progress','Campaign checklist','Ongoing','sky'],['Needs a decision','Clarify approval steps','Client review','amber']]},
      support:{eyebrow:'ESCALATION PATH / EXAMPLE',title:'Help when work gets stuck',desc:'Concerns go to the right person, with agreed escalation ownership and response expectations.',rows:[['Describe the blocker','Example: missing access','Reported','amber'],['Notify the agreed contact','Management receives the issue','For review','sky'],['Confirm resolution','Record next action','Documented','green']]}
    };
    const selectTab = (button, focus=false) => {
      const key=button.dataset.opsTab;
      const d=screens[key];if(!d)return;
      tabs.forEach(t=>{const active=t===button;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;});
      panel.setAttribute('aria-labelledby',button.id);
      panel.innerHTML = '<div class="tjc-ops-panel-heading"><span>'+d.eyebrow+'</span><strong>'+d.title+'</strong><p>'+d.desc+'</p></div><div class="tjc-ops-work-list">'+ d.rows.map((row,i)=>'<div><span class="tjc-ops-checkbox '+ (i===1?'active':'') +'" aria-hidden="true">'+(i===0?'✓':'○')+'</span><div><strong>'+row[0]+'</strong><small>'+row[1]+'</small></div><span class="tjc-ops-badge '+(row[3]==='green'?'':row[3])+'">'+row[2]+'</span></div>').join('')+'</div>';
      if(focus)button.focus();
    };
    tabs.forEach((t,index)=>{
      t.addEventListener('click',()=>selectTab(t));
      t.addEventListener('keydown',event=>{
        if (!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
        event.preventDefault();
        let next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
        selectTab(tabs[next],true);
      });
    });
  }
})();
