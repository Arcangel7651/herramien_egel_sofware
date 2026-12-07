# EGEL Quest

App de práctica para el EGEL Plus ISOFT (Ceneval): 143 ejercicios tipo examen, tarjetas de repaso, simulacro y panel de progreso.

Corre en tu Mac y la abres también en tu iPhone. **Tu progreso se comparte solo entre los dos.**

La instalación se hace una sola vez y toma unos 15 minutos. Después, para usarla, solo abres una página en Safari.

## Qué necesitas

- Tu Mac con macOS actualizado y conexión a internet (solo para instalar).
- Tu iPhone, conectado al **mismo Wi-Fi** que la Mac.

## Paso 1. Instalar Docker Desktop

Docker es el programa que mantiene la app funcionando en tu Mac.

1. Revisa qué tipo de Mac tienes: menú  → **Acerca de esta Mac**.
   - Si dice **Chip Apple M1, M2, M3 o M4**, tu Mac es *Apple Silicon*.
   - Si dice **Procesador Intel**, tu Mac es *Intel*.
2. Entra a [docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop/) y toca **Download for Mac**. Elige la versión de tu Mac (*Apple Silicon* o *Intel*).
3. Abre el archivo descargado (**Docker.dmg**) y arrastra la ballena de Docker a la carpeta **Aplicaciones**.
4. Abre **Docker** desde Aplicaciones (o con Cmd + Espacio, escribe "Docker").
   - Acepta los términos.
   - Si pregunta por la configuración, elige **Use recommended settings** y escribe la contraseña de tu Mac.
   - No necesitas cuenta: si te pide iniciar sesión o contestar una encuesta, toca **Skip** u omitir.
5. Espera a que la **ballena** de la barra de menú (arriba a la derecha) se quede quieta. Docker ya está listo.
6. Haz que Docker abra solo al prender la Mac:
   1. Toca la ballena → **Settings** (el engrane).
   2. En **General**, activa **Start Docker Desktop when you sign in to your computer**.
   3. Toca **Apply** (o **Apply & restart**).

## Paso 2. Instalar EGEL Quest

Antes de empezar, revisa que Docker esté abierto (la ballena quieta en la barra de menú).

Abre la **Terminal**: Cmd + Espacio, escribe "Terminal" y presiona Enter. Luego copia cada comando, pégalo en la Terminal (Cmd + V) y presiona Enter. Espera a que termine uno antes de pegar el siguiente.

1. **Descarga la app** (clona el repositorio en la carpeta EGEL-Quest):

   ```bash
   git clone https://github.com/Arcangel7651/herramien_egel_sofware.git ~/EGEL-Quest
   ```

   Si aparece una ventana que pide instalar las **herramientas de línea de comandos**, toca **Instalar** y espera a que termine. Después vuelve a pegar este mismo comando.

2. **Entra a la carpeta de la app:**

   ```bash
   cd ~/EGEL-Quest
   ```

3. **Guarda el nombre de tu Mac.** Con él la app arma el código QR para el iPhone. Este comando no muestra nada; es normal.

   ```bash
   echo "EGEL_HOST=$(scutil --get LocalHostName).local" > .env
   ```

4. **Arranca la app con Docker.** La primera vez tarda uno o dos minutos. Termina cuando la Terminal dice `Started`.

   ```bash
   docker compose up -d --build
   ```

5. **Ábrela en Safari:**

   ```bash
   open http://localhost:8080
   ```

Listo: si ves EGEL Quest con un **código QR** hasta arriba, quedó instalada. Puedes cerrar la Terminal; ya no la necesitas. Docker vuelve a arrancar la app solo cada vez que prendes la Mac.

## Paso 3. Tenerla a un clic en la Mac

Con la app abierta en Safari, ve al menú **Archivo → Agregar al Dock**. Queda en el Dock como una app más.

Si tu Safari no tiene esa opción, guárdala en Favoritos con **Cmd + D**. La dirección es **http://localhost:8080**.

## Paso 4. Abrirla en el iPhone

1. Conecta el iPhone al **mismo Wi-Fi** que la Mac.
2. Abre la app en la Mac. Lo primero que ves es el **código QR** (también está siempre hasta arriba en **Más**).
3. Abre la **Cámara** del iPhone, apunta al código y toca el enlace que aparece. La app se abre en Safari.
4. Déjala como app en tu iPhone:
   1. Toca el botón **Compartir** (el cuadro con la flecha hacia arriba).
   2. Elige **Agregar a pantalla de inicio**.
   3. Toca **Agregar**.

Queda un ícono de EGEL Quest en tu pantalla de inicio y se abre a pantalla completa.

## Usarla cada día

- **En la Mac:** abre EGEL Quest desde el Dock (o http://localhost:8080 en Safari). Docker arranca solo con la Mac y la app con él.
- **En el iPhone:** ábrela desde su ícono, con la Mac prendida y en el mismo Wi-Fi.

## Tu progreso en los dos

- Cada respuesta se guarda en el dispositivo donde contestas y, segundos después, en la Mac. El otro dispositivo la recibe al abrir la app o al volver a ella.
- Si practicas en el iPhone sin conexión con la Mac (otro Wi-Fi, Mac apagada), el avance se guarda en el iPhone. Se combina con el de la Mac la próxima vez que estén en el mismo Wi-Fi. No se pierde nada.
- En **Más → Progreso compartido** ves si está al día. Ahí también puedes tocar **Sincronizar ahora**.
- El progreso compartido sobrevive a reinicios de la Mac y a actualizaciones de la app.

**Importante:** el iPhone necesita la Mac **prendida, con Docker abierto y en el mismo Wi-Fi** para abrir la app. Fuera de casa (por ejemplo, camino al examen) no carga. Para repasar en el camino, imprime antes la **Hoja de repaso final** (Más → Hoja de repaso final) o toma capturas de pantalla.

## Generador con Claude (opcional)

La pestaña **✨ Generador** crea ejercicios nuevos con Claude. Todo lo demás de la app funciona sin esto. Hay dos formas de activarlo; la pestaña muestra estos mismos pasos.

### Forma 1. En claude.ai (sin costo extra)

Usa tu suscripción de claude.ai y no instalas nada.

1. En el navegador abre https://claude.ai/artifact/CGURfBGRLjZZsFwwUyUEy8
2. Si te lo pide, entra con la cuenta de claude.ai con la que se creó esa página. Si es de otra persona, pídele que te la comparta.
3. Ahí se abre esta misma app. Toca la pestaña **✨ Generador**.
4. Elige tipo, área, subárea y cantidad, y toca **Generar y practicar**.
5. La primera vez Claude te pide permiso para usar tu cuenta: acéptalo.

Lo que generes y contestes ahí se queda en claude.ai. No se comparte con la app de la Mac ni con el iPhone.

### Forma 2. Con tu clave en Docker

El generador aparece en la app de la Mac y del iPhone, y lo generado se comparte entre los dos. La API de Anthropic se paga aparte de claude.ai. Con el modelo rápido que usa la app, 5 dólares alcanzan para miles de ejercicios.

1. Entra a https://console.anthropic.com y crea una cuenta. Es distinta de claude.ai.
2. En **Billing** agrega saldo (el mínimo que te pida).
3. En **API Keys** toca **Create Key**, ponle de nombre EGEL Quest y copia la clave. Empieza con `sk-ant-` y solo se muestra una vez.
4. En la Mac abre la Terminal y entra a la carpeta de la app:

   ```bash
   cd ~/EGEL-Quest
   ```

5. Pega esto cambiando `TU-CLAVE` por la clave que copiaste. Lleva **dos** signos `>>`; con uno solo se borra el nombre de la Mac que usa el código QR.

   ```bash
   echo "ANTHROPIC_API_KEY=TU-CLAVE" >> .env
   ```

6. Reinicia la app para que lea la clave:

   ```bash
   docker compose up -d
   ```

7. Recarga la página y abre la pestaña **✨ Generador**: ya aparecen los botones para generar.

La clave se queda en el archivo `.env` de la Mac. No se sube a git, nginx no lo sirve y nunca llega al navegador ni al iPhone: la Mac hace la llamada a Anthropic. Con doble clic en `index.html` esta forma no funciona. El archivo `.env.example` muestra qué lleva el `.env`.

| Pasa esto | Haz esto |
|---|---|
| El Generador sigue mostrando los pasos | Revisa que el `.env` tenga la línea `ANTHROPIC_API_KEY=sk-ant-…` (`cat .env`), corre `docker compose up -d` y recarga. |
| Dice que la clave no es válida | Crea otra en console.anthropic.com → API Keys. Abre el `.env` con `open -e .env`, cambia la clave, guarda y corre `docker compose up -d`. |
| Dice que no hay saldo | Agrégalo en console.anthropic.com → Billing. |
| Quieres quitar la clave | Bórrala en console.anthropic.com → API Keys. Luego quita su línea del `.env` (`open -e .env`) y corre `docker compose up -d`. |

## Si algo no funciona

| Pasa esto | Haz esto |
|---|---|
| La Terminal dice `docker: command not found` o `Cannot connect to the Docker daemon` | Docker no está abierto. Ábrelo, espera a que la ballena se quede quieta y vuelve a pegar el comando que falló. |
| La Terminal dice `already exists and is not an empty directory` | La app ya estaba descargada. Sigue desde el paso 2 (`cd ~/EGEL-Quest`). |
| http://localhost:8080 no abre | Abre Docker, espera a que la ballena se quede quieta y recarga la página. |
| La tarjeta del QR dice "Falta guardar el nombre de esta computadora" | Pega en la Terminal el comando que aparece en la tarjeta y recarga la página. |
| El iPhone no abre la dirección del QR | Revisa que los dos estén en el mismo Wi-Fi y que el iPhone no esté usando datos móviles. Si aun así no abre, escribe `ipconfig getifaddr en0` en la Terminal de la Mac. En Safari del iPhone abre `http://ESE-NÚMERO:8080`, por ejemplo `http://192.168.1.70:8080`. |
| El iPhone dice "Sin conexión con la Mac" | Igual que arriba. Tu avance se guarda en el iPhone y se combina al volver la conexión. |
| Quieres guardar una copia de tu progreso | En la app: Más → **Exportar progreso.json**. Para recuperarla: Más → **Importar progreso.json**. Se combina con lo que ya tienes. |

## Actualizar la app

Cuando te avisen que hay una versión nueva, pega esto en la Terminal y recarga la página:

```bash
cd ~/EGEL-Quest && git pull && docker compose up -d --build
```

## Comandos de Terminal

Solo si necesitas revisar algo. Abre la **Terminal** y entra primero a la carpeta de la app:

```bash
cd ~/EGEL-Quest
```

Docker debe estar abierto (la ballena en la barra de menú).

| Para | Comando |
|---|---|
| Arrancar la app | `docker compose up -d --build` |
| Abrirla en el navegador | `open http://localhost:8080` |
| Ver si está corriendo | `docker compose ps` (debe decir `Up`) |
| Actualizar a la versión más nueva | `git pull && docker compose up -d --build` |
| Reiniciarla | `docker compose restart` |
| Detenerla (el progreso no se borra) | `docker compose down` |
| Ver qué está pasando (Ctrl + C para salir) | `docker compose logs -f` |
| Guardar otra vez el nombre de la Mac (si le cambiaste el nombre; conserva tu clave) | `{ grep -v "^EGEL_HOST=" .env; echo "EGEL_HOST=$(scutil --get LocalHostName).local"; } > .env.nuevo && mv .env.nuevo .env && docker compose up -d` |
| Ver la dirección para el iPhone | `echo "http://$(scutil --get LocalHostName).local:8080"` |

Copia de seguridad del progreso compartido, en un archivo dentro de la carpeta:

```bash
docker compose cp egel-quest:/var/lib/egel/sync/progreso.json ./respaldo-progreso.json
```

Para recuperarla, abre la app y usa **Más → Importar progreso.json** con ese archivo.

**Cuidado:** `docker compose down -v` borra el progreso compartido. Úsalo solo si quieres empezar de cero. Aun así queda la copia guardada en cada dispositivo, que se vuelve a subir la próxima vez que lo abras.

## Desinstalar

Cuando ya no la necesites, guarda antes una copia de tu progreso si la quieres (Más → Exportar progreso.json). Luego pega esto en la Terminal; borra la app y su progreso compartido:

```bash
cd ~/EGEL-Quest && docker compose down -v --rmi all && cd ~ && rm -rf ~/EGEL-Quest
```

Después puedes borrar Docker de Aplicaciones si ya no lo usas.

## Sin Docker

Si no tienes Docker a la mano, abre el archivo `index.html` de la carpeta `EGEL-Quest` con doble clic. La app funciona igual, salvo tres cosas:

- el progreso se queda solo en ese navegador (usa Exportar/Importar para moverlo);
- no se comparte con el iPhone;
- no aparece el código QR.
