# Isolated K — paquete Docker

Incluye el sitio completo, imágenes, animaciones, formulario, Dockerfile,
Docker Compose y Caddy. Actualización del 7 de octubre: Godninja (Emma Frost, Celestial), Sidmi como
último integrante (Dr. Strange, Celestial), Radiø permanece en el 07, Erick
primero en Sons Of Midnight, campo de Discord y animaciones sin botón de pausa.

## Publicar en tu dominio

Necesitas un servidor o hosting compatible con contenedores Linux, Docker y
Docker Compose v2. Un dominio por sí solo no ejecuta Docker. Si tu hosting sólo
permite subir archivos, puedes subir el contenido de `dist/` como web estática.

1. Extrae el ZIP y sube la carpeta completa al servidor.
2. Apunta el registro DNS A de tu dominio a la IP pública del servidor. Si tienes
   un registro AAAA, también debe apuntar al mismo servidor mediante IPv6.
3. Crea un archivo `.env` junto a `compose.yaml` con estos valores, sustituyendo
   `tudominio.com` por tu dominio real:

```dotenv
SITE_ADDRESS=tudominio.com
HTTP_PORT=80
HTTPS_PORT=443
```

4. Deja disponibles los puertos 80 y 443 TCP en el servidor y su firewall.
   El puerto 443 UDP es opcional para HTTP/3. Ningún otro servidor debe ocuparlos.
5. Desde la carpeta del proyecto, ejecuta:

```sh
docker load -i isolated-k-image.tar
docker compose up -d --no-build
docker compose ps
docker compose logs --tail=100 web
```

Abre `https://tudominio.com`. Caddy solicita y renueva el certificado HTTPS
automáticamente cuando el dominio resuelve al servidor y los puertos son accesibles.
No hace falta modificar los archivos de la página para cambiar de dominio.
Las rutas `/unete` y `/unete.html` funcionan.

Si quieres servir también `www`, configura su DNS y usa:
`SITE_ADDRESS=tudominio.com, www.tudominio.com`.

Los certificados se conservan en los volúmenes de Compose. No uses
`docker compose down -v` durante las actualizaciones, porque borraría esos volúmenes.

## Probar en tu computadora

Copia `.env.example` a `.env`, ejecuta `docker load -i isolated-k-image.tar` y
después `docker compose up -d --no-build`.
Abre `http://localhost:8080`. Este modo usa HTTP, sin solicitar certificados.
Para detenerlo: `docker compose down`.

## Si tu plataforma ya administra HTTPS

En plataformas con proxy inverso (por ejemplo, un panel de contenedores), usa
el Dockerfile, configura `SITE_ADDRESS=:80`, dirige el dominio al puerto interno
80 y deja que el panel gestione HTTPS. No publiques también los puertos 80/443
de este Compose si el proxy del panel ya los utiliza.

## Formulario de ingreso

Las solicitudes se envían mediante FormSubmit a `radioez2110@gmail.com`, con
el asunto `nombre, rango peak, rol principal` y todos los campos del formulario.
La verificación antispam se completa en FormSubmit y después regresa a tu dominio.
El servicio es externo al contenedor y requiere conexión a internet.

Se solicitó la activación de ese correo. Si todavía no lo hiciste, abre el mensaje
de FormSubmit y pulsa **Activate Form**; revisa también spam. La entrega final
de correos debe comprobarse después de la activación con una solicitud real.

## Actualizar la web

Sustituye `dist/` por la versión nueva y ejecuta `docker compose up -d --build`.
Este paquete contiene archivos listos para servir: el servidor no necesita Python
ni Node.js para construir la web.

## Comprobaciones

Este ZIP incluye la imagen Docker actualizada `isolated-k-image.tar`, además del
Dockerfile, Compose, Caddy y el sitio completo. La imagen es Linux AMD64
(servidores Intel/AMD). En un servidor ARM64, omite la importación y usa
`docker compose up -d --build` para construirla en ese equipo.

La actualización se construyó y ejecutó correctamente en Docker Desktop el
7 de octubre de 2026. Se validó la configuración de Caddy y el estado saludable
del contenedor, y se comprobó la importación de la imagen exportada.

Verificado dentro del contenedor: 39 jugadores, Radiø 07, Godninja 11,
Sidmi último (12), Erick primero, 14 campos, Discord en los datos enviados,
animaciones visibles incluso con una preferencia antigua de pausa,
y diseño en celular y escritorio. El formulario se probó sin enviar correos
reales de prueba. El problema anterior de arranque de Docker quedó resuelto.

El certificado del dominio se obtiene al publicar en tu servidor.

Referencias: [imagen oficial de Caddy](https://hub.docker.com/_/caddy),
[HTTPS automático](https://caddyserver.com/docs/automatic-https).
