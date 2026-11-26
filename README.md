# SecuNet Lanzarote — web

Web estática (HTML + CSS + un poco de JavaScript). No necesita compilación.

## Estructura

```
index.html          Página principal
aviso-legal.html    Textos legales (rellenar los datos entre [CORCHETES])
privacidad.html
cookies.html
404.html            Página de error
css/estilos.css     Estilos
js/packs.js         Selector de packs (Pack 1 / 2 / 3)
img/                Fotos
fonts/              Tipografía Barlow (alojada en la propia web, sin Google Fonts)
netlify.toml        Configuración de Netlify
robots.txt, sitemap.xml
```

## Subir a GitHub

```bash
cd secunet-lanzarote-web
git init
git add .
git commit -m "Primera versión de la web de SecuNet Lanzarote"
git branch -M main
git remote add origin https://github.com/dethyanais-debug/secunet-lanzarote-web.git
git push -u origin main
```

(Antes, crea el repositorio vacío `secunet-lanzarote-web` en https://github.com/new, sin README.)

## Publicar en Netlify

1. Netlify → **Add new site** → **Import an existing project** → **GitHub**.
2. Elige el repositorio `secunet-lanzarote-web`.
3. Build command: vacío. Publish directory: `.`
4. **Deploy**.
5. **Site configuration → Change site name** → `secunet-lanzarote`
   (la web queda en https://secunet-lanzarote.netlify.app).

Cada `git push` a `main` vuelve a publicar la web automáticamente.

## Si cambia la dirección de la web

Si el nombre `secunet-lanzarote` no está libre, o cuando haya dominio propio,
sustituye `https://secunet-lanzarote.netlify.app` por la dirección nueva en:
`index.html` (canonical, og:image, datos de empresa), `robots.txt` y `sitemap.xml`.

## Pendiente

- Rellenar titular, NIF/NIE y dirección en `aviso-legal.html` y `privacidad.html`.
- Sustituir las imágenes por fotos reales de trabajos (y quitar el texto «Imágenes ilustrativas»).
