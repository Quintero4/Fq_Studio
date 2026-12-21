(()=>{
'use strict';
const v=document.querySelector('#design-intro-video'),btn=document.querySelector('#film-toggle');
if(!v||!btn)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width: 600px)');
let wanted=!reduced.matches,visible=true,ready=false,variant='';
function refreshLabel(){
 const playing=!v.paused&&!v.ended;
 btn.querySelector('.film-icon').textContent=playing?'Ⅱ':'▶';
 btn.querySelector('.film-label').textContent=playing?'Pausar':'Reproducir';
 btn.setAttribute('aria-label',playing?'Pausar vídeo':'Reproducir vídeo');
}
function updatePlayback(){
 if(wanted&&visible&&!document.hidden) v.play().catch(()=>refreshLabel());
 else v.pause();
}
function choose(){
 const next=mobile.matches?'mobile':'desktop';if(variant===next)return;
 variant=next;v.poster='assets/motion/fq-design-'+variant+'-poster.webp';
 v.src='assets/motion/fq-design-'+variant+'.mp4';v.muted=true;v.load();
 if(ready)updatePlayback();
}
v.addEventListener('play',refreshLabel);v.addEventListener('pause',refreshLabel);
v.addEventListener('error',()=>{btn.hidden=true});
btn.addEventListener('click',()=>{wanted=v.paused;updatePlayback()});
reduced.addEventListener?.('change',()=>{wanted=!reduced.matches;updatePlayback()});
mobile.addEventListener?.('change',choose);
document.addEventListener('visibilitychange',updatePlayback);
if('IntersectionObserver' in window){visible=false;new IntersectionObserver(es=>{visible=es[0].isIntersecting;updatePlayback()},{threshold:.08}).observe(v)}
choose();ready=true;updatePlayback();refreshLabel();
})();
