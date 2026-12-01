# GORO Sushi — Carta Digital & Vitrina Web (Temuco)

Sitio web estático de una sola página (`/#`) diseñado a medida para **GORO Sushi**, con toda la carta oficial, estética minimalista japonesa (`#171719`, `#F8F0DB`, `#FF92A7`), esquinas arquitectónicas rectas (`0px`) y botón **«Pedir aquí»** estilo sello japonés *Hanko / Nafuda* directo a WhatsApp (`+56 9 2944 2623`).

## Cambios en esta versión (v8)

- **Escritorio (`> 920px`):** El botón **«Pedir aquí»** se trasladó a la barra de navegación superior fija, ubicado **a la izquierda de «Inicio»** con estética japonesa (sello *hanko* `注文`, doble marco arquitectónico *nafuda*, esquinas rectas de `0px`, barrido *shoji* al pasar el cursor y divisor vertical antes de *Inicio*).
- **Celular / Móvil (`<= 920px`):** El botón **«Pedir aquí»** se ubica como barra inferior fija en la **zona natural del pulgar** (*thumb-zone dock*), manteniendo el encabezado superior limpio y sin duplicar botones.

## Estructura del proyecto

```text
goro-sushi-web-v8/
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
