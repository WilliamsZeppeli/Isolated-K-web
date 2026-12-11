# Isolated K — web

Sitio estático del equipo competitivo Isolated K (Marvel Rivals / Overwatch). HTML, CSS y JS planos, sin build ni Node/Python. Se sirve con Caddy dentro de Docker. Idioma del sitio y de la documentación: español.

## Estructura

- `dist/` — **todo el sitio**. Es lo único que se copia a la imagen (`/srv`). Se edita directamente.
  - `index.html` (inicio y plantilla de jugadores), `equipos.html`, `unete.html` (formulario), `solicitud-enviada.html`.
  - `styles.css`, `refinement.css`, `teams.css`, `recruitment.css`, `fonts.css`.
  - `app.js` (menú), `recruitment.js` (formulario), `portraits.js` + `animation-profiles.js` (animaciones de retratos).
  - `portrait-textures.js` — ~3 MB generados; **no editar a mano**.
  - `assets/` — imágenes de personajes (`.png`), `motion/` (video/animaciones), `fonts/`.
- `Dockerfile`, `compose.yaml`, `Caddyfile` — despliegue (Caddy 2 alpine). `DOCKER-LEEME.md` — guía de publicación.
- `.env` (no versionado) — `SITE_ADDRESS`, `HTTP_PORT`, `HTTPS_PORT`. Plantilla en `.env.example`.

## Cómo trabajar

1. Edita archivos en `dist/`.
2. Prueba en local:
   ```sh
   cp .env.example .env        # solo la primera vez
   docker compose up -d --build
   ```
   Abre `http://localhost:8080` (o el `HTTP_PORT` de tu `.env`). Para detener: `docker compose down`.
   Alternativa rápida sin Docker: `python3 -m http.server -d dist 8080`. Ojo: las rutas sin extensión (`/unete`) solo funcionan con Caddy.
3. Revisa en escritorio y en móvil antes de hacer commit.

## Convenciones y cuidados

- **Cache-busting**: los `<link>`/`<script>` usan `?v=f45cb6532724`. Si cambias un CSS/JS, actualiza ese valor en todos los HTML que lo referencian (`grep -rn "v=f45cb6532724" dist`), o los navegadores seguirán mostrando la versión vieja.
- Varios CSS/JS están minificados o en pocas líneas (`styles.css`, `animation-profiles.js`, `recruitment.css`). Haz cambios pequeños y localizados; no reformatees archivos enteros (diffs ilegibles).
- Las animaciones de retratos siempre se reproducen; se ignora cualquier preferencia guardada de pausa. No añadas botón de pausa.
- Jugadores: cada tarjeta en `index.html` usa `data-animation`; los alias de apodos están en `portraits.js`. Al añadir un jugador, agrega su imagen en `dist/assets/` y, si tiene animación, su perfil en `animation-profiles.js`.
- Orden de la plantilla (importante para el equipo): Erick primero en Sons Of Midnight, Radiø en el 07, Sidmi último. No lo alteres sin confirmarlo.
- El formulario envía a FormSubmit (servicio externo) con el correo del equipo configurado en `unete.html` / `recruitment.js`. No cambies el destinatario ni el `action` sin avisar.
- Mantén `.dockerignore`: solo entran `Dockerfile`, `Caddyfile` y `dist/` a la imagen.
- No subas `.env` ni archivos `.tar` (la imagen se reconstruye con el Dockerfile). Evita imágenes pesadas: optimiza antes de añadirlas a `dist/assets/`.
- Si cambias `Caddyfile`, el build lo valida (`caddy validate`); un error rompe el build.

## Git

- Rama principal: `main`. Trabaja en una rama (`git switch -c cambio-descripcion`) y abre un Pull Request; no hagas push directo a `main` salvo acuerdo.
- Commits cortos y en español o inglés, describiendo el cambio visible.

## Despliegue (lo hace el dueño del servidor)

En el servidor: `git pull` y `docker compose -p isolatedk-web up -d --build`. **Nunca** `docker compose down -v`: borra los certificados HTTPS. El servidor es ARM64, por eso se construye allí en lugar de importar un `.tar`.
