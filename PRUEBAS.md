# Pruebas realizadas

- Sintaxis de todos los archivos JS y script de publicación: correcta con Node.
- Enlaces y rutas estáticas internas: sin rutas rotas detectadas.
- Chromium con recursos locales incrustados (navegación HTTP local restringida en este entorno; las fuentes externas no se cargaron):
- Inicio 320px: OK
- Inicio 390px: OK
- Inicio 768px: OK
- Inicio 1440px: OK
- Formulario POST: estados de éxito/error con respuesta simulada OK (no envío real)
- Tres demos: capturas a 1200 y 390 px, sin desbordamiento horizontal.
- En 390 px: inicio, proyectos, catálogo, presupuesto, caso y páginas legales sin excepciones JS ni desbordamiento.
- Cambio claro/oscuro, 4 tarjetas de proyecto, 3 planes, selección/limpieza del catálogo, asesoramiento y cálculo Premium + 6 meses (828,80 €) comprobados.
- Validación del lanzamiento sin datos reales: bloqueada correctamente.

Pendiente en entorno real: persistencia local, portapapeles, guardado PDF, navegación HTTP, carga de fuentes, proveedores y correo real, Safari/Firefox y rendimiento. No se ha hecho una auditoría WCAG ni se ha publicado el sitio.
