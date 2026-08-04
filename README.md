# Portafolio — Nayeli Altamar

React 19 · Vite 6 · CSS puro · Bilingüe español/inglés

## Arrancar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

Sin Tailwind ni librerías de UI a propósito: son dos dependencias en total, así
que el sitio carga rápido y el build no se rompe por una versión menor. Si
prefieres Tailwind más adelante, la paleta ya está en variables CSS y se migra
sin tocar los componentes.

## Dónde se cambia cada cosa

| Quieres cambiar | Abre |
|---|---|
| Cualquier texto, en cualquier idioma | `src/contenido.js` |
| Colores, tipografías, espaciados | `src/globals.css` (bloque `:root`) |
| Orden o número de secciones | `SECCIONES` en `src/contenido.js` |
| Estructura de una sección | `src/App.jsx` |
| La sonda lateral | `src/Sonda.jsx` |

**El contenido está separado del código a propósito.** Para actualizar el
portafolio dentro de seis meses no vas a tener que releer los componentes: se
edita `contenido.js` y ya.

Cada entrada tiene `es` y `en`. Si añades algo en un idioma y lo olvidas en el
otro, esa parte sale vacía — no hay traducción automática, y es mejor así.

## Pendientes

1. **Imagen para compartir** de 1200×630 en `public/portada.png`, y descomentar
   las dos líneas de `og:image` en `index.html`. Es lo que se ve cuando pegas el
   enlace en LinkedIn o WhatsApp.
2. **Capturas del proyecto del SENA**, si decides incluirlas. Es el único
   proyecto sin enlace ni repositorio, así que unas imágenes lo convierten de
   descripción en prueba. Tapa antes cualquier dato de una persona real.

El campo `estado` del proyecto Atlas queda vacío a propósito: el backend duerme
fuera de la franja del cron (9–20, hora de Bogotá) y un monitor lo registraría
como caída. Si algún día montas una página de estado, pega la URL ahí y el
botón aparece solo.

## Decisiones de diseño

**La paleta y las tipografías son las de Atlas.** Los mismos azules, el mismo
glauco, Playfair Display y Nunito. Quien salte de aquí a la app reconoce la
misma mano, que es lo que hace que un portafolio parezca de alguien y no una
plantilla.

**La sonda.** La línea vertical de la izquierda con una plomada que baja
mientras lees. Una sonda mide profundidad soltando un peso hasta que toca
fondo: es el gesto de tus dos proyectos —medir algo y leer el resultado sin
adornarlo— y conecta con la metáfora marina de Atlas sin repetirla. Se oculta
por debajo de 1180 px, donde robaría espacio al contenido.

**El tema se aplica antes de que React monte**, con un script inline en
`index.html`. Sin eso, quien tiene el modo oscuro guardado ve un fogonazo
blanco en cada carga.

**Se respeta `prefers-reduced-motion`.** Con esa preferencia activada, las
apariciones al hacer scroll y el desplazamiento suave se desactivan enteros.

## Despliegue en Vercel

Framework **Vite**, build `npm run build`, salida `dist/`. El `vercel.json` ya
reescribe las rutas a `index.html`.

No hay variables de entorno: el sitio es estático y no llama a ninguna API.

## Accesibilidad

- Enlace de salto al contenido, visible solo al tabular.
- Contraste comprobado en los dos temas.
- Foco visible en todo lo interactivo.
- El selector de idioma cambia `lang` del documento, no solo el texto.
- La sonda es navegable con teclado y está etiquetada como navegación.

Cuando lo despliegues, pásale PageSpeed en móvil y en escritorio. Debería
quedar bastante por encima de Atlas: aquí no hay imágenes pesadas ni llamadas a
red.