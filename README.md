# EGEL Quest

App de práctica para el EGEL Plus ISOFT (Ceneval): 143 ejercicios tipo examen, tarjetas de repaso, simulacro y panel de progreso. Corre en tu Mac con Docker y la abres también en tu iPhone. **El progreso se comparte solo entre los dos.**

## Instalar en la Mac (una sola vez)

1. Instala [Docker Desktop para Mac](https://www.docker.com/products/docker-desktop/). Elige la versión de tu Mac: *Apple Silicon* (M1, M2, M3, M4) o *Intel* (lo ves en  → Acerca de esta Mac).
2. Abre Docker Desktop y acepta lo que pida. En **Settings → General**, activa **Start Docker Desktop when you sign in to your computer**. Así Docker abre solo cada vez que prendes la Mac, y la app con él.
3. Abre la **Terminal** (Cmd + Espacio, escribe "Terminal"), pega esto completo y presiona Enter:

   ```bash
   git clone https://github.com/Arcangel7651/herramien_egel_sofware.git ~/EGEL-Quest && cd ~/EGEL-Quest && echo "EGEL_HOST=$(scutil --get LocalHostName).local" > .env && docker compose up -d --build && open http://localhost:8080
   ```

   Ese pegado descarga la app, guarda el nombre de tu Mac para el código QR del iPhone, la arranca y la abre en el navegador.

   Si la Mac pide instalar las "herramientas de línea de comandos", acepta y vuelve a pegar la línea cuando termine.

Ya no tienes que volver a usar la Terminal.

## Usarla cada día

Abre **http://localhost:8080** en Safari. Nada más: Docker arranca solo con la Mac y la app con él.

Para tenerla a un clic: en Safari, con la app abierta, **Archivo → Agregar al Dock**. Queda como una app más en el Dock.

## Abrirla en el iPhone

1. El iPhone debe estar en **el mismo Wi-Fi** que la Mac.
2. En la Mac, lo primero que ves al abrir la app es el **código QR**. También está siempre hasta arriba en **Más**. Apunta la cámara del iPhone al código y toca el enlace. Se abre en Safari.
3. Déjala como app: botón **Compartir** (el cuadro con la flecha hacia arriba) → **Agregar a pantalla de inicio** → **Agregar**. Queda un ícono de EGEL Quest y se abre a pantalla completa.

## Tu progreso en los dos

- Cada respuesta se guarda en el dispositivo y, segundos después, en la Mac. El otro dispositivo la recibe al abrir la app o al volver a ella.
- Si practicas en el iPhone sin conexión con la Mac (otro Wi-Fi, Mac apagada), el avance se guarda en el iPhone. Se combina con el de la Mac la próxima vez que estén en el mismo Wi-Fi. No se pierde nada.
- En **Más → Progreso compartido** ves si está al día y puedes forzar una sincronización.
- El progreso compartido vive en Docker, en un volumen llamado `progreso`. Sobrevive a reinicios y actualizaciones.

**Importante:** el iPhone necesita la Mac **prendida, con Docker abierto y en el mismo Wi-Fi** para abrir la app. Fuera de casa (por ejemplo, camino al examen) no carga. Para repasar en el camino, imprime antes la **Hoja de repaso final** (Más → Hoja de repaso final) o toma capturas de pantalla.

## Si algo no funciona

| Pasa esto | Haz esto |
|---|---|
| localhost:8080 no abre | Abre Docker Desktop, espera a que la ballena de la barra de menú se quede quieta y recarga la página. |
| El QR dice "Falta guardar el nombre de esta computadora" | Pega en la Terminal el comando que aparece en la tarjeta y recarga la página. |
| El iPhone no abre la dirección del QR | Revisa que estén en el mismo Wi-Fi (no en datos móviles). Si aun así no abre, en la Mac escribe en la Terminal `ipconfig getifaddr en0` y en Safari del iPhone abre `http://ESE-NÚMERO:8080`. |
| El iPhone dice "Sin conexión con la Mac" | Igual que arriba. Tu avance se guarda en el iPhone y se combina al volver la conexión. |
| Quieres guardar una copia | Más → **Exportar progreso.json**. Para recuperarla: Más → **Importar progreso.json** (se combina con lo que ya tienes). |

## Comandos de Terminal

Solo para revisar algo o actualizar a mano. Abre la **Terminal** y entra primero a la carpeta de la app:

```bash
cd ~/EGEL-Quest
```

Docker Desktop debe estar abierto (la ballena en la barra de menú).

| Para | Comando |
|---|---|
| Arrancar la app | `docker compose up -d --build` |
| Abrirla en el navegador | `open http://localhost:8080` |
| Ver si está corriendo | `docker compose ps` (debe decir `Up`) |
| Actualizar a la versión más nueva | `git pull && docker compose up -d --build` |
| Reiniciarla | `docker compose restart` |
| Detenerla (el progreso no se borra) | `docker compose down` |
| Ver qué está pasando (Ctrl + C para salir) | `docker compose logs -f` |
| Guardar otra vez el nombre de la Mac (si le cambiaste el nombre) | `echo "EGEL_HOST=$(scutil --get LocalHostName).local" > .env && docker compose up -d` |

Copia de seguridad del progreso compartido, en un archivo dentro de la carpeta:

```bash
docker compose cp egel-quest:/var/lib/egel/sync/progreso.json ./respaldo-progreso.json
```

Para recuperarla, abre la app y usa **Más → Importar progreso.json** con ese archivo.

**Cuidado:** `docker compose down -v` borra el progreso compartido. Úsalo solo si quieres empezar de cero. Aun así queda la copia guardada en cada dispositivo, que se vuelve a subir la próxima vez que lo abras.

## Sin Docker

Abre `index.html` con doble clic. Todo funciona, salvo:

- el progreso vive solo en ese navegador (usa Exportar/Importar para moverlo),
- no aparece el mensaje de `MENSAJE.txt` ni el código QR,
- el generador de ejercicios con Claude solo aparece cuando la app se abre como artefacto de claude.ai.

## Para quien mantiene la app

### Probarla en Windows con un teléfono Android

1. Busca la IP de tu computadora: en PowerShell, `ipconfig`, y copia la "Dirección IPv4" del adaptador Wi-Fi (por ejemplo `192.168.1.70`).
2. En la carpeta de la app crea el archivo `.env` con esa IP y arranca:

   ```powershell
   "EGEL_HOST=192.168.1.70" | Out-File -Encoding ascii .env
   docker compose up -d --build
   ```

3. Abre http://localhost:8080. El QR sale primero. Escanéalo con la cámara del Android (mismo Wi-Fi). Si no abre, permite Docker Desktop en el Firewall de Windows para redes privadas.

En Android no sale la tarjeta de "Agregar a pantalla de inicio", que es solo para iPhone. En Chrome se hace desde el menú ⋮ → **Agregar a la pantalla principal**.

### Archivos

- `MENSAJE.txt`: el mensaje de la pantalla de inicio. Edítalo y haz push. Ella lo ve después de actualizar (`git pull`, ver Comandos de Terminal).
- `data/area1.js` a `data/area4.js`, `data/mazos.js` y `data/lenguaje.js`: preguntas y tarjetas.
- `node scripts/validar.js` revisa el banco: 3 opciones con una sola correcta, reparto de la letra correcta, ids únicos y número de ejercicios por subárea.
- La sincronización está en `sync.js`. nginx guarda `sync/progreso.json` con PUT (WebDAV) en el volumen `progreso`. Cada dispositivo descarga la copia, la combina con la suya y sube el resultado:
  - por ejercicio gana la copia con más intentos;
  - los contadores toman el mayor;
  - logros y tarjetas se unen.
- Código QR:
  - Ni el navegador ni Docker pueden saber solos la dirección de la computadora en la red. Por eso el nombre se guarda una vez en `.env` (variable `EGEL_HOST`, fuera de git).
  - `nginx.conf` es una plantilla. Al arrancar, la imagen de nginx pone ese valor y responde `conexion.json` con `{"host": "..."}`.
  - La app arma con eso `http://<host>:8080` y lo muestra como QR en el inicio (en computadoras) y en Más (en todas).
