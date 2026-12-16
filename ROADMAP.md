# Hoja de ruta — APMY

Portfolio personal de Antonio Madrazo en https://apmy.es: proyectos y laboratorio de oficina técnica, fabricación en madera, obra y software. Es un sitio Astro estático publicado en GitHub Pages que sustituyó al antiguo WordPress.

La web nueva está publicada con dominio propio y HTTPS, y el contenido está migrado y reescrito. La infraestructura (DNS, correo, subdominio antiguo y baja del alojamiento) se gestiona en el proyecto migracion-ionos. Aquí queda la web: rendimiento y nuevas entradas.

<!-- nexus:indice -->
## Completadas

- [x] R-4 Inventario de la web antigua y copia de sus fuentes
  Rastreo de las URLs públicas del WordPress y copia verificable de las fuentes, cerrada con el alcance acordado.
- [x] R-9 Revisión de calidad antes de publicar
  Comprobación de borradores, marcadores provisionales, enlaces y recursos internos en el build.
- [x] R-10 Revisión visual antes de publicar
  Revisión manual de páginas y contenido visual antes de la primera publicación.
- [x] R-11 Limpieza de fuentes y configuración sin uso
  Retirado el código y la configuración heredados que la web nueva no usa.
- [x] R-12 Continuidad y páginas auxiliares
  Páginas auxiliares, metadatos y primeras rutas de continuidad desde la web antigua.
- [x] R-13 Diagnóstico de referencias externas
  Revisión de los enlaces externos de las entradas y de los que no se pueden comprobar automáticamente.
- [x] R-14 Repositorio público y build en GitHub Actions
  Repositorio público con workflow que comprueba, compila y verifica que no se publica documentación privada.
- [x] R-15 Versión de prueba en GitHub Pages
  Primera publicación de prueba compatible con Pages y verificada.
- [x] R-17 Dominio apmy.es con HTTPS
  La web se sirve en apmy.es desde GitHub Pages, con DNS propagado, certificado válido y redirecciones comprobadas.
- [x] R-6 Revisión editorial y créditos de las entradas
  Textos revisados por el autor, autoría de fotografías confirmada y créditos resueltos.
- [x] R-20 Fotografías del recorrido profesional
  Fotografías existentes integradas en los hitos del recorrido de la portada.
- [x] R-21 Proyecto de la reforma integral de la vivienda
  Proyecto bisagra recuperado, ampliado y con su fotografía.
- [x] R-22 Selección definitiva de medios
  Cerrada por decisión del autor: se publican los medios disponibles y no se buscan más.
- [x] R-23 Recorrido proporcional con la cronología confirmada
  Línea de tiempo de la portada a escala real con las fechas contrastadas.
- [x] R-24 Primer año del canal de YouTube
  Entrada de laboratorio sobre el canal, con fuentes y enlace desde el recorrido.
- [x] R-25 Caliber Guard: producto, usabilidad y desarrollo con IA
  Proyecto de la app reescrito e integrado.
- [x] R-30 Ancho útil compartido con la cabecera
  Textos, imágenes, índices y créditos usan el mismo ancho que la navegación en todas las páginas interiores.
- [x] R-27 Quitar de la web publicada los recursos sin uso
  Inventario de los 392 archivos públicos, fuentes, CSS y código: solo sobraban tres fotos del recorrido retiradas en octubre (4,3 MB). Se quitaron; los originales siguen guardados y los medios de URLs antiguas se mantienen.
- [x] R-28 Medir con PageSpeed y corregir, sobre todo las imágenes
  Medido con Lighthouse en local (PageSpeed no admite consultas anónimas): 100 en todo antes y después. La imagen principal carga antes en casi todas las páginas y la silla pesa casi la mitad.
- [x] R-29 Valorar el paso de las imágenes editoriales a WebP
  58 imágenes pasadas a WebP, de 14,1 a 4,8 MB: fotos a calidad 90 para no perder la veta y capturas sin pérdida de legibilidad. Las URLs antiguas sirven el WebP; los originales siguen guardados.
- [x] R-26 Decidir dónde alojar los archivos históricos
  Se quedan en Pages, pero publicados una sola vez en sus URLs antiguas: se quitó la copia duplicada y la web publicada bajó de 205 a 111 MB, con las 344 URLs antiguas intactas.
- [x] R-33 Servir cada imagen al tamaño en que se muestra
  Cada imagen tiene copias de 640, 960 y 1280 px y el navegador elige la que necesita. En móvil, la reforma baja de 485 a 307 KiB y la silla de 486 a 222, y desaparece el aviso de Lighthouse.
- [x] R-31 Publicar la entrada de laboratorio de Obra en datos
  Publicada el 9 de diciembre de 2026 como estaba programado, con sus dos gráficos y el enlace a la ficha de APMYSoft. Después se generaron los tamaños de sus imágenes.
- [x] R-34 Publicar la entrada de laboratorio sobre APMYSoft
  Publicada el 15 de diciembre de 2026 con la captura del mapa de raíces. Explica por qué los proyectos digitales están en software.apmy.es y enlaza a la historia de esta web.

## Infraestructura

- [ ] R-35 Limpiar los registros de IONOS que quedan en proyectos.apmy.es
  El subdominio solo redirige a apmy.es, pero conserva el correo y el autodiscover de 1and1 y un TXT antiguo. Se gestiona en migracion-ionos, punto 6 de sus pendientes de cierre.

## Descartadas

- [x] R-5 Continuidad de las URLs antiguas del subdominio de proyectos
  Pasa al proyecto migracion-ionos, que gestiona DNS y Cloudflare. El 8-12-2026 el subdominio ya lo sirve Cloudflare con HTTPS; falta que la redirección sea permanente y lleve siempre a la portada.
- [x] R-16 Confirmar las dependencias del alojamiento antiguo
  Pasa al proyecto migracion-ionos. El 8-12-2026 los DNS y el correo de apmy.es ya están en Cloudflare.
- [x] R-18 Seguimiento de producción tras el cambio de dominio
  Pasa al proyecto migracion-ionos, junto con el resto del cambio de infraestructura.
- [x] R-19 Retirar el alojamiento antiguo
  Pasa al proyecto migracion-ionos, que lleva la baja del alojamiento y sus dependencias.
- [x] R-32 Trasladar el correo antes de retirar el alojamiento
  Pasa al proyecto migracion-ionos. El 8-12-2026 el correo de apmy.es ya recibe por Cloudflare Email Routing.
<!-- /nexus:indice -->

## Detalle de lo pendiente

El detalle de cada tarea (criterios de cierre, datos de proveedores, dominios, contratos y correo) está en la documentación de trabajo local del autor, `documentacion/ROADMAP.md`, que no se publica en este repositorio. Este fichero solo contiene el índice.

Historial de lo hecho: `documentacion/LOG-DESARROLLO.md` (local). Los números R-N son los mismos en ambos ficheros y no se reutilizan. Las tareas cerradas antes de este índice que no aparecen arriba (R-1 a R-3, R-7 y R-8) están registradas en ese log.
