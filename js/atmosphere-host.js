/* Job Collectives host adapter for the unmodified Atmosphere SDK 2.0.0. */
(()=>{'use strict';
 const R=document.documentElement,D=document, A=window.Atmosphere;
 if(!A||A.version!=='2.0.0')return;
 const portal=Boolean(D.body.dataset.workspace),publicHome=!!D.querySelector('.hero-role-builder');
 const cardSelector='.tjc-journey-step,.tjc-scope-grid article,.tjc-faq-list details,.tjc-proof-note,.price-card,.jc-panel,.metric-card,.jc-link-card,.auth-panel,.jc-lock';
 const textSelector='main :is(p,li,label,h1,h2,h3,h4,small,summary), .jc-panel :is(p,li,label,h2,h3,small), .jc-content :is(td,th), .auth-panel :is(input,label,button), .jc-content :is(input,select,textarea)';
 let state,frame=0;
 function tag(selector,attribute){D.querySelectorAll(selector).forEach(el=>{if(!el.hasAttribute(attribute))el.setAttribute(attribute,'');});}
 function mark(){
   tag(cardSelector,'data-jc-at-card');tag('.reveal','data-at-reveal');
   tag('.tjc-journey-step,.tjc-scope-grid article,.jc-link-card','data-at-hover');
   tag('.hero-stamp','data-at-physics');tag('.tjc-ops-spark','data-at-float');
   tag('.hero-stamp,.tjc-ops-spark','data-at-distraction');
   tag('.tjc-policy,.tjc-about-copy,.visibility-copy,.intro-head,.story-copy','data-at-reading');
 }
 function textScale(){if(!state)return;const scale=state.textScale/100;const elements=[...D.querySelectorAll(textSelector)].filter(el=>!el.closest('.at-shell,#collectives-access'));
  if(scale===1){for(const el of elements)if(el.hasAttribute('data-jc-at-font')){el.removeAttribute('data-jc-at-font');el.style.removeProperty('--jc-at-font');}return;}
  const newElements=elements.filter(el=>!el.hasAttribute('data-jc-at-font'));const sizes=newElements.map(el=>getComputedStyle(el).fontSize);
  newElements.forEach((el,i)=>{el.style.setProperty('--jc-at-font',sizes[i]);el.setAttribute('data-jc-at-font','');});
 }
 function appearance(detail){const p=state=detail.effective;
  R.dataset.jcAtBackground=p.focus?'static':p.background;R.dataset.jcAtRadius=String(p.radius!==16);R.dataset.jcAtDensity=p.density;R.dataset.jcAtGlass=String(p.glass>0&&!p.solid&&!p.contrast);R.dataset.jcAtBlur=String(p.blur>0&&!p.solid&&!p.contrast&&p.performance!=='eco');R.dataset.jcAtSolid=String(p.solid||p.contrast);R.dataset.jcAtPerformance=p.performance;R.dataset.jcAtMotion=String(p.motion);R.style.setProperty('--jc-at-speed',String(100/p.speed));R.style.setProperty('--jc-at-contour-period',`${16*100/p.speed*50/Math.max(1,p.backgroundSpeed)}s`);
  mark();textScale();schedule();
 }
 const visible=el=>{if(!el||el.hidden)return false;const s=getComputedStyle(el),r=el.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)>0&&r.width>0&&r.height>0;};
 function position(){frame=0;const shell=D.querySelector('.at-shell');if(!shell)return;
  const booking=D.querySelector('.mobile-booking');const bookingSpace=visible(booking)?Math.ceil(innerHeight-booking.getBoundingClientRect().top+12-16):0;
  const narrow=matchMedia('(max-width:950px), (pointer:coarse)').matches;
  const el=D.activeElement;const editing=narrow&&el&&!el.closest('.at-shell')&&el.matches('input:not([type=checkbox]):not([type=radio]):not([type=button]),textarea,select,[contenteditable=true]');
  const keyboard=window.visualViewport&&visualViewport.height<innerHeight-140;
  const overlays=D.body.classList.contains('menu-open')||Array.from(D.querySelectorAll('.modal-backdrop,.sidebar-scrim.is-visible,dialog[open],[role="dialog"][aria-modal="true"]')).some(visible);
  const sidebar=D.querySelector('.jc-shell .sidebar');let left=0;if(portal&&innerWidth>950&&visible(sidebar)){const b=sidebar.getBoundingClientRect();if(b.right>0)left=Math.round(b.right);}
  shell.style.setProperty('--jc-at-left',left+'px');shell.style.setProperty('--jc-at-clearance',Math.max(0,bookingSpace)+'px');
  const blocked=Boolean(editing||keyboard||overlays||innerHeight-bookingSpace<170);
  if(blocked&&!shell.hidden){if(shell.querySelector('[data-open="true"]'))A.close();shell.hidden=true;}else if(!blocked&&shell.hidden)shell.hidden=false;
  // On narrow layouts the open card temporarily hides the opposite launcher only if their hit areas would overlap.
  const panel=shell.querySelector('.at-control-center');const access=D.getElementById('collectives-access');
  if(access&&panel){const open=panel.dataset.open==='true'&&!shell.hidden;let r=panel.getBoundingClientRect(),edge=innerWidth<=820?16:24,bottom=innerHeight-edge-Math.max(0,bookingSpace);const overlap=open&&r.right>innerWidth-edge-48&&r.bottom>bottom-48&&r.top<bottom;R.dataset.jcAtAccessOverlap=String(overlap);}
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(position);}
 mark();
 A.init({product:'job-collectives',division:'job',features:{physics:publicHome,audio:true},defaults:{appearance:'system',background:'original',motion:65,gravity:false,floating:false,glass:0,blur:0,density:'original',elevation:'original'},onChange:appearance});
 // Dynamically rendered portal content receives the same host hooks, without remounting the SDK.
 const observer=new MutationObserver(records=>{const external=records.some(r=>!r.target.closest?.('.at-shell,.at-background')&&r.type==='childList'&&[...r.addedNodes].some(n=>n.nodeType===1));if(external){mark();textScale();A.refresh();}schedule();});
 observer.observe(D.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','data-open','aria-hidden','open']});
 addEventListener('resize',schedule,{passive:true});addEventListener('scroll',schedule,{passive:true});D.addEventListener('focusin',schedule);D.addEventListener('focusout',schedule);window.visualViewport?.addEventListener('resize',schedule,{passive:true});schedule();
})();
