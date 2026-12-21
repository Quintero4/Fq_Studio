(()=>{
'use strict';const c=window.FQ||{},status=document.getElementById('share-status'),links=document.getElementById('digital-contact');
const target=c.domain?c.domain.replace(/\/$/,'')+'/tarjeta.html':(c.cardQrTarget||c.linkedin);
const makeLink=(label,href)=>{const a=document.createElement('a');a.textContent=label;a.href=href;a.className=href.startsWith('mailto:')?'button secondary':'button main-action';if(href.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}links.prepend(a)};
if(c.email)makeLink('Contactar por correo','mailto:'+c.email);
if(c.whatsapp)makeLink('Contactar por WhatsApp','https://wa.me/'+c.whatsapp.replace(/\D/g,''));
const message='Fernando Quintero · FQ STUDIO — Diseño y desarrollo web. '+target;
document.getElementById('whatsapp-share').href='https://wa.me/?text='+encodeURIComponent(message);
document.getElementById('share-card').addEventListener('click',async()=>{
 try{
  if(navigator.share){const response=await fetch('assets/identity/fq-tarjeta.png');const blob=await response.blob();const file=new File([blob],'FQ-STUDIO-Tarjeta.png',{type:'image/png'});if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'FQ STUDIO',text:message});return}await navigator.share({title:'FQ STUDIO',text:'Fernando Quintero · Diseño y desarrollo web',url:target});return}
  await navigator.clipboard.writeText(message);status.textContent='Enlace copiado. Puedes pegarlo en WhatsApp.';
 }catch(e){if(e.name!=='AbortError')status.textContent='No se pudo compartir automáticamente. Guarda la imagen o utiliza el enlace de WhatsApp.'}
});
})();
