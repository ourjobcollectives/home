(() => {
  'use strict';
  let pending=false, timer=null, overlay=null;
  const reduce=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.matches('[data-at-static="true"]')||window.Atmosphere?.getEffective?.()?.motion===0;
  function clear(){
    if(timer)clearTimeout(timer);
    timer=null;pending=false;overlay?.remove();overlay=null;
  }
  addEventListener('pageshow',clear);
  document.addEventListener('click', e=>{
    const link=e.target.closest?.('a[href]');
    if(!link||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||link.target&&link.target!=='_self'||link.hasAttribute('download'))return;
    const url=new URL(link.href,location.href);
    if(url.origin!=='https://ourcollectives.github.io'||!/^\/Nexus\/app\/(?:index\.html)?$/.test(url.pathname)||reduce())return;
    if(pending){e.preventDefault();return;}
    e.preventDefault();pending=true;
    overlay=document.createElement('div');overlay.className='nexus-handoff';overlay.setAttribute('role','status');overlay.setAttribute('aria-live','polite');
    overlay.innerHTML='<div class="nexus-handoff-inner"><img class="nexus-handoff-logo" alt="" src="assets/nexus-preloader-mark.png" width="86" height="86"><p class="nexus-handoff-copy">Opening Nexus…</p><div class="nexus-handoff-track" aria-hidden="true"></div></div>';
    document.body.append(overlay);
    timer=setTimeout(()=>{ location.assign(url.href); setTimeout(clear,3500); },420);
  });
})();
