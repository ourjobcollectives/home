/* Optional collision management; the accessible link works without JavaScript. */
(() => {
  'use strict';
  const links=document.querySelectorAll('[data-collectives-access]');
  const link=links[0];
  if(!link)return;
  for(let i=1;i<links.length;i++)links[i].remove();
  if(link.dataset.ucaManaged)return;
  link.dataset.ucaManaged='true';
  let frame=0;
  const narrow=matchMedia('(max-width:820px), (pointer:coarse)');
  const blockers='.mobile-booking, .jc-toast, .toast-area, [data-collectives-obstacle]';
  const overlays='.modal-backdrop, .sidebar-scrim.is-visible, dialog[open], [role="dialog"][aria-modal="true"]';
  function visible(el){
    if(!el||el.hidden||el.getAttribute('aria-hidden')==='true')return false;
    const s=getComputedStyle(el),r=el.getBoundingClientRect();
    return s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)!==0&&r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight;
  }
  function update(){
    frame=0;
    // Remove duplicates even if inserted dynamically after the initial render.
    for(const duplicate of document.querySelectorAll('[data-collectives-access]'))if(duplicate!==link)duplicate.remove();
    const active=document.activeElement;
    const editing=narrow.matches&&active&&active.matches('input:not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]),textarea,select,[contenteditable=true]');
    const keyboard=window.visualViewport&&window.visualViewport.height<innerHeight-140&&narrow.matches;
    const blocked=document.body.classList.contains('menu-open')||Array.from(document.querySelectorAll(overlays)).some(visible)||editing||keyboard;
    const edge=Number.parseFloat(getComputedStyle(link).getPropertyValue('--uca-edge'))||24;
    let clearance=0;
    for(const el of document.querySelectorAll(blockers)){
      if(!visible(el))continue;
      if(!['fixed','sticky'].includes(getComputedStyle(el).position)&&!el.hasAttribute('data-collectives-obstacle'))continue;
      const r=el.getBoundingClientRect();
      if(r.right>innerWidth-edge-221&&r.left<innerWidth-edge&&r.bottom>innerHeight-120)clearance=Math.max(clearance,Math.ceil(innerHeight-r.top+12-edge));
    }
    const next=Math.max(0,clearance)+'px';
    if(link.style.getPropertyValue('--uca-clearance')!==next)link.style.setProperty('--uca-clearance',next);
    const hide=Boolean(blocked||clearance+edge+48>innerHeight*.65);
    if(link.hidden!==hide)link.hidden=hide;
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  const observer=new MutationObserver(records=>{if(records.some(r=>r.target!==link&&!link.contains(r.target)))schedule();});
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','aria-hidden','aria-modal','open','style']});
  window.addEventListener('resize',schedule,{passive:true});
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('pageshow',schedule);
  document.addEventListener('focusin',schedule);document.addEventListener('focusout',schedule);
  if(window.visualViewport)window.visualViewport.addEventListener('resize',schedule,{passive:true});
  schedule();
})();
