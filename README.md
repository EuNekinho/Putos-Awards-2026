# Putos Awards 2026

## Publicación en GitHub Pages

1. Descomprime el ZIP y sube su contenido a la raíz del repositorio. Comprueba que index.html queda en la raíz y que assets conserva su estructura.
2. En Settings → Pages selecciona Deploy from a branch, la rama main (o la que hayas usado) y /(root). Guarda los cambios.
3. Abre el enlace de Pages al terminar el despliegue. Añade ?demo=1 al final de la URL para simular votos. Los enlaces a Google Forms abren el formulario real incluso en la demo.

La web funciona sin compilación. Puedes abrir index.html en local. El calendario es informativo y los votos se envían únicamente desde el formulario.

## Resultados en directo

Sin configurar nada, la web muestra las fechas y permite ir al formulario. Para publicar también los totales, necesitas acceso de edición al formulario.

1. Abre Apps Script desde el formulario. Guarda una copia de tu código anterior. Sustituye el código de la versión anterior de Putos Awards por apps-script/Code.gs, conservando cualquier función ajena al proyecto. Solo puede haber un doGet. Esta versión devuelve JSON en lugar de la página antigua.
2. Guarda, ejecuta configurar y autoriza el acceso. La cuadrícula debe tener las filas Semana 21, Semana 28 y Semana 4 y los siete días de la semana como columnas.
3. En Implementar → Nueva implementación elige Aplicación web. Ejecuta como propietario y permite acceso a cualquier persona si quieres que el recuento sea público. Si tu cuenta impide el acceso anónimo, deja RESULTS_URL vacío.
4. Abre la URL terminada en /exec en una ventana privada. Comprueba que entrega total y votes (21 cifras) sin pedir iniciar sesión. Contrasta los datos con Respuestas.
5. Pega esa URL entre las comillas de RESULTS_URL en config.js y guarda el cambio en GitHub. Abre la página sin ?demo=1 para comprobarlo. Si ves HTML en vez de JSON, comprueba la versión de la implementación.

La URL y el recuento serán públicos. El script solo devuelve los totales, sin nombres ni respuestas individuales. Cada envío cuenta, aunque se repita el nombre o se deje la cuadrícula en blanco. La web consulta cada 30 segundos y el servidor puede reutilizar datos durante 15 segundos.

Tipografía Cormorant Garamond incluida bajo la licencia de assets/OFL.txt.
