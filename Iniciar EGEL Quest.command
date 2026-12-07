#!/bin/bash
# EGEL Quest: doble clic en este archivo (en la Mac) para arrancar la app.
# 1) Abre Docker Desktop si está cerrado.  2) Baja la versión más nueva (git pull).
# 3) Arranca el contenedor.  4) Guarda las direcciones para el QR del iPhone.  5) Abre el navegador.
# Todo va dentro de main() para que un git pull que cambie este archivo no afecte la ejecución en curso.

main() {
  export PATH="$PATH:/usr/local/bin:/opt/homebrew/bin:$HOME/.docker/bin:/Applications/Docker.app/Contents/Resources/bin"
  cd "$(dirname "$0")" || exit 1
  clear
  echo "EGEL Quest"
  echo "----------"

  if ! docker info >/dev/null 2>&1; then
    echo "Abriendo Docker Desktop (la primera vez tarda hasta un minuto)..."
    open -a Docker 2>/dev/null
    for _ in $(seq 1 90); do
      docker info >/dev/null 2>&1 && break
      sleep 2
    done
  fi
  if ! docker info >/dev/null 2>&1; then
    echo
    echo "Docker no respondió. Abre Docker Desktop a mano, espera a que la ballena"
    echo "de la barra de menú deje de moverse y vuelve a dar doble clic a este archivo."
    cerrar
    return 1
  fi

  if [ -d .git ] && command -v git >/dev/null 2>&1; then
    echo "Buscando actualizaciones..."
    git pull --ff-only --quiet 2>/dev/null || echo "(No se pudo actualizar; sigo con la versión que ya tienes.)"
  fi

  echo "Arrancando la app..."
  if ! docker compose up -d --build >/dev/null 2>&1; then
    echo
    echo "No se pudo arrancar el contenedor. Este es el detalle:"
    docker compose up -d --build
    cerrar
    return 1
  fi

  NOMBRE="$(scutil --get LocalHostName 2>/dev/null)"
  IP="$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null)"
  DIR_NOMBRE=""; DIR_IP=""
  [ -n "$NOMBRE" ] && DIR_NOMBRE="http://$NOMBRE.local:8080"
  [ -n "$IP" ] && DIR_IP="http://$IP:8080"
  printf '{"nombre":"%s","ip":"%s"}\n' "$DIR_NOMBRE" "$DIR_IP" > conexion.json

  sleep 1
  open "http://localhost:8080"

  echo
  echo "Listo. EGEL Quest está abierta en el navegador: http://localhost:8080"
  echo
  echo "En el iPhone (mismo Wi-Fi): escanea el código QR que aparece en la app,"
  echo "o escribe en Safari una de estas direcciones:"
  [ -n "$DIR_NOMBRE" ] && echo "   $DIR_NOMBRE"
  [ -n "$DIR_IP" ] && echo "   $DIR_IP"
  echo
  echo "El progreso se comparte solo entre la Mac y el iPhone."
  echo "Puedes cerrar esta ventana: la app sigue funcionando mientras Docker esté abierto."
}

cerrar() {
  echo
  read -r -p "Presiona Enter para cerrar esta ventana. " _
}

main "$@"; exit $?
