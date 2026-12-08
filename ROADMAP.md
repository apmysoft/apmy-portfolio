# Hoja de ruta — APMY

Portfolio personal de Antonio Madrazo en https://apmy.es: proyectos y laboratorio de oficina técnica, fabricación en madera, obra y software. Es un sitio Astro estático publicado en GitHub Pages que sustituyó al antiguo WordPress.

La web nueva está publicada con dominio propio y HTTPS, y el contenido está migrado y reescrito. Queda cerrar la continuidad de las URLs antiguas, retirar el alojamiento anterior, mejorar el rendimiento y seguir publicando entradas.

<!-- nexus:indice -->
## Base y publicación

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

## Contenido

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
- [ ] R-31 Publicar la entrada de laboratorio de Obra en datos
  Lectura para oficina técnica de los precios de materiales del INE desde 2020. Programada para el 9 de diciembre de 2026 a las 9:30, después de la ficha de APMYSoft.

## Continuidad y retirada de la web antigua

- [ ] R-5 Continuidad de las URLs antiguas del subdominio de proyectos
  Cada URL histórica relevante debe tener una decisión y un destino comprobable; falta resolver rutas y parámetros que hoy van todos a la portada.
- [ ] R-16 Confirmar las dependencias del alojamiento antiguo
  Revisar qué servicios dependen todavía del alojamiento anterior antes de retirarlo, con un plan de contingencia.
- [ ] R-18 Seguimiento de producción tras el cambio de dominio
  Comprobar en la infraestructura final URLs antiguas, medios, metadatos y servicios, y dejar registrado el seguimiento inicial.
- [ ] R-19 Retirar el alojamiento antiguo
  Darlo de baja cuando ya no haga falta, conservando el dominio y las copias, y sin dejar servicios dependientes.
- [ ] R-32 Trasladar el correo antes de retirar el alojamiento
  Migrar las direcciones de correo, su historial y su envío con margen antes de la renovación del alojamiento.

## Calidad y rendimiento

- [x] R-30 Ancho útil compartido con la cabecera
  Textos, imágenes, índices y créditos usan el mismo ancho que la navegación en todas las páginas interiores.
- [x] R-27 Quitar de la web publicada los recursos sin uso
  Inventario de los 392 archivos públicos, fuentes, CSS y código: solo sobraban tres fotos del recorrido retiradas en octubre (4,3 MB). Se quitaron; los originales siguen guardados y los medios de URLs antiguas se mantienen.
- [ ] R-28 Medir con PageSpeed y corregir, sobre todo las imágenes
  Línea base hecha: 100 en todas las categorías en móvil y escritorio. Corregidos el CSS que bloqueaba el pintado y la prioridad de la imagen principal; falta medir de nuevo tras publicar.
- [x] R-29 Valorar el paso de las imágenes editoriales a WebP
  58 imágenes pasadas a WebP, de 14,1 a 4,8 MB: fotos a calidad 90 para no perder la veta y capturas sin pérdida de legibilidad. Las URLs antiguas sirven el WebP; los originales siguen guardados.
- [x] R-26 Decidir dónde alojar los archivos históricos
  Se quedan en Pages, pero publicados una sola vez en sus URLs antiguas: se quitó la copia duplicada y la web publicada bajó de 205 a 111 MB, con las 344 URLs antiguas intactas.
<!-- /nexus:indice -->

## Detalle de lo pendiente

El detalle de cada tarea (criterios de cierre, datos de proveedores, dominios, contratos y correo) está en la documentación de trabajo local del autor, `documentacion/ROADMAP.md`, que no se publica en este repositorio. Este fichero solo contiene el índice.

Historial de lo hecho: `documentacion/LOG-DESARROLLO.md` (local). Los números R-N son los mismos en ambos ficheros y no se reutilizan. Las tareas cerradas antes de este índice que no aparecen arriba (R-1 a R-3, R-7 y R-8) están registradas en ese log.
