# Web personal · Edel Pino González

Sitio estático bilingüe (inglés / español) con perfil, proyectos, experiencia y contacto, pensado para la búsqueda de trabajo remoto con horario flexible. Sin dependencias ni paso de compilación: solo HTML, CSS y un poco de JavaScript.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Todo el contenido, en los dos idiomas (`data-lang="en"` / `data-lang="es"`) |
| `styles.css` | Estilos, con modo claro y oscuro automático |
| `script.js` | Cambio de idioma, correo y LinkedIn (edita `CONFIG` arriba del archivo) |
| `favicon.svg` | Ícono de la pestaña |
| `.nojekyll` | Le dice a GitHub Pages que sirva los archivos tal cual |

## Verla en tu computadora

Abre `index.html` en el navegador. Para forzar un idioma: `index.html?lang=es` o `?lang=en`.

## Publicar

Este repo (`edelpinovs/Home`) es privado. Dos caminos gratis:

**Vercel (funciona con el repo privado)**
1. En vercel.com: **Add New → Project → Import** `edelpinovs/Home`.
2. Framework Preset: **Other**. Sin comando de build. Output: la raíz.
3. **Deploy**. Queda en una dirección `*.vercel.app` (se puede cambiar el nombre del proyecto o poner un dominio propio).

**GitHub Pages (requiere repo público en el plan gratis)**
1. **Settings → General → Change visibility → Public**.
2. **Settings → Pages → Source: Deploy from a branch → main / (root)**.
3. Queda en `https://edelpinovs.github.io/Home/`. Para tenerla en `https://edelpinovs.github.io`, el repo debe llamarse `edelpinovs.github.io`.

## Pendientes antes de publicar

- Poner la URL de LinkedIn en `CONFIG.linkedin` (`script.js`).
- Decidir si se agrega un CV descargable en PDF (sin teléfono).
