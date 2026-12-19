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

## Publicar en GitHub Pages (gratis)

1. En GitHub crea un repositorio **público** llamado exactamente `edelpinovs.github.io`, sin README.
2. Sube estos archivos a la rama `main` (o pide que se prepare el PR).
3. En el repo: **Settings → Pages → Source: Deploy from a branch → main / (root)**.
4. En uno o dos minutos queda en `https://edelpinovs.github.io`.

Alternativa: importar el repo en Vercel como sitio estático (sin framework).

## Pendientes antes de publicar

- Poner la URL de LinkedIn en `CONFIG.linkedin` (`script.js`).
- Decidir si se agrega un CV descargable en PDF (sin teléfono).
