/*
 * V6: execute from the web root (the folder containing index.html).
 * Preview: node preparar-publicacion.mjs --preview https://preview.example/
 * Public:  node preparar-publicacion.mjs --public https://your-real-domain/
 * Domain can include a path if deployed in a repository subdirectory.
 * The public mode refuses to open indexing until basic commercial/legal info is confirmed.
 */
import fs from 'node:fs';import vm from 'node:vm';
const box={window:{}};vm.runInNewContext(fs.readFileSync('js/config.js','utf8'),box);const c=box.window.FQ;
const args=process.argv.slice(2),isPublic=args.includes('--public');
const raw=args.find(x=>!x.startsWith('--'))||c.domain;let base;
try {const u=new URL(raw);if(u.protocol!=='https:'||u.search||u.hash||u.username||u.password)throw Error();base=u.href.replace(/\/?$/,'/')}catch{console.error('Indica la URL pública final HTTPS.');process.exit(1)}
if(isPublic){
 const missing=[];for(const k of ['nif','address','retention','processors','reviewed','portfolioAuthorized'])if(!c.legal?.[k]||(typeof c.legal[k]==='string'&&/pendiente|por definir|por confirmar/i.test(c.legal[k])))missing.push('legal.'+k);
 if(!c.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email))missing.push('email comercial válido');
 if(c.whatsapp&&!/^\+?\d{8,15}$/.test(c.whatsapp))missing.push('WhatsApp internacional (solo dígitos)');
 if(c.formEndpoint){try{if(new URL(c.formEndpoint).protocol!=='https:')throw Error()}catch{missing.push('formEndpoint HTTPS')}}
 if(missing.length){console.error('Completa y revisa antes de activar la indexación:',missing.join(', '));process.exit(1)}
 c.domain=base;fs.writeFileSync('js/config.js','window.FQ = '+JSON.stringify(c,null,2)+';\n');
}
const pages=['index.html','proyectos.html','catalogo.html','presupuesto.html','disena-tu-web.html','caso-cristina.html','diseno-web-presencial-remoto.html','webs-personalizadas.html','diseno-web-autonomos.html','tarjeta.html','condiciones.html','privacidad.html','cookies.html','aviso-legal.html'];
const servicePages={'diseno-web-presencial-remoto.html':'Diseño web presencial o en remoto','webs-personalizadas.html':'Webs personalizadas a medida','diseno-web-autonomos.html':'Diseño web para autónomos y pequeñas empresas'};
const loc=file=>base+(file==='index.html'?'':file);
const escape=s=>String(s??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const plain=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
const image=base+'assets/identity/fq-social.png';
const org={'@type':'Organization','@id':base+'#studio',name:'FQ STUDIO',url:base,description:'Estudio independiente de diseño y desarrollo web a medida, presencial o en remoto, dirigido por Fernando Quintero.',founder:{'@id':base+'#fernando'},logo:base+'assets/identity/fq-logo.webp',sameAs:[c.linkedin,c.instagram,c.tiktok].filter(Boolean)};
if(c.email)org.email=c.email;if(c.whatsapp)org.telephone=c.whatsapp;
const person={'@type':'Person','@id':base+'#fernando',name:'Fernando Quintero',jobTitle:'Diseñador y desarrollador web',worksFor:{'@id':base+'#studio'},sameAs:[c.linkedin,c.instagram,c.tiktok].filter(Boolean)};
const website={'@type':'WebSite','@id':base+'#website',url:base,name:'FQ STUDIO',inLanguage:'es-ES',publisher:{'@id':base+'#studio'}};
for(const file of pages){
 let html=fs.readFileSync(file,'utf8').replace(/<!-- FQ SEO START -->[\s\S]*?<!-- FQ SEO END -->\s*/g,'').replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi,'');
 const title=plain(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim()||'FQ STUDIO');
 const meta=(html.match(/<meta\b[^>]*name=["']description["'][^>]*>/i)||html.match(/<meta\b[^>]*name=["']description["'][^>]*>/i))?.[0]||'';
 const desc=plain(meta.match(/content=["']([^"']*)["']/i)?.[1]||'Diseño y desarrollo web a medida de FQ STUDIO, Fernando Quintero, Sevilla.');
 const url=loc(file);
 const graph=[org,person,website,{'@type':'WebPage','@id':url+'#page',url,name:title,description:desc,inLanguage:'es-ES',isPartOf:{'@id':base+'#website'},about:{'@id':base+'#studio'}}];
 if(servicePages[file])graph.push({'@type':'Service','@id':url+'#service',name:servicePages[file],serviceType:servicePages[file],provider:{'@id':base+'#studio'},areaServed:[{'@type':'AdministrativeArea',name:'Sevilla'},{'@type':'Country',name:'España'}],url,description:desc});
 if(file!=='index.html')graph.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Inicio',item:base},{'@type':'ListItem',position:2,name:title.split('|')[0].trim(),item:url}]});
 const tags=['<!-- FQ SEO START -->','<link rel="canonical" href="'+escape(url)+'">','<meta name="robots" content="'+(isPublic?'index,follow,max-image-preview:large':'noindex,nofollow')+'">','<meta property="og:type" content="website">','<meta property="og:locale" content="es_ES">','<meta property="og:site_name" content="FQ STUDIO">','<meta property="og:title" content="'+escape(title)+'">','<meta property="og:description" content="'+escape(desc)+'">','<meta property="og:url" content="'+escape(url)+'">','<meta property="og:image" content="'+escape(image)+'">','<meta property="og:image:width" content="1200">','<meta property="og:image:height" content="630">','<meta property="og:image:alt" content="FQ STUDIO, diseño web por Fernando Quintero">','<meta name="twitter:card" content="summary_large_image">','<meta name="twitter:title" content="'+escape(title)+'">','<meta name="twitter:description" content="'+escape(desc)+'">','<meta name="twitter:image" content="'+escape(image)+'">','<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')+'</script>','<!-- FQ SEO END -->'];
 html=html.replace('</head>',tags.join('\n')+'\n</head>');fs.writeFileSync(file,html);
}
const sitemapPages=pages.filter(x=>!['condiciones.html','privacidad.html','cookies.html','aviso-legal.html'].includes(x));
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+(isPublic?sitemapPages.map(x=>'  <url><loc>'+escape(loc(x))+'</loc></url>').join('\n'):'  <!-- Vista privada: se generará al activar la publicación definitiva. -->')+'\n</urlset>\n';
fs.writeFileSync('sitemap.xml',sitemap);
const robots=isPublic?`# FQ STUDIO · visibilidad en búsqueda, sin autorización específica para entrenamiento OpenAI/Anthropic.
User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

# Google-Extended: fundamentación en Gemini y posible entrenamiento.
User-agent: Google-Extended
Allow: /

Sitemap: ${base}sitemap.xml
`:'User-agent: *\nDisallow: /\n';
fs.writeFileSync('robots.txt',robots);
fs.writeFileSync('llms.txt','# FQ STUDIO\n\n> Diseño y desarrollo web a medida, presencial o en remoto por Fernando Quintero.\n\n'+sitemapPages.filter(x=>x!=='tarjeta.html').map(x=>'- ['+x.replace('.html','')+']('+loc(x)+')').join('\n')+'\n\nArchivo orientativo, sin garantía de indexación ni posición.\n');
console.log(isPublic?'SEO de producción preparado. Comprueba dominio, consentimiento, formulario, Search Console y QR.':'SEO de vista privada preparado. Indexación bloqueada intencionadamente hasta la publicación definitiva.');
if(isPublic&&c.cardQrTarget!==loc('tarjeta.html'))console.warn('El QR actual dirige a '+c.cardQrTarget+'. Regénéralo si prefieres que apunte a '+loc('tarjeta.html'));
