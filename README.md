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
