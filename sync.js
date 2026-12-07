// Progreso compartido entre dispositivos (Mac, iPhone…) a través del contenedor Docker.
// El servidor guarda una copia en sync/progreso.json. Cada dispositivo la descarga, la combina
// con la suya (nunca se pierde un avance) y sube el resultado. Con doble clic queda apagado.
// También muestra el código QR para abrir la app en el teléfono.
const Sync = (() => {
  const URL_SYNC = "sync/progreso.json";
  const S = () => Storage.get();
  let estado = "apagado";   // apagado | sincronizando | ok | sinConexion | noDisponible
  let ultima = 0, timer = null, enCurso = null, otraVez = false;
  let conexion = null;      // { host } con el nombre de la computadora en la red (ver cargarConexion)

  const esLocal = () => ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const esIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const instalada = () => window.navigator.standalone === true || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);

  // JSON con llaves ordenadas, para comparar estados sin que importe el orden.
  function canon(x) {
    if (Array.isArray(x)) return "[" + x.map(canon).join(",") + "]";
    if (x && typeof x === "object") return "{" + Object.keys(x).sort().filter(k => x[k] !== undefined).map(k => JSON.stringify(k) + ":" + canon(x[k])).join(",") + "}";
    return JSON.stringify(x === undefined ? null : x);
  }
  const totalIntentos = (st) => Object.values(st.resp || {}).reduce((s, r) => s + (r.n || 0), 0);

  // ---------- Combinar dos progresos ----------
  // Por ejercicio gana la copia con más intentos (es la más reciente de ese ejercicio) y su estado en Mis errores la acompaña.
  // Contadores: el mayor. Logros, tarjetas creadas y ejercicios generados: la unión. Preferencias: las del más reciente.
  function fusionar(L, R) {
    if (!Storage.valido(R)) return L;
    const nuevoL = (L.actualizado || 0) >= (R.actualizado || 0);
    const N = nuevoL ? L : R, V = nuevoL ? R : L;
    const out = Object.assign(Storage.base(), V, N);

    out.resp = {}; out.errores = {};
    const obj = (x) => x && typeof x === "object" && !Array.isArray(x);
    const LR = L.resp || {}, RR = R.resp || {};
    for (const id of new Set([...Object.keys(LR), ...Object.keys(RR)])) {
      const a = obj(LR[id]) ? LR[id] : null, b = obj(RR[id]) ? RR[id] : null;
      if (!a && !b) continue;
      const gana = !b || (a && ((a.n || 0) > (b.n || 0) || ((a.n || 0) === (b.n || 0) && (a.fecha || 0) >= (b.fecha || 0)))) ? L : R;
      out.resp[id] = gana.resp[id];
      if (gana.errores && gana.errores[id]) out.errores[id] = gana.errores[id];
    }
    for (const X of [V, N]) for (const id in (X.errores || {})) if (!out.resp[id]) out.errores[id] = X.errores[id];

    out.statsTipo = {};
    for (const X of [V, N]) for (const [k, v] of Object.entries(X.statsTipo || {}))
      if (!out.statsTipo[k] || (v.n || 0) >= (out.statsTipo[k].n || 0)) out.statsTipo[k] = v;

    for (const k of ["xp", "mejorRacha", "misiones", "simulacros"]) out[k] = Math.max(L[k] || 0, R[k] || 0);
    out.logros = Object.assign({}, N.logros, V.logros);
    for (const k of Object.keys(out.logros)) out.logros[k] = Math.min(...[L, R].map(X => (X.logros || {})[k]).filter(Boolean));

    out.tarjetas = {};
    for (const id of new Set([...Object.keys(L.tarjetas || {}), ...Object.keys(R.tarjetas || {})])) {
      const a = (V.tarjetas || {})[id], b = (N.tarjetas || {})[id];
      if (!a || !b) { out.tarjetas[id] = a || b; continue; }
      out.tarjetas[id] = Object.assign({}, a, b, {
        retirada: (a.retirada || "") > (b.retirada || "") ? a.retirada : b.retirada,
        dificil: !!(a.dificil || b.dificil) });
    }
    out.tarjetasExtra = Object.assign({}, V.tarjetasExtra, N.tarjetasExtra);
    const vistos = new Set();
    out.generados = [].concat(N.generados || [], V.generados || []).filter(e => e && !vistos.has(e.id) && vistos.add(e.id));
    out.reportados = [...new Set([].concat(N.reportados || [], V.reportados || []))];
    const gL = L.generadosHoy || {}, gR = R.generadosHoy || {};
    out.generadosHoy = gL.fecha === gR.fecha ? { fecha: gL.fecha || "", n: Math.max(gL.n || 0, gR.n || 0) } : ((gL.fecha || "") > (gR.fecha || "") ? gL : gR);
    out.ultimaSesion = ((L.ultimaSesion || {}).fin || 0) >= ((R.ultimaSesion || {}).fin || 0) ? L.ultimaSesion : R.ultimaSesion;
    for (const k of ["bienvenidaVista", "iosCerrado"]) out[k] = !!(L[k] || R[k]);

    // Lo que se está haciendo en esta pantalla no se toca: la sesión o el mazo abiertos aquí se quedan.
    if (location.hash.startsWith("#sesion") && L.sesion) out.sesion = L.sesion;
    if (location.hash.startsWith("#tarjetas") && L.mazo) out.mazo = L.mazo;

    // Lo reportado se descarta en todos los dispositivos: sin esto la unión lo regresaría.
    const rep = new Set(out.reportados);
    if (rep.size) {
      out.generados = out.generados.filter(e => !rep.has(e.id));
      for (const id of rep) {
        delete out.resp[id]; delete out.errores[id];
        delete out.tarjetasExtra["e-" + id]; delete out.tarjetas["e-" + id];
      }
    }
    out.actualizado = Math.max(L.actualizado || 0, R.actualizado || 0);
    return out;
  }

  // ---------- Ida y vuelta con el servidor ----------
  const NO_DISPONIBLE = new Error("noDisponible");
  async function bajar() {
    let r;
    try { r = await fetch(URL_SYNC + "?t=" + Date.now(), { cache: "no-store" }); }
    catch (e) { throw new Error("sinConexion"); }
    if (!r.ok) throw NO_DISPONIBLE;
    let d; try { d = JSON.parse(await r.text()); } catch (e) { throw NO_DISPONIBLE; }
    if (!d || typeof d !== "object" || Array.isArray(d)) throw NO_DISPONIBLE;
    return d;
  }
  async function subir(st) {
    let r;
    try { r = await fetch(URL_SYNC, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(st) }); }
    catch (e) { throw new Error("sinConexion"); }
    if (r.status === 405 || r.status === 501 || r.status === 403) throw NO_DISPONIBLE;
    if (!r.ok) throw new Error("sinConexion");
  }

  function sincronizar(manual) {
    if (estado === "apagado" || estado === "noDisponible") return Promise.resolve();
    if (enCurso) { otraVez = true; return enCurso; }
    clearTimeout(timer); timer = null;
    enCurso = (async () => {
      if (manual || estado !== "ok") pintar("sincronizando");
      try {
        const srv = await bajar();
        const antes = canon(S()), nAntes = totalIntentos(S());
        const out = fusionar(S(), srv);
        const despues = canon(out);
        if (despues !== antes) {
          Storage.aplicar(out);
          App.invalidarBanco();
          refrescar(totalIntentos(out) > nAntes);
        }
        if (!Storage.valido(srv) || canon(srv) !== despues) await subir(out);
        ultima = Date.now();
        pintar("ok");
        if (manual) App.toast("Progreso sincronizado.");
      } catch (e) {
        pintar(e === NO_DISPONIBLE ? "noDisponible" : "sinConexion");
        if (manual) App.toast(texto());
      }
    })();
    const p = enCurso.finally(() => { enCurso = null; if (otraVez) { otraVez = false; sincronizar(); } });
    return p;
  }
  function programar() {
    if (estado === "apagado" || estado === "noDisponible") return;
    clearTimeout(timer); timer = setTimeout(sincronizar, 1200);
  }

  // Tras combinar: vuelve a dibujar solo pantallas donde no se pierde nada a medias.
  function refrescar(llegoAvance) {
    const pant = (location.hash.slice(1) || "inicio").split("?")[0];
    const seguras = ["inicio", "errores", "mas", "resultados", "repaso", "lenguaje"];
    if (seguras.includes(pant) || (pant === "tarjetas" && !S().mazo)) App.render();
    else { App.badgeErrores(); if (typeof Game !== "undefined") Game.chip(); }
    if (llegoAvance) App.toast("Se sumó el avance de tu otro dispositivo.");
  }

  // ---------- Estado visible ----------
  const TEXTOS = {
    apagado: "Abriste la app con doble clic: el progreso vive solo en este navegador.",
    sincronizando: "Sincronizando…",
    ok: "Al día: tu progreso se comparte entre los dispositivos que abren esta dirección.",
    sinConexion: "Sin conexión con la Mac. Tu avance se guarda aquí y se combina en cuanto vuelva la conexión.",
    noDisponible: "Este servidor no guarda progreso compartido. Usa Exportar e Importar para moverlo."
  };
  function pintar(nuevo) {
    estado = nuevo;
    const t = texto();
    document.querySelectorAll("[data-sync-estado]").forEach(el => { if (el.textContent !== t) el.textContent = t; });
  }
  function texto() {
    let t = TEXTOS[estado] || "";
    if (estado === "ok" && ultima) t += " Última sincronización: " + new Date(ultima).toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" }).replace(/\.?$/, ".");
    return t;
  }

  // Tarjeta para la pantalla Más.
  function tarjeta(root) {
    const sec = h("section", { class: "card stack" },
      h("h2", { class: "row" }, icon("sync"), "Progreso compartido"),
      h("p", { class: "soft", "data-sync-estado": true }, texto()));
    if (estado !== "apagado" && estado !== "noDisponible")
      sec.appendChild(h("button", { class: "btn block", type: "button", onclick: () => sincronizar(true) }, icon("sync"), "Sincronizar ahora"));
    root.appendChild(sec);
    if (esIOS() && !instalada()) root.appendChild(tarjetaInstalar(false));
  }

  // Tarjeta del QR para la pantalla Más: sale siempre, en cualquier dispositivo.
  function tarjetaQR(root) { root.appendChild(tarjetaTelefono()); }

  const esTelefono = () => esIOS() || /Android/i.test(navigator.userAgent);
  const porHttp = () => location.protocol === "http:" || location.protocol === "https:";

  // Direcciones para el QR: el nombre de la computadora (EGEL_HOST, lo da el servidor en conexion.json)
  // y, si se entró por la red, la dirección actual.
  function direcciones() {
    const lista = [];
    const host = conexion && typeof conexion.host === "string" ? conexion.host.trim() : "";
    const puerto = porHttp() ? (location.port ? ":" + location.port : "") : ":8080";
    if (/^[\w.\-]+(:\d+)?$/.test(host)) lista.push("http://" + host + (/:\d+$/.test(host) ? "" : puerto));
    if (porHttp() && !esLocal()) lista.push(location.origin);
    const vistos = new Set();
    return lista.filter(u => { const k = u.toLowerCase().replace(/\/$/, ""); return !vistos.has(k) && vistos.add(k); });
  }

  // Pantalla de inicio: en la computadora, el QR siempre arriba; en el iPhone, cómo dejarla como app (se puede cerrar).
  function avisoInicio(root) {
    if (!esTelefono()) root.appendChild(tarjetaTelefono());
    else if (esIOS() && !instalada() && !S().iosCerrado) root.appendChild(tarjetaInstalar(true));
  }

  function cerrar(campo) {
    return h("button", { class: "btn ghost block", type: "button", onclick: () => { S()[campo] = true; Storage.save(); App.render(); } }, "Listo, ya no mostrar");
  }

  // Reescribe solo EGEL_HOST: conserva las demás líneas del .env (por ejemplo, ANTHROPIC_API_KEY).
  const COMANDO = '{ grep -v "^EGEL_HOST=" .env 2>/dev/null; echo "EGEL_HOST=$(scutil --get LocalHostName).local"; } > .env.nuevo && mv .env.nuevo .env && docker compose up -d';
  function tarjetaTelefono() {
    if (porHttp() && !conexionLista) cargarConexion();
    const sec = h("section", { class: "card stack" }, h("h2", { class: "row" }, icon("phone"), esTelefono() ? "Código QR de la app" : "Ábrela en tu iPhone"));
    const dirs = direcciones();
    if (!dirs.length) {
      if (!porHttp()) sec.appendChild(h("p", { class: "soft" }, "El código QR aparece cuando la app se abre desde Docker, en http://localhost:8080."));
      else if (!conexionLista) sec.appendChild(h("p", { class: "soft" }, "Buscando la dirección de esta computadora…"));
      else sec.append(h("p", { class: "soft" }, "Falta guardar el nombre de esta computadora (una sola vez). En la Terminal, dentro de la carpeta de la app, pega esto y recarga la página:"),
        h("code", { style: "display:block;padding:10px 12px;border-radius:10px;background:var(--solid);border:1px solid var(--line);overflow-wrap:anywhere;font-size:.85rem" }, COMANDO));
      return sec;
    }
    sec.appendChild(h("p", {}, esTelefono()
      ? "Escanéalo con otro dispositivo en el mismo Wi-Fi para abrir la app. El progreso se comparte."
      : "Con el iPhone en el mismo Wi-Fi que esta computadora, apunta la cámara al código y toca el enlace. Tu progreso se comparte solo entre los dos."));
    const fila = h("div", { class: "qr-row" });
    dirs.forEach((u, i) => fila.appendChild(h("figure", { class: "qr" },
      qr(u),
      h("figcaption", { class: "small" }, h("strong", {}, i === 0 && dirs.length > 1 ? "Opción 1" : dirs.length > 1 ? "Si la opción 1 no abre" : "Dirección"), h("span", { class: "num" }, u)))));
    sec.appendChild(fila);
    if (!esTelefono()) sec.appendChild(h("p", { class: "soft small" }, "Ya en Safari: botón Compartir → \"Agregar a pantalla de inicio\". Queda como una app con el ícono de EGEL Quest."));
    return sec;
  }

  function tarjetaInstalar(cerrable) {
    const sec = h("section", { class: "card stack" },
      h("h2", { class: "row" }, icon("phone"), "Déjala como app en tu iPhone"),
      h("ol", { class: "steps" },
        h("li", {}, "Toca el botón Compartir de Safari (el cuadro con la flecha hacia arriba)."),
        h("li", {}, "Elige \"Agregar a pantalla de inicio\" y luego \"Agregar\"."),
        h("li", {}, "Ábrela desde su ícono. Tu progreso se comparte con la Mac mientras estén en el mismo Wi-Fi.")));
    if (cerrable) sec.appendChild(cerrar("iosCerrado"));
    return sec;
  }

  // Dibuja un QR en un canvas (oscuro sobre blanco, que es lo que leen las cámaras).
  function qr(texto) {
    const cv = h("canvas", { role: "img", "aria-label": "Código QR de " + texto });
    try {
      const q = qrcode(0, "M"); q.addData(texto); q.make();
      const n = q.getModuleCount(), borde = 4, cel = 5, tam = (n + borde * 2) * cel;
      cv.width = tam; cv.height = tam;
      const cx = cv.getContext("2d");
      cx.fillStyle = "#fff"; cx.fillRect(0, 0, tam, tam); cx.fillStyle = "#000";
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) cx.fillRect((c + borde) * cel, (r + borde) * cel, cel, cel);
    } catch (e) { cv.hidden = true; }
    return cv;
  }

  // conexion.json lo arma nginx con la variable EGEL_HOST del archivo .env: { host: "Nombre-de-la-Mac.local" }.
  let buscandoConexion = false, conexionLista = false;
  function cargarConexion() {
    if (buscandoConexion) return;
    buscandoConexion = true;
    fetch("conexion.json?t=" + Date.now(), { cache: "no-store" })
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (d && typeof d === "object") conexion = d; })
      .catch(() => {})
      .finally(() => {
        buscandoConexion = false; conexionLista = true;
        const p = (location.hash.slice(1) || "inicio").split("?")[0];
        if (p === "inicio" || p === "mas") App.render();
      });
  }

  function init() {
    if (location.protocol !== "http:" && location.protocol !== "https:") { estado = "apagado"; return; }
    estado = "sincronizando";
    Storage.onSave(programar);
    sincronizar();
    cargarConexion();
    setInterval(() => { if (!document.hidden) sincronizar(); }, 20000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) sincronizar(); });
    window.addEventListener("focus", () => sincronizar());
    window.addEventListener("online", () => sincronizar());
  }

  return { init, sincronizar, fusionar, tarjeta, tarjetaQR, avisoInicio, estado: () => estado };
})();
