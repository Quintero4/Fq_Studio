# FQ STUDIO — Versión 4.0

Versión 3 conservada. Se añade la página independiente `disena-tu-web.html`, accesible desde el menú y desde Servicios en la portada. Esta es solo la estructura inicial, sin implementar todavía el editor o sus funciones. `css/v4.css` contiene sus estilos.

---

# FQ STUDIO — Versión 3.0 · Tinta viva

Portfolio de Fernando Quintero con identidad editorial centrada, una columna y una marca generativa que se descompone y reconstruye en Canvas. Sin frameworks ni compilación.

## Abrir la web

Descomprime el ZIP y abre la carpeta con VS Code. Usa Live Server desde index.html o ejecuta `python -m http.server 8000` y visita http://localhost:8000. Puedes llevar todos los archivos estáticos a la raíz de tu repositorio de GitHub Pages.

## Código de la versión 3

- index.html: portada vertical y exposición de proyectos.
- css/v3.css: identidad visual, menú centrado y adaptación a móvil.
- css/styles.css: estilos base para componentes y páginas heredadas.
- js/ink.js: monograma FQ interactivo, transformación generativa y cambio de captura ordenador/móvil.
- js/config.js: configuración comercial, datos de contacto y publicación.
- assets/projects y assets/previews: demostraciones y capturas originales.

La página de inicio, el catálogo, el configurador de presupuestos, la galería y las páginas de información siguen una composición centrada. Las demostraciones originales conservan sus propios diseños.

Antes de publicar comercialmente, configura los datos reales de contacto y revisa la autorización del caso, el alcance comercial y los textos legales. El formulario no envía mensajes sin configurar un canal real. La documentación original se conserva debajo como referencia de las funcionalidades heredadas.

---

# FQ Studio — versión 3.1

Portfolio completo en HTML, CSS y JavaScript, sin framework ni compilación obligatoria. Mantiene la identidad editorial azul, la cinta SVG animada, el modo claro/oscuro y las tres demostraciones originales. La versión reúne en una sola carpeta los archivos individuales más recientes enviados por Fernando y las mejoras comerciales.

## 1. Abrir la web

1. Descomprime el ZIP en una carpeta.
2. Entra en `fq-studio` y abre `index.html` para una inspección visual rápida. Para utilizar almacenamiento local, portapapeles y navegación de forma fiable, sirve la carpeta con `python -m http.server 8000` desde una terminal y visita `http://localhost:8000`. También puedes usar Live Server en VS Code.
3. Prueba los cuatro proyectos, los tres planes, el catálogo, la calculadora y la versión móvil. Las demos están marcadas como ficticias; sus formularios no realizan citas ni reciben datos personales.

## 2. Qué se ha cambiado

- Portada: propuesta comercial más clara, precio desde 299 €, plazo orientativo 10–21 días y trato directo. Acceso para quien no sabe qué plan contratar.
- Inicio: cuatro proyectos, presentación personal, servicios expresados en beneficios, caso real, tarifas sin desplegable, proceso, catálogo, FAQ y contacto.
- Proyectos: seis capturas WebP reales de las demostraciones (ordenador y móvil), optimizadas, sin imágenes de stock. La portada del caso Cristina no se presenta como captura: el sitio externo no pudo consultarse desde el entorno de pruebas. Hay soporte para incorporar sus capturas cuando se disponga de ellas.
- Caso de Cristina: objetivos, solución, servicios y enlace real. No se inventan cifras ni testimonios. Un testimonio autorizado puede activarse desde configuración.
- Planes: 299/449/649 € y 2/3/5 rondas, límites propuestos de 5/8/12 secciones y 1/1/hasta 3 páginas. Los límites son una decisión comercial propuesta que debes comprobar frente a tu capacidad; puedes cambiarlos en `config.js` y en condiciones.
- Forma de pago del plan web: 50 % anticipado antes de iniciar el desarrollo y 50 % tras la publicación. El configurador desglosa ambos importes; el mantenimiento y la renovación se acuerdan por separado.
- Renovación: 39,90 € anuales. Mantenimiento opcional: 89,90 € cada trimestre, hasta 10 cambios menores mensuales no acumulables. Se distinguen fallos del desarrollo y cambios de contenido.
- Catálogo: vista previa reactiva de paletas, colores de texto, tipografías, títulos, tarjetas, transiciones y extras; admite varias referencias, usa la última de cada categoría para la vista previa y permite delegar las decisiones en FQ Studio. Resumen, portapapeles y PDF mediante impresión del navegador.
- Presupuesto: desglose de prestaciones, mantenimiento y total; PDF, copiar, correo y WhatsApp. No cobra ni realiza una contratación automática.
- Contacto: POST asíncrono a un endpoint configurado, estados de envío, error y límite, campo antispam sencillo y alternativas de correo/WhatsApp. Sin endpoint no finge que ha enviado una consulta.
- Condiciones: titularidad del dominio del cliente, pago directo al proveedor, continuidad sin mantenimiento, migración de dominio/correo, no entrega ordinaria de código, entrega excepcional por cese de actividad y licencia limitada de los materiales del cliente. El uso del trabajo en el portfolio exige permiso específico. La exclusividad de promoción se ha interpretado como promoción del trabajo de desarrollo por FQ Studio, sin impedir al cliente anunciar su negocio. La cláusula de cese exceptúa la conservación obligatoria y las copias técnicas con plazo de eliminación; revisión jurídica pendiente.
- Demos: espacios para presentar profesionales, equipo, instalaciones o fotografías reales cuando existan; no se han inventado personas ni datos sanitarios. Revisión de horarios y encabezados móviles de Distrito 95.
- Accesibilidad: preferencias de movimiento reducido, foco de teclado, Escape en menú principal, etiquetas, textos alternativos y estados accesibles. No equivale a una auditoría WCAG certificada.
- SEO: títulos y descripciones, `noindex` en demos ficticias y resumen. Sitemap y canónicas generables tras configurar dominio real y aprobar el lanzamiento.

## 3. Configurar datos reales (archivo `js/config.js`)

Edita solo los valores entre comillas, manteniendo las comas y la sintaxis. No incluyas contraseñas, tarjetas ni claves privadas en este archivo: se descarga al navegador.

| Campo | Qué debes escribir |
|---|---|
| `email` | Correo público de FQ Studio, no el de Cristina |
| `whatsapp` | Tu número público en formato internacional, por ejemplo `34` seguido de los dígitos de tu número |
| `linkedin`, `instagram` | URL pública de tus perfiles, opcional |
| `github` | Ya configurado: `https://github.com/Quintero4` |
| `domain` | URL HTTPS de FQ Studio, sin ruta |
| `formEndpoint` | Endpoint HTTPS de un formulario real que admita POST con FormData y devuelva una respuesta HTTP correcta |
| `portrait` | Ruta `assets/fernando.webp` una vez tengas tu foto y hayas copiado el archivo; si está vacío se muestra el monograma FQ |
| `clientPreview.desktop`, `.mobile` | Rutas WebP de capturas de la web de Cristina, con permiso; la portada editorial permanece si faltan |
| `testimonial` | `null` mientras no haya una opinión real; cuando exista, sustituir por `{ "authorized": true, "text": "Texto exacto autorizado", "author": "Nombre autorizado" }` |
| `legal.nif`, `legal.address` | Identidad fiscal y domicilio profesional reales, no datos de ejemplo |
| `legal.retention`, `legal.processors` | Plazo de conservación y proveedores/encargados/transferencias confirmados tras revisar privacidad |
| `legal.reviewed` | `true` solo tras completar y revisar la documentación |
| `legal.portfolioAuthorized` | `true` solo tras confirmar autorización de uso del caso real |

Los campos legales se muestran desde configuración en aviso legal y privacidad. El estado inicial es borrador. La fotografía y opinión son opcionales: no bloquean la navegación ni se inventan.

## 4. Activar el envío del formulario

Una opción compatible con una web estática es un servicio externo de formularios, por ejemplo Formspree. Crea y verifica tu formulario en tu propia cuenta, configura el destinatario, copia el endpoint HTTPS que proporcione el servicio en `formEndpoint` y revisa sus límites, configuración antispam y obligaciones de privacidad. La implementación utiliza `fetch` con POST, `FormData` y `Accept: application/json`. No se ha creado una cuenta ni enviado un mensaje real. No publiques hasta comprobar un envío real y la recepción en tu bandeja. Si el servicio devuelve un error, el formulario conserva los datos y ofrece una vía alternativa. Sin endpoint, el formulario prepara un correo/WhatsApp o permite copiar la consulta en modo prueba.

Documentación: https://help.formspree.io/es/articles/building-your-form/submit-forms-with-javascript-ajax

## 5. Preparar publicación y SEO

- Confirma alcance, precios, impuestos, pagos, garantías, condiciones, proveedores y derechos de imágenes. Revisión legal recomendada antes de dar a los textos carácter contractual. La documentación no acredita cumplimiento jurídico por sí misma. Consulta oficial: https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930 y https://www.aepd.es/.
- El archivo `robots.txt` sigue bloqueando rastreo mientras falta configuración; no es una contraseña ni control de acceso. El sitemap sigue vacío de forma deliberada. No publiques un borrador ni información de clientes sin autorización.
- Instala Node.js si no está disponible y ejecuta `node preparar-publicacion.mjs` desde la carpeta `fq-studio`. Valida los campos de publicación, genera el sitemap con dominio real, permite rastreo y añade canónicas a las páginas públicas. Si faltan campos, no altera los archivos. No verifica por sí solo si un correo, endpoint o dominio pertenece realmente a FQ Studio.
- Revisa las canónicas, robots y sitemap después de ejecutarlo. Comprueba en dispositivos reales: enlaces, modo oscuro, formularios, PDF, contraste, accesibilidad y rendimiento. Confirma los servicios externos (fuentes, formularios) y cualquier consentimiento necesario.
- Sube el contenido de `fq-studio` a tu repositorio; conecta el repositorio a Cloudflare Pages con sitio estático, sin framework y raíz como carpeta de salida, según el panel. Verifica dominio y HTTPS. No se ha desplegado automáticamente.
- Solicita indexación a través de Search Console si corresponde, sin prometer posiciones.

## 6. Estructura

`index.html`, `proyectos.html`, `caso-cristina.html`, `catalogo.html`, `resumen.html`, `presupuesto.html`, `condiciones.html`, `privacidad.html`, `aviso-legal.html`, `404.html`; `css/styles.css`; `js/config.js`, `main.js`, `prices.js`, `catalogo.js`, `presupuesto.js`; `assets/projects` (demos); `assets/previews` (capturas); `robots.txt`, `sitemap.xml`, `preparar-publicacion.mjs`.

Nota de propiedad intelectual: que no se entreguen archivos fuente como entregable ordinario no impide que un navegador consulte el HTML/CSS/JS publicado. Las licencias de terceros se respetan y la entrega excepcional no equivale por sí sola a una cesión ilimitada de derechos.

## Constructor de webs — Diseña tu web

Abre `disena-tu-web.html` desde el sitio publicado o desde un servidor local.
El editor tiene seis etapas, una vista previa ejecutable de 1120 y 390 píxeles y
muestra el resultado en el editor, sin una opción de descarga de la web.

- Marca: logo PNG (comprueba transparencia), nombre, título y descripción.
- Estilo: seis paletas, colores personalizados, fondos sólidos/degradados/fotográficos y seis familias tipográficas.
- Tarjetas: nueve estilos, hasta ocho tarjetas, edición de contenido y sección opcional.
- Imágenes: biblioteca local de hasta diez archivos PNG, JPG o WebP; portada, fondo y galería vertical, cuadrícula o carrusel.
- Contacto: teléfono móvil, fijo o WhatsApp; correo profesional, reservas o atención al cliente; horario y dirección.
- Resultado: vista completa dentro del editor y guardado/importación JSON.

El borrador se guarda en IndexedDB del navegador. Las imágenes se redimensionan localmente y no se envían a un servidor.
El constructor no ofrece descarga de HTML ni publicación directa; los borradores JSON permiten continuar editando.
Los enlaces de contacto son enlaces directos; no hay un formulario con backend.

## Versión 5.0

Edición independiente de la versión 4. Conserva todos los proyectos, tarifas,
configurador de presupuesto y constructor de páginas web. Incorpora una portada
de partículas con cuatro ambientes y transformación interactiva, un escaparate
de proyectos con pestañas accesibles y controles escritorio/móvil, una escena
visual del constructor con tres ejemplos y animaciones de entrada y scroll que
respetan la preferencia de movimiento reducido. No utiliza recursos de Google Store.
El contacto sigue en modo prueba hasta configurar los datos reales en js/config.js.

### Apertura audiovisual del constructor
`disena-tu-web.html` incluye una pieza de 12 segundos en bucle sin sonido,
compuesta con capturas de las demostraciones de FQ STUDIO. Hay una versión
horizontal y otra vertical, elegidas por tamaño de pantalla, con pausa manual
y pausa automática cuando sale de la pantalla; la preferencia de movimiento
reducido desactiva la reproducción automática. Los MP4 y pósteres se encuentran
en `assets/motion/`. No se añade ninguna opción de descarga HTML.

## Versión 6.0 — preparación de lanzamiento

La V6 conserva el constructor y la identidad de V5; incorpora tres páginas específicas
de servicio, metadatos de buscadores y redes, JSON-LD con datos reales de marca, tarjeta
digital de Fernando Quintero, QR personalizado, fuentes locales con licencias OFL,
política de cookies/almacenamiento y analítica GA4 opcional con consentimiento previo.

**Repositorio previsto:** https://github.com/Quintero4/Fq_Studio. Conecta ese repositorio
en Cloudflare Pages; usa configuración estática, sin comando de compilación y el directorio
que contenga index.html como salida. El repositorio de GitHub no es la URL pública:
introduce el dominio real de Cloudflare Pages o personalizado al finalizar.

1. Completa js/config.js con correo comercial, WhatsApp internacional si procede, datos
legales reales y proveedores confirmados. Revisa la autorización del proyecto real.
2. Opcional: configura analyticsId con tu propiedad GA4 (G-...). Si queda vacío, no se
carga analítica, ni se solicita consentimiento para medición que no existe.
3. Ejecuta `node preparar-publicacion.mjs --public https://tu-dominio-real/`. El script
comprueba los campos esenciales, genera canónicas, sitemap.xml, robots.txt, JSON-LD y
metadatos sociales para las URL definitivas. Sin esta operación se mantienen noindex y
el bloqueo del rastreo de la vista privada. El sitemap debe estar en el dominio final,
y robots.txt en su raíz.
4. Si deseas que el QR lleve a la página tarjeta.html, pide regenerar la imagen con el
dominio final. El QR actual dirige directamente a WhatsApp comercial del titular.
La descarga de la imagen de tarjeta no es una descarga del código HTML.
5. Verifica dominio y propiedad en Google Search Console y envía el sitemap. Comprueba
también Bing Webmaster Tools. La visibilidad no garantiza una posición concreta.
6. robots.txt permite los rastreadores de búsqueda de Google, ChatGPT y Claude una vez
activado el modo público; GPTBot y ClaudeBot se bloquean por defecto para entrenamiento.
Google-Extended se permite para fundamentación en Gemini y posible entrenamiento: si no
quieres ese uso, puedes bloquearlo sabiendo que afecta a esa fundamentación fuera de
Google Search. No es un factor de posicionamiento. llms.txt es orientativo y no garantiza
que ningún asistente lo utilice.
7. Revisa las políticas legales, el registro de almacenamiento y el proveedor definitivo
antes de lanzar. El formulario permite preparar un correo a la dirección comercial; el envío directo seguirá pendiente hasta configurar un endpoint. El chat por WhatsApp utiliza el número comercial real. No se inventan datos, reseñas ni garantías de posicionamiento.

### Proyecto Mayte Acuña
Añadido al selector de inicio y al listado de proyectos reales, con portada editorial propia y enlace a https://mayte-acuna.fquintero-prof.workers.dev/. La portada no es una captura del sitio.

### Carrusel de proyectos
La portada muestra los cinco proyectos en tarjetas desplazables horizontalmente, con avance automático cada 2 segundos mientras la sección es visible, pausa al interactuar, navegación por botones y deslizamiento táctil. Para cambiar el intervalo, modifica el valor 2000 de schedule() en js/project-carousel.js.

### El Camino
Demostración integrada en el carrusel y en proyectos.html, con todos los recursos locales de la última versión (incluidos medios y sonido). Se identifica como concepto de portfolio y sus contactos ilustrativos remiten a FQ STUDIO. La demo conserva noindex y no se incluye en el sitemap de servicios reales.
