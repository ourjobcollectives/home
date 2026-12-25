(function(){
'use strict';
const base={2:3200,3:4700,4:6200},uplift=355;
const size=document.getElementById('scale-size'),count=document.getElementById('scale-specialists'),total=document.getElementById('scale-total'),breakdown=document.getElementById('scale-breakdown'),use=document.getElementById('scale-use'),form=document.getElementById('contact-form');
if(!size||!count||!total||!breakdown||!use||!form)return;
const plan=form.elements.selected_plan, money=v=>'$'+v.toLocaleString('en-US');
function sync(){
 const n=Number(size.value),raw=Number(count.value)||0;
 if(!Object.hasOwn(base,n))return;
 const upgrades=Math.max(0,Math.min(n,Math.trunc(raw)));
 count.replaceChildren(...Array.from({length:n+1},(_,i)=>new Option(i+' upgrade'+(i===1?'':'s'),String(i))));
 count.value=String(upgrades);
 const add=upgrades*uplift, estimate=base[n]+add;
 total.textContent=money(estimate)+' USD';
 breakdown.textContent=money(base[n])+' base + '+money(add)+' upgrades';
 const selected=plan?.value==='Scale';
 form.elements.scale_team_size.value=selected?String(n):'';
 form.elements.scale_specialist_upgrades.value=selected?String(upgrades):'';
 form.elements.scale_estimate.value=selected?money(estimate)+' USD/month (planning estimate)':'';
}
size.addEventListener('change',sync);count.addEventListener('change',sync);
plan?.addEventListener('change',sync);form.addEventListener('reset',()=>setTimeout(sync,0));
document.querySelectorAll('.plan-select').forEach(a=>a.addEventListener('click',sync));
use.addEventListener('click',()=>{document.querySelector('.plan-select[data-plan="Scale"]')?.click();sync()});
sync();
})();
