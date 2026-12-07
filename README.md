# EGEL Quest

App de práctica para el EGEL Plus ISOFT (Ceneval): 143 ejercicios tipo examen, tarjetas de repaso, simulacro y panel de progreso. Corre en tu Mac con Docker y la abres también en tu iPhone. **El progreso se comparte solo entre los dos.**

## Preparar la Mac (una sola vez)

1. Instala [Docker Desktop para Mac](https://www.docker.com/products/docker-desktop/). Elige la versión de tu Mac: *Apple Silicon* (M1, M2, M3, M4) o *Intel* (lo ves en  → Acerca de esta Mac).
2. Abre Docker Desktop y acepta lo que pida. En **Settings → General**, activa **Start Docker Desktop when you sign in to your computer**. Así Docker abre solo cada vez que prendes la Mac.
3. Descarga la app. Abre la **Terminal** (Cmd + Espacio, escribe "Terminal") y pega:

   ```bash
   git clone https://github.com/Arcangel7651/herramien_egel_sofware.git ~/EGEL-Quest
   ```

   Si la Mac pide instalar las "herramientas de línea de comandos", acepta y vuelve a pegar la línea cuando termine.
4. En Finder abre tu carpeta de inicio y luego **EGEL-Quest**. **La primera vez**, haz clic derecho en **Iniciar EGEL Quest.command** → **Abrir** → **Abrir**. macOS lo pide una sola vez porque es un archivo descargado.

Consejo: arrastra **Iniciar EGEL Quest.command** al Dock (del lado derecho, junto a la papelera) para tenerlo a la mano.

## Usarla cada día

En la Mac: **doble clic en "Iniciar EGEL Quest"**. El archivo hace todo solo:

- abre Docker si está cerrado,
- baja la versión más nueva de la app,
- arranca la app y la abre en el navegador (`http://localhost:8080`).

Puedes cerrar la ventana de Terminal que aparece. La app sigue funcionando mientras Docker esté abierto.

Como Docker abre solo al prender la Mac, también puedes entrar directo a **http://localhost:8080** sin dar doble clic. El doble clic sirve para actualizar la app y para que aparezca el código QR del iPhone.

## Abrirla en el iPhone

1. El iPhone debe estar en **el mismo Wi-Fi** que la Mac.
2. En la Mac, abre **Más**: el **código QR** siempre está hasta arriba (también sale en la pantalla de inicio). Apunta la cámara del iPhone y toca el enlace. Se abre en Safari.
3. Déjala como app: botón **Compartir** (el cuadro con la flecha hacia arriba) → **Agregar a pantalla de inicio** → **Agregar**. Queda un ícono de EGEL Quest y se abre a pantalla completa.

Si el QR de la "Opción 1" no abre, usa el segundo. También puedes escribir la dirección a mano en Safari. Aparece en la app y en la ventana de Terminal, y se ve así: `http://Nombre-de-tu-Mac.local:8080`.

## Tu progreso en los dos

- Cada respuesta se guarda en el dispositivo y, segundos después, en la Mac. El otro dispositivo la recibe al abrir la app o al volver a ella.
- Si practicas en el iPhone sin conexión con la Mac (otro Wi-Fi, Mac apagada), el avance se guarda en el iPhone. Se combina con el de la Mac la próxima vez que estén en el mismo Wi-Fi. No se pierde nada.
- En **Más → Progreso compartido** ves si está al día y puedes forzar una sincronización.
- El progreso compartido vive en Docker, en un volumen llamado `progreso`. Sobrevive a reinicios y actualizaciones.

**Importante:** el iPhone necesita la Mac **prendida, con Docker abierto y en el mismo Wi-Fi** para abrir la app. Fuera de casa (por ejemplo, camino al examen) no carga. Para repasar en el camino, imprime antes la **Hoja de repaso final** (Más → Hoja de repaso final) o toma capturas de pantalla.

## Si algo no funciona

| Pasa esto | Haz esto |
|---|---|
| El doble clic dice que no se puede abrir | Clic derecho → Abrir → Abrir (solo la primera vez). |
| "Docker no respondió" | Abre Docker Desktop a mano, espera a que la ballena de la barra de menú se quede quieta y vuelve a dar doble clic. |
| El iPhone no abre la dirección | Revisa que estén en el mismo Wi-Fi (no en datos móviles). Prueba el otro QR. En la Mac, en Ajustes del Sistema → Red → Firewall, permite las conexiones a Docker. |
| El iPhone dice "Sin conexión con la Mac" | Igual que arriba. Tu avance se guarda en el iPhone y se combina al volver la conexión. |
| Quieres guardar una copia | Más → **Exportar progreso.json**. Para recuperarla: Más → **Importar progreso.json** (se combina con lo que ya tienes). |

## Comandos de Terminal

Para hacer a mano lo que hace el doble clic, o para revisar algo. Abre la **Terminal** (Cmd + Espacio, escribe "Terminal") y entra primero a la carpeta de la app:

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
| Hacer todo lo del doble clic desde la Terminal | `./"Iniciar EGEL Quest.command"` |
| Si el doble clic dice "permiso denegado" | `chmod +x "Iniciar EGEL Quest.command"` |

Direcciones para abrirla en el iPhone (el QR de la app muestra las mismas):

```bash
echo "http://$(scutil --get LocalHostName).local:8080"
echo "http://$(ipconfig getifaddr en0):8080"
```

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

- `MENSAJE.txt`: el mensaje de la pantalla de inicio. Edítalo, haz push y ella lo verá en el siguiente doble clic.
- `data/area1.js` a `data/area4.js`, `data/mazos.js` y `data/lenguaje.js`: preguntas y tarjetas.
- `node scripts/validar.js` revisa el banco: 3 opciones con una sola correcta, reparto de la letra correcta, ids únicos y número de ejercicios por subárea.
- La sincronización está en `sync.js`. nginx guarda `sync/progreso.json` con PUT (WebDAV) en el volumen `progreso`. Cada dispositivo descarga la copia, la combina con la suya y sube el resultado:
  - por ejercicio gana la copia con más intentos;
  - los contadores toman el mayor;
  - logros y tarjetas se unen.
- `Iniciar EGEL Quest.command` escribe `conexion.json` (fuera de git) con el nombre `.local` y la IP de la Mac para los QR. Debe conservar finales de línea LF (ver `.gitattributes`) y permiso de ejecución.
