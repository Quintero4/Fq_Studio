(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const finishNames={paper:'Papel',night:'Medianoche',forest:'Bosque',clay:'Arcilla'};
const object=$('.v5-object');
$$('.finish-picker button').forEach(button=>button.addEventListener('click',()=>{
 const finish=button.dataset.finish;if(!finishNames[finish])return;
 object.dataset.finish=finish;$('#finish-name').textContent=finishNames[finish];
 $$('.finish-picker button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
}));
const tabs=$$('.project-tabs [role=tab]');
function selectProject(index,focus=false){
 tabs.forEach((tab,i)=>{
 const active=i===index,panel=document.getElementById(tab.getAttribute('aria-controls'));
 tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;panel.hidden=!active;
 if(active){panel.classList.remove('panel-animate');void panel.offsetWidth;panel.classList.add('panel-animate')}
 });if(focus)tabs[index].focus();
}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectProject(i));tab.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();selectProject(n,true)})});
const demoNames={serena:'Serena',movimiento:'Movimiento',distrito:'Distrito 95'};
$$('.demo-picker button').forEach(button=>button.addEventListener('click',()=>{
 const key=button.dataset.demo;if(!demoNames[key])return;
 $('.design-demo').dataset.demo=key;
 for(const [id,mode] of [['design-demo-image','desktop'],['design-demo-mobile','mobile']]){
 const img=document.getElementById(id);img.src='assets/previews/'+key+'-'+mode+'.webp';img.alt=demoNames[key]+' en '+(mode==='desktop'?'ordenador':'móvil');
 }
 $$('.demo-picker button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
}));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(!reduce.matches && 'IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrived');io.unobserve(e.target)}}),{threshold:.12});
 $$('.v5-home main > section:not(.opening) > h2, .v5-home main > section:not(.opening) > .intro, .v5-home .design-demo, .v5-home .service-stack article, .v5-home .timeline li').forEach(el=>{el.classList.add('v5-enter');io.observe(el)});
 const clamp=n=>Math.max(0,Math.min(1,n));
 let ticking=false;function paint(){ticking=false;if(reduce.matches)return;
 const root=document.documentElement;root.style.setProperty('--page-progress',clamp(scrollY/Math.max(1,root.scrollHeight-innerHeight)));
 if(object){const r=object.getBoundingClientRect();const p=clamp(-r.top/Math.max(r.height,1));object.style.setProperty('--object-scale',String(1+p*.12));}
 const manifest=$('.manifesto');if(manifest){const rect=manifest.getBoundingClientRect();manifest.style.setProperty('--manifesto-progress',clamp((innerHeight-rect.top)/Math.max(1,innerHeight*.65)))}
 const demo=$('.design-demo');if(demo){const rect=demo.getBoundingClientRect();demo.style.setProperty('--demo-progress',clamp((innerHeight-rect.top)/Math.max(1,innerHeight*.65)))}
 }
 addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(paint)}},{passive:true});paint();
}
})();
