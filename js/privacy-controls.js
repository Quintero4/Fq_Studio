(()=>{
'use strict';
const cfg=window.FQ||{},key='fq-analytics-consent-v1',id=/^G-[A-Z0-9]{5,20}$/.test(cfg.analyticsId||'')?cfg.analyticsId:'';
let choice=null;try{choice=localStorage.getItem(key)}catch{}
const status=document.getElementById('privacy-status');
function report(text){if(status)status.textContent=text}
function disableAnalytics(){
 if(!id)return;window['ga-disable-'+id]=true;
 for(const entry of document.cookie.split(';')){
  const name=entry.trim().split('=')[0];if(!/^_ga(?:_|$)|^_gid$|^_gat/.test(name))continue;
  const paths=['/',location.pathname.replace(/[^/]*$/,'')];
  for(const path of paths){document.cookie=name+'=; Max-Age=0; Path='+path+'; SameSite=Lax';document.cookie=name+'=; Max-Age=0; Path='+path+'; Domain='+location.hostname+'; SameSite=Lax'}
 }
}
function analytics(){
 if(!id||choice!=='accepted'||document.getElementById('fq-analytics-script'))return;
 window['ga-disable-'+id]=false;
 window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
 window.gtag('js',new Date());window.gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
 const script=document.createElement('script');script.id='fq-analytics-script';script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.append(script);
}
let banner=null;
function save(value){
 choice=value;try{localStorage.setItem(key,value)}catch{}
 if(banner)banner.hidden=true;
 if(value==='accepted'){window['ga-disable-'+id]=false;if(document.getElementById('fq-analytics-script')){location.reload();return}analytics();report('Analítica aceptada. Puedes cambiar esta decisión cuando quieras.')}
 else{disableAnalytics();report(id?'Analítica rechazada.':'No se utiliza analítica.');if(document.getElementById('fq-analytics-script'))location.reload()}
}
function show(){
 if(!id){report('FQ STUDIO no tiene analítica ni publicidad activadas. No hay cookies opcionales que aceptar.');return}
 if(!banner){
  banner=document.createElement('section');banner.id='fq-cookie-banner';banner.setAttribute('aria-label','Preferencias de cookies');
  banner.innerHTML='<h2>Tu privacidad, tu decisión.</h2><p>Usamos almacenamiento técnico para recordar tus preferencias. Con tu permiso, Google Analytics nos ayuda a medir visitas. Puedes rechazarlo sin limitar el uso del sitio. <a href="cookies.html">Más información</a>.</p><div class="cookie-buttons"><button class="button secondary" type="button" data-choice="accepted">Aceptar analítica</button><button class="button secondary" type="button" data-choice="rejected">Rechazar analítica</button></div>';
  banner.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>save(button.dataset.choice)));document.body.append(banner)
 }
 banner.hidden=false;
}
if(id){if(choice==='accepted')analytics();else if(choice!=='rejected')show()}
else if(status)report('Analítica desactivada. No se cargan etiquetas de medición.');
document.querySelectorAll('[data-cookie-settings]').forEach(button=>button.addEventListener('click',show));
document.getElementById('clear-fq-storage')?.addEventListener('click',()=>{
 if(!confirm('¿Borrar tus preferencias y el borrador local de FQ STUDIO? Esta acción no se puede deshacer.'))return;
 try{for(const k of ['fq-v3-theme','fq-design',key])localStorage.removeItem(k)}catch{}
 disableAnalytics();
 if(window.indexedDB){const req=indexedDB.deleteDatabase('fq-studio-web-builder');req.onsuccess=()=>{report('Preferencias y borrador eliminados.');if(id)show()};req.onblocked=()=>report('Cierra otras pestañas del constructor y vuelve a intentarlo.');req.onerror=()=>report('No se pudo borrar el borrador. Puedes eliminarlo desde los ajustes del navegador.')}
 else report('Preferencias locales eliminadas.');
});
})();
