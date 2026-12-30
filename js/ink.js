(()=>{
'use strict';
document.querySelectorAll('.device-toggle').forEach(button=>{
 const frame=button.previousElementSibling, image=frame?.querySelector('img');
 if(!image)return;
 button.addEventListener('click',()=>{
 const mobile=button.getAttribute('aria-pressed')!=='true';
 button.setAttribute('aria-pressed',String(mobile));
 frame.classList.toggle('mobile-mode',mobile);
 image.src=mobile?image.dataset.mobile:image.dataset.desktop;
 button.textContent=mobile?'Volver a ordenador':'Ver en formato móvil';
 });
});
const canvas=document.querySelector('#living-ink');if(!canvas)return;
const ctx=canvas.getContext('2d');if(!ctx)return;
const button=document.querySelector('#ink-toggle'), description=document.querySelector('#ink-description');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let width=0,height=0,ratio=1,dots=[],target=0,morph=0,visible=true,last=0,mouse={x:0,y:0,active:false},lastTime=0;
const TAU=Math.PI*2;
function seed(n){let a=Math.sin(n*127.1+311.7)*43758.5453;return a-Math.floor(a)}
function makeDots(mark){
 const mask=document.createElement('canvas');mask.width=700;mask.height=320;const m=mask.getContext('2d',{willReadFrequently:true});
 if(mark){const h=290,w=h*mark.naturalWidth/mark.naturalHeight;m.drawImage(mark,(700-w)/2,15,w,h)}else{m.fillStyle='#000';m.font='900 325px Arial Black, Arial, sans-serif';m.textAlign='center';m.textBaseline='middle';m.fillText('FQ.',350,158,660);}
 const a=m.getImageData(0,0,700,320).data;dots=[];
 for(let y=5;y<320;y+=5)for(let x=5;x<700;x+=5){
 const px=(y*700+x)*4;if(a[px+3]<120)continue;const brandRed=mark?a[px]>a[px+1]*1.6:false;
 const i=dots.length,u=seed(i*4+1),v=seed(i*4+2),q=seed(i*4+3);
 // One sculptural, six-fold toroidal rose per point; morph follows the same deterministic paths.
 const theta=u*TAU,phi=v*TAU,major=1.03+.23*Math.cos(theta*6),minor=.29;
 const ox=(major+minor*Math.cos(phi))*Math.cos(theta),oy=(major+minor*Math.cos(phi))*Math.sin(theta),oz=minor*Math.sin(phi)+.23*Math.sin(6*theta);
 dots.push({x:(x-350)/320,y:(y-160)/320,ox,oy,oz,u,v,q,brandRed});
 }
}
function resize(){
 const box=canvas.getBoundingClientRect();width=box.width;height=box.height;ratio=Math.min(devicePixelRatio||1,2);
 canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);draw(lastTime);
}
function palette(){let finish=canvas.closest('[data-finish]')?.dataset.finish;let palettes={paper:{base:'#25221f',red:'#d6432b'},night:{base:'#edf0f7',red:'#fa947a'},forest:{base:'#f8f6df',red:'#313d2e'},clay:{base:'#381c16',red:'#fff0df'}};if(palettes[finish])return palettes[finish];let dark=document.documentElement.dataset.theme==='dark';return {base:dark?'#f7f4ef':'#25221f',red:dark?'#ff785f':'#e33d23'}}
function draw(time){
 if(!width||!height)return;
 ctx.clearRect(0,0,width,height);
 const scale=Math.min(width/2.25,height/1.23),cx=width/2,cy=height/2,phase=reduce.matches?0:time*.0009,mu=morph*morph*(3-2*morph),colors=palette();
 const cos=Math.cos(phase*.55+.6),sin=Math.sin(phase*.55+.6),tilt=.72;
 const render=[];
 for(let i=0;i<dots.length;i++){
 const p=dots[i];
 const wave=reduce.matches?0:.036*Math.sin(p.x*7+p.y*5-phase*2),wave2=reduce.matches?0:.019*Math.cos(p.y*8+phase*1.7);
 const az=p.ox*cos+p.oz*sin, zz=p.oz*cos-p.ox*sin, ay=p.oy*Math.cos(tilt)-zz*Math.sin(tilt),depth=p.oy*Math.sin(tilt)+zz*Math.cos(tilt);
 let x=cx+((p.x+wave)*(1-mu)+az*.54*mu)*scale,y=cy+((p.y+wave2)*(1-mu)+ay*.54*mu)*scale;
 let influence=0;
 if(mouse.active&&!reduce.matches){let dx=x-mouse.x,dy=y-mouse.y,d=Math.hypot(dx,dy),radius=Math.min(105,width*.2);if(d<radius&&d>0){influence=Math.pow(1-d/radius,1.6);x+=dx/d*influence*45;y+=dy/d*influence*45}}
 const stripe=(Math.sin(p.x*18-p.y*8-phase*2.7)+1)/2;
 const rad=Math.max(.65,(scale/320)*(1.55+(p.q-.5)*.8)*(1+.40*mu*depth)+influence*.9);
 render.push({x,y,rad,red:mu>.62?depth>.0:p.brandRed||stripe>.97||influence>.05,alpha:mu>.3?.52+.46*(depth+1)/2:.87,depth});
 }
 if(mu>.1)render.sort((a,b)=>a.depth-b.depth);
 for(const p of render){ctx.globalAlpha=Math.min(1,p.alpha);ctx.fillStyle=p.red?colors.red:colors.base;ctx.beginPath();ctx.arc(p.x,p.y,p.rad,0,TAU);ctx.fill()}
 ctx.globalAlpha=1;
}
function frame(time){
 const dt=Math.min(.05,(time-last)/1000||.016);last=time;lastTime=time;
 if(visible&&!reduce.matches){morph+=(target-morph)*Math.min(1,dt*4.5);if(Math.abs(target-morph)<.001)morph=target;draw(time)}
 requestAnimationFrame(frame);
}
button.addEventListener('click',()=>{
 target=1-target;button.setAttribute('aria-pressed',String(!!target));button.textContent=target?'Recomponer FQ':'Transformar figura';
 description.textContent=target?'La misma tinta, otra forma.':'Mueve el cursor o toca la figura.';
 if(reduce.matches){morph=target;draw(lastTime)}
});
const update=e=>{const r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;mouse.active=true};
canvas.addEventListener('pointermove',update);canvas.addEventListener('pointerdown',update);canvas.addEventListener('pointerleave',()=>mouse.active=false);canvas.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')mouse.active=false});canvas.addEventListener('pointercancel',()=>mouse.active=false);
new ResizeObserver(resize).observe(canvas);new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(canvas);
new MutationObserver(()=>{draw(lastTime)}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
new MutationObserver(()=>draw(lastTime)).observe(canvas.closest('[data-finish]')||canvas,{attributes:true,attributeFilter:['data-finish']});
reduce.addEventListener?.('change',()=>{morph=target;draw(lastTime)});
const mark=new Image();mark.onload=()=>{makeDots(mark);resize();requestAnimationFrame(frame)};mark.onerror=()=>{makeDots();resize();requestAnimationFrame(frame)};mark.src=(document.body.dataset.root||'')+'assets/identity/fq-monogram.webp';
})();
