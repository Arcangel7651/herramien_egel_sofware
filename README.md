# EGEL Quest

App de práctica para el EGEL Plus ISOFT (Ceneval): 143 ejercicios tipo examen, tarjetas de repaso, simulacro y panel de progreso. Funciona en el navegador, sin cuentas ni internet una vez cargada.

## Requisitos

- [Git](https://git-scm.com/downloads)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) abierto (la ballena debe verse en la barra de tareas)

## Instalar

```bash
git clone https://github.com/Arcangel7651/herramien_egel_sofware.git egel-quest
cd egel-quest
docker compose up -d
```

Abre **http://localhost:8080** en el navegador.

Para detenerla: `docker compose down`. Si reinicias la computadora, vuelve a arrancar sola mientras Docker Desktop esté abierto.

## Actualizar

Dentro de la carpeta:

```bash
git pull
```

Luego recarga la página. No hace falta reconstruir nada.

## Abrirla desde el celular

La computadora con Docker y el celular deben estar en la misma red Wi-Fi.

1. Busca la IP de la computadora:
   - **Windows:** abre PowerShell, escribe `ipconfig` y copia la "Dirección IPv4" del adaptador Wi-Fi (por ejemplo `192.168.1.70`).
   - **Mac:** en la Terminal escribe `ipconfig getifaddr en0`.
2. En el celular abre `http://<esa-IP>:8080`, por ejemplo `http://192.168.1.70:8080`.

Si no abre en Windows, permite Docker Desktop en el firewall para redes privadas.

## Pasar tu progreso a otro dispositivo

El progreso se guarda en cada navegador. Para moverlo:

1. En el dispositivo de origen: **Más → Exportar progreso.json**.
2. Manda el archivo al otro dispositivo (correo, WhatsApp, USB).
3. En el otro dispositivo: **Más → Importar progreso.json** y elige el archivo.

## Sin Docker

Abre `index.html` con doble clic. Todo funciona igual, salvo dos cosas:

- El mensaje de bienvenida de `MENSAJE.txt` solo se muestra cuando la app se sirve con Docker. Con doble clic aparece un texto de bienvenida genérico.
- El generador de ejercicios con Claude solo aparece cuando la app se abre como artefacto de claude.ai.

## Para quien mantiene la app

- `MENSAJE.txt`: el mensaje de la pantalla de inicio. Edítalo y haz `git pull` en la otra computadora.
- `data/area1.js` a `data/area4.js`, `data/mazos.js` y `data/lenguaje.js`: preguntas y tarjetas.
- `node scripts/validar.js` revisa el formato del banco: 3 opciones con una sola correcta, reparto de la letra correcta, ids únicos y número de ejercicios por subárea.
