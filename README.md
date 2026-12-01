# GORO Sushi — Carta Digital & Vitrina Web (Temuco)

Sitio web estático de una sola página (`/#`) diseñado a medida para **GORO Sushi**, con toda la carta oficial, estética minimalista japonesa (`#171719`, `#F8F0DB`, `#FF92A7`), esquinas arquitectónicas rectas (`0px`) y botón **«Pedir aquí»** estilo sello japonés *Hanko / Nafuda* directo a WhatsApp (`+56 9 2944 2623`).

## Cambios en esta versión (v11)

- **Footer con información práctica compacta:** Horario (martes a domingo, 17:00 a 24:00 hrs), Zona de reparto (todo Temuco) y Contacto (WhatsApp + Instagram [@gorosushi](https://www.instagram.com/gorosushi/)). Además se añadió JSON-LD (schema.org) con horario, zona y redes para mejorar cómo aparece el negocio en Google.
- **Reseñas:** textos de ejemplo más cortos y **duración adaptativa**: cada reseña dura 5,6 s y las más largas reciben tiempo extra (+0,32 s por palabra sobre 18 palabras, tope 9,5 s) para poder leerse. Se ajusta en `js/main.js` → `GORO_CONFIG`.
- **Nota global de Google** bajo el título de la sección (`<a class="reviews-rating">`).
- **Legibilidad en celular:** etiquetas y textos pequeños pasaron de 0.62–0.72 rem a 0.74–0.78 rem, descripciones de platos a 0.94 rem, y el gris atenuado (`--cream-muted`) se aclaró para mejor contraste. Footer y enlaces con áreas táctiles más cómodas.
- Header, barra «Menú Carta» y dock móvil ahora son 100 % opacos (sin blur) para no ver contenido a través.

> ### ⚠️ Antes de publicar: datos de ejemplo
> 1. Las **6 reseñas** siguen siendo de ejemplo.
> 2. La **nota «4,9» y «120 reseñas»** también son de ejemplo: edítalas en `index.html` (bloque `reviews-rating`, incluido el `aria-label`) con los datos reales de tu ficha de Google.
> 3. El enlace «Ver todas las reseñas en Google» y el de la nota apuntan a una búsqueda en Google Maps; reemplázalos por el enlace directo de tu ficha.

## Cambios anteriores (v10) — rendimiento

- **Sección «Reseñas» optimizada** (probada con CPU limitada 4×: escritorio de ~13 a ~59 fps y móvil de ~27 a ~60 fps):
  - Los cerezos pasaron de un SVG de 450 flores animado con máscara CSS a **imágenes WebP estáticas** (`sakura-left/right(.-sm).webp`, 55–88 KB) con el degradado ya incorporado; en celular se carga la versión más liviana y sin balanceo.
  - Los pétalos pasaron de un `<canvas>` redibujado en cada fotograma a **elementos CSS animados solo con `transform`/`opacity`** (GPU, sin JavaScript por fotograma). 20 en escritorio, 14 en tablet y 9 en celular.
  - Se eliminó el `backdrop-filter` (blur) de la tarjeta de reseñas y también del **header, barra «Menú Carta» y barra inferior móvil**: se recalculaban en cada fotograma sobre la animación. Ahora usan fondo casi opaco (mismo aspecto).
  - Todo (cerezos, pétalos y rotación) **se pausa cuando la sección no está en pantalla** o la pestaña está oculta.
- **Promo 3 — Low Carb:** la foto ya no ocupa todo el ancho; ahora es una columna 4:3 del mismo tamaño que las primeras promos, con el detalle al lado (igual que «GORO Economic 60»). En móvil se apila como el resto.

## Cambios anteriores (v9)

- **Nueva sección «Reseñas» (`#resenas`)** al final de la landing, en reemplazo de «Esencia GORO». Muestra reseñas de Google Business Profile **de a una, cambiando cada 5,6 segundos** (barra de progreso por reseña, contador, navegación manual y botón Pausar/Reanudar; también se pausa al pasar el cursor, al enfocar con teclado, en pestañas ocultas y cuando la sección no está en pantalla).
- **Ambientación japonesa:** cerezos sakura a ambos lados, pétalos cayendo, sello *hanko* `声`, círculo *ensō* tenue y la misma paleta/tipografía/esquinas rectas del sitio. Respeta `prefers-reduced-motion`.
- El enlace del menú «Esencia GORO» pasó a «Reseñas».

> ### ⚠️ Importante: reseñas de ejemplo
> Los 6 textos incluidos son **de ejemplo (placeholder)**. Antes de publicar, reemplázalos por reseñas reales copiadas de tu Google Business Profile
> (en `index.html`, bloque `<section class="reviews-section">`, cada `<article class="review-slide">`: cambia el nombre, la inicial del avatar y el texto).
> Para agregar/quitar reseñas: duplica/elimina un `<article>` **y** su botón `<button class="review-tick">` correspondiente (y ajusta el «/ 06» del contador).
> El botón «Ver todas las reseñas en Google» apunta a una búsqueda en Google Maps; reemplázalo por el enlace directo de tu ficha.
> La velocidad se cambia en `js/main.js` → `GORO_CONFIG.reviewIntervalMs` (5600 = 5,6 s).

## Cambios anteriores (v8)

- **Escritorio (`> 920px`):** El botón **«Pedir aquí»** se trasladó a la barra de navegación superior fija, ubicado **a la izquierda de «Inicio»** con estética japonesa (sello *hanko* `注文`, doble marco arquitectónico *nafuda*, esquinas rectas de `0px`, barrido *shoji* al pasar el cursor y divisor vertical antes de *Inicio*).
- **Celular / Móvil (`<= 920px`):** El botón **«Pedir aquí»** se ubica como barra inferior fija en la **zona natural del pulgar** (*thumb-zone dock*), manteniendo el encabezado superior limpio y sin duplicar botones.

## Estructura del proyecto

```text
goro-sushi-web-v11/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
    └── img/
        ├── favicon.png
        ├── logo-goro.png
        ├── logo-goro-square.png
        ├── sakura-left.webp / sakura-right.webp
        ├── sakura-left-sm.webp / sakura-right-sm.webp
        └── carta/
            ├── ceviche-goro.jpg
            ├── crunch-panko.jpg
            ├── hand-roll.jpg
            ├── hero-signature.jpg
            ├── low-carb.jpg
            ├── rolls-fritos.jpg
            ├── rolls-palta.jpg
            ├── rolls-salmon.jpg
            ├── sushi-burger.jpg
            └── tabla-economic.jpg
```

## Despliegue

1. **GitHub Pages (gratis):** Sube el contenido de esta carpeta a un repositorio público en GitHub, ve a **Settings → Pages**, selecciona la rama `main` y carpeta `/ (root)`, y guarda.
2. **Hosting tradicional (cPanel / HostGator):** Sube los archivos dentro de `public_html/` manteniendo exactamente la misma estructura de carpetas.
