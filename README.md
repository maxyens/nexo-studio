# Nexo Studio — Portafolio de desarrollo web

Plantilla profesional construida con **Astro**, HTML, CSS y JavaScript. Está preparada para generar un sitio estático y publicarlo en **GitHub Pages**.

## Requisitos

- Node.js 20.3.0 o superior
- npm
- Git y una cuenta de GitHub

## 1. Personaliza el proyecto

Antes de publicar, edita estos valores:

1. `astro.config.mjs`: reemplaza `TU-USUARIO` por tu usuario de GitHub.
2. `src/pages/index.astro`: actualiza nombre comercial, correo, WhatsApp, enlaces y textos.
3. `public/favicon.svg`: cambia el favicon si deseas.
4. `public/images/`: reemplaza las ilustraciones SVG por imágenes propias si lo prefieres.

El nombre del repositorio se detecta automáticamente durante GitHub Actions. Para un repositorio de proyecto, Astro publica bajo `/<nombre-del-repositorio>/`. Para un repositorio `usuario.github.io`, utiliza `/`.

## 2. Ejecutar localmente

```bash
npm install
npm run dev
```

Abre la dirección local que muestra Astro, normalmente `http://localhost:4321`.

## 3. Compilar y revisar

```bash
npm run build
npm run preview
```

Los archivos listos para publicar se generan en `dist/`.

## 4. Publicar en GitHub Pages

1. Crea un repositorio en GitHub.
2. Sube **el contenido** de esta carpeta al repositorio (no es necesario subir el ZIP).
3. En GitHub abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **GitHub Actions**.
5. Realiza un `push` a la rama `main`. El workflow `.github/workflows/deploy.yml` compilará y publicará el sitio.
6. Consulta **Actions** para comprobar que el despliegue terminó correctamente.

## SEO y rendimiento incluidos

- HTML semántico y estructura accesible.
- Título, descripción, canonical y Open Graph.
- Datos estructurados JSON-LD de tipo `ProfessionalService`.
- Diseño responsive y menú móvil accesible.
- CSS propio, sin frameworks de interfaz ni dependencias de runtime.
- Ilustraciones SVG locales, ligeras y escalables.
- Generación estática con Astro.

## Antes de lanzar

- Configura un dominio propio si lo tienes y actualiza `site` en `astro.config.mjs`.
- Cambia los datos de contacto de ejemplo.
- Añade una política de privacidad si incorporas formularios o analítica.
- No publiques testimonios, cifras ni proyectos ficticios como si fueran reales.
