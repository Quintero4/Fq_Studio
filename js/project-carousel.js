(()=>{
'use strict';
const carousel=document.querySelector('.project-carousel');
if(!carousel)return;
const track=carousel.querySelector('.project-track');
const cards=Array.from(track.querySelectorAll('.exhibit'));
if(cards.length<2)return;
const controls=carousel.querySelector('.project-carousel-controls');
const dots=carousel.querySelector('.project-dots');
const play=carousel.querySelector('[data-project-play]');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let active=0, paused=reduced.matches, hovering=false, interacting=false, visible=false, timer, scrollTimer, target=null;
const clone=card=>{
 const c=card.cloneNode(true);c.removeAttribute('id');c.setAttribute('aria-hidden','true');c.inert=true;c.dataset.carouselClone='true';
 c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
 c.querySelectorAll('a,button,input,[tabindex]').forEach(x=>x.tabIndex=-1);
 return c;
};
let firstClone=clone(cards[0]),lastClone=clone(cards.at(-1));
track.prepend(lastClone);track.append(firstClone);
cards.forEach((card,i)=>{
 const name=card.querySelector('h3').textContent.trim();
 card.setAttribute('aria-label',name);
 const dot=document.createElement('button');dot.type='button';dot.setAttribute('aria-label','Ver '+name);dot.addEventListener('click',()=>go(i));dots.append(dot);
});
controls.hidden=false;
const dotButtons=Array.from(dots.children);
function update(){
 dotButtons.forEach((dot,i)=>{if(i===active)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current')});
 play.textContent=paused?'Reproducir':'Pausar';play.setAttribute('aria-label',paused?'Reproducir automáticamente':'Pausar reproducción automática');
}
function center(card){const a=track.getBoundingClientRect(),b=card.getBoundingClientRect();return track.scrollLeft+b.left-a.left+(b.width-a.width)/2}
function move(card,instant=false){track.scrollTo({left:center(card),behavior:instant||reduced.matches?'instant':'smooth'})}
function schedule(){clearTimeout(timer);if(!paused&&!hovering&&!interacting&&visible&&!document.hidden&&!carousel.contains(document.activeElement))timer=setTimeout(()=>step(1),2000)}
function go(i,wrap=0){
 active=(i+cards.length)%cards.length;target=wrap===1?firstClone:wrap===-1?lastClone:cards[active];
 update();move(target);clearTimeout(scrollTimer);scrollTimer=setTimeout(settle,650);schedule();
}
function step(dir){const n=active+dir;go(n,n>=cards.length?1:n<0?-1:0)}
function settle(){
 clearTimeout(scrollTimer);
 const all=[lastClone,...cards,firstClone], pos=track.scrollLeft;
 const nearest=all.reduce((a,b)=>Math.abs(center(b)-pos)<Math.abs(center(a)-pos)?b:a);
 target=null;
 if(nearest===firstClone){active=0;move(cards[0],true)}
 else if(nearest===lastClone){active=cards.length-1;move(cards[active],true)}
 else active=cards.indexOf(nearest);
 update();if(!timer)schedule();
}
track.addEventListener('scroll',()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(settle,140)},{passive:true});
carousel.querySelector('[data-project-prev]').addEventListener('click',()=>step(-1));
carousel.querySelector('[data-project-next]').addEventListener('click',()=>step(1));
play.addEventListener('click',()=>{paused=!paused;update();if(!paused)play.blur();schedule()});
track.addEventListener('keydown',e=>{if(e.target!==track)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
carousel.addEventListener('mouseenter',()=>{if(matchMedia('(hover: hover)').matches){hovering=true;schedule()}});
carousel.addEventListener('mouseleave',()=>{hovering=false;schedule()});
carousel.addEventListener('focusin',()=>schedule());
carousel.addEventListener('focusout',()=>setTimeout(schedule,0));
track.addEventListener('pointerdown',()=>{interacting=true;clearTimeout(timer);timer=null},{passive:true});
for(const event of ['pointerup','pointercancel'])window.addEventListener(event,()=>{if(interacting){interacting=false;schedule()}},{passive:true});
track.addEventListener('wheel',()=>{interacting=true;clearTimeout(timer);timer=null;clearTimeout(track.wheelEnd);track.wheelEnd=setTimeout(()=>{interacting=false;schedule()},220)},{passive:true});
document.addEventListener('visibilitychange',schedule);
reduced.addEventListener('change',()=>{if(reduced.matches)paused=true;update();schedule()});
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.35}).observe(track);
else{visible=true;schedule()}
if('ResizeObserver' in window)new ResizeObserver(()=>move(cards[active],true)).observe(track);
else window.addEventListener('resize',()=>move(cards[active],true));
update();move(cards[0],true);
})();
