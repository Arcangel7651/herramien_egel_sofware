// XP, niveles, logros, confeti, termómetro y simulacro relámpago. Nada resta puntos.
const Game = (() => {
  const S = () => Storage.get();
  const NIVELES = [[0, "Becaria"], [150, "Junior"], [400, "Semi-senior"], [800, "Senior"], [1300, "Arquitecta"], [2000, "Tech Lead"]];
  const LOGROS = [
    { id: "hola", nombre: "Hola mundo", desc: "Terminaste tu primera misión" },
    { id: "racha", nombre: "En racha", desc: "10 aciertos seguidos" },
    { id: "bugs", nombre: "Cazadora de bugs", desc: "Dejaste vacía la bandeja de errores" },
    { id: "arquitecta", nombre: "Arquitecta", desc: "Dominaste 2.2 Diseño de módulos, componentes y datos" },
    { id: "ensayo", nombre: "Ensayo general", desc: "Terminaste un simulacro" }
  ];

  function nivel(xp) {
    let i = 0; while (i + 1 < NIVELES.length && xp >= NIVELES[i + 1][0]) i++;
    const sig = NIVELES[i + 1];
    return { i, nombre: NIVELES[i][1], desde: NIVELES[i][0], sig: sig ? sig[0] : null, sigNombre: sig ? sig[1] : null };
  }
  function sumarXP(n) {
    const antes = nivel(S().xp || 0).i;
    S().xp = (S().xp || 0) + n;
    const ahora = nivel(S().xp);
    if (ahora.i > antes) { confeti(); App.toast("¡Subiste de nivel! Ahora eres " + ahora.nombre + ".", 3500); }
    chip();
  }
  function logro(id) {
    if (S().logros[id]) return;
    S().logros[id] = Date.now();
    const l = LOGROS.find(x => x.id === id);
    if (l) setTimeout(() => App.toast("Logro desbloqueado: " + l.nombre, 3200), 400);
  }

  function onAnswer({ ok, eraError, salioDeErrores, ej }) {
    if (ok) {
      S().racha = (S().racha || 0) + 1;
      S().mejorRacha = Math.max(S().mejorRacha || 0, S().racha);
      let xp = 10;
      if (S().racha >= 3) xp += 5;   // bono de racha desde 3 seguidos
      if (eraError) xp += 10;        // corregir un error se siente como avance
      sumarXP(xp);
      if (S().racha >= 10) logro("racha");
      if (salioDeErrores && !Object.keys(S().errores).length) logro("bugs");
      // Dominar una subárea: confeti una vez
      const st = App.statsSub(ej.subarea);
      S().dominadas = S().dominadas || {};
      if (st.dominio >= 0.8 && !S().dominadas[ej.subarea]) {
        S().dominadas[ej.subarea] = Date.now();
        confeti(); setTimeout(() => App.toast("¡Dominaste la subárea " + ej.subarea + "!", 3200), 200);
        if (ej.subarea === "2.2") logro("arquitecta");
      }
    } else {
      S().racha = 0; // un error reinicia la racha, pero no quita puntos
    }
    Storage.save();
  }
  function onSessionEnd(ses) {
    if (ses.tipo !== "simulacro") logro("hola");
    if (ses.tipo === "simulacro") logro("ensayo");
    Storage.save();
  }
  function onTarjeta() { sumarXP(2); }
  function onMazo() { sumarXP(10); Storage.save(); }

  // Chip del encabezado: nivel y XP
  function chip() {
    const el = document.getElementById("chip"); if (!el) return;
    const n = nivel(S().xp || 0);
    el.textContent = "";
    el.appendChild(h("span", { class: "level-chip num", title: "Nivel y puntos de experiencia" }, n.nombre + " · " + (S().xp || 0) + " XP"));
  }

  // Termómetro EGEL: dominio ponderado por reactivos. Incluye nivel y logros.
  function termometro(root) {
    const d = App.dominioGlobal();
    const n = nivel(S().xp || 0);
    const prog = n.sig ? ((S().xp || 0) - n.desde) / (n.sig - n.desde) : 1;
    root.appendChild(h("section", { class: "card thermo" },
      h("div", { class: "row", style: "justify-content:space-between;align-items:flex-end" },
        h("div", {}, h("h2", {}, "Termómetro EGEL"), h("p", { class: "soft small" }, "Dominio ponderado por los reactivos de cada área")),
        h("span", { class: "big num" }, App.pct(d))),
      App.bar(d),
      h("p", { class: "notice small" }, icon("info"), "Es una guía de avance, no es el Índice Ceneval ni una predicción de tu resultado."),
      h("div", { class: "stack", style: "gap:6px" },
        h("div", { class: "row", style: "justify-content:space-between" }, h("strong", {}, "Nivel: " + n.nombre), h("span", { class: "soft small num" }, (S().xp || 0) + " XP" + (n.sig ? " · faltan " + (n.sig - (S().xp || 0)) + " para " + n.sigNombre : " · nivel máximo"))),
        App.bar(prog)),
      h("div", { class: "row", "aria-label": "Logros" }, LOGROS.map(l => {
        const ok = !!S().logros[l.id];
        return h("span", { class: "status " + (ok ? "st-verde" : "st-gris"), title: l.desc }, ok ? icon("check") : null, l.nombre + (ok ? "" : " (pendiente)"));
      })),
      h("p", { class: "soft small num" }, "Racha actual: " + (S().racha || 0) + " · mejor racha: " + (S().mejorRacha || 0))));
  }

  // Cronómetro visible (solo en el simulacro)
  let timerId = null;
  function cronometro(ses) {
    const el = h("span", { class: "timer", role: "timer", "aria-label": "Tiempo transcurrido" });
    const pinta = () => { const s = Math.floor((Date.now() - ses.inicio) / 1000); el.textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
    if (timerId) clearInterval(timerId);
    pinta(); timerId = setInterval(() => { if (!document.body.contains(el)) { clearInterval(timerId); timerId = null; return; } pinta(); }, 1000);
    return h("span", { class: "timer-wrap" }, icon("timer"), el);
  }

  // Confeti de 1 segundo en canvas; se omite si el sistema pide reducir movimiento.
  function confeti() {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas"); c.id = "confetti";
    c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const colores = ["#3b82f6", "#8b5cf6", "#14b8a6", "#f59e0b", "#16a34a"];
    const ps = Array.from({ length: 90 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 80, y: innerHeight * .35, vx: (Math.random() - .5) * 9, vy: -Math.random() * 9 - 3, r: Math.random() * 6 + 3, c: colores[Math.floor(Math.random() * colores.length)], a: Math.random() * Math.PI }));
    const t0 = performance.now();
    (function frame(t) {
      const k = (t - t0) / 1000;
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.globalAlpha = Math.max(0, 1 - k);
      for (const p of ps) { p.x += p.vx; p.y += p.vy; p.vy += .35; p.a += .2; ctx.fillStyle = p.c; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .6); ctx.restore(); }
      if (k < 1) requestAnimationFrame(frame); else c.remove();
    })(t0);
  }

  // ---------- Simulacro: 30 (relámpago), 72 (medio examen) o 143 (como el examen disciplinar) ----------
  const TAMANOS = [[30, "Relámpago"], [72, "Medio examen"], [143, "Completo"]];
  let N_SIM = 30;
  // Proporcional a los reactivos de cada subárea (residuo mayor), como el examen real.
  function repartoSub() {
    const r = TEMARIO.flatMap(a => a.subareas.map(s => ({ a, s })));
    const total = r.reduce((t, x) => t + x.s.reactivos, 0);
    r.forEach(x => { x.exacto = x.s.reactivos * N_SIM / total; x.n = Math.floor(x.exacto); });
    const falta = N_SIM - r.reduce((t, x) => t + x.n, 0);
    [...r].sort((x, y) => (y.exacto - y.n) - (x.exacto - x.n)).slice(0, falta).forEach(x => x.n++);
    return r;
  }
  function reparto() {
    const r = repartoSub();
    return TEMARIO.map(a => ({ area: a, n: r.filter(x => x.a === a).reduce((t, x) => t + x.n, 0) }));
  }
  function pantallaSimulacro(root) {
    root.appendChild(App.head("Simulacro", "#mas"));
    const rep = reparto();
    const minutos = Math.round(N_SIM * 270 / 143);
    const tam = h("div", { class: "seg" }, TAMANOS.map(([n, nombre]) => {
      const r = h("input", { type: "radio", name: "tam-sim", value: String(n) });
      r.checked = n === N_SIM;
      r.addEventListener("change", () => { N_SIM = n; App.render(); });
      return h("label", {}, r, nombre + " · " + n);
    }));
    root.appendChild(h("section", { class: "card" },
      h("fieldset", { style: "border:0;padding:0;margin:0 0 12px" }, h("legend", { class: "small soft" }, "Tamaño"), tam),
      h("p", {}, N_SIM + " preguntas de opción múltiple en la proporción real del examen por subárea, repartidas entre los temas de la guía, con cronómetro visible. Las respuestas se revisan al final, como en el examen."),
      h("p", { class: "small" }, h("strong", {}, "Tiempo de referencia: unos " + (minutos >= 60 ? Math.floor(minutos / 60) + " h " + (minutos % 60 ? (minutos % 60) + " min" : "") : minutos + " min")),
        " (el examen da 4 h 30 min para 143 reactivos)."),
      h("ul", { class: "list" }, rep.map(x => h("li", { class: "row a" + x.area.id, style: "flex-direction:row;justify-content:space-between" }, h("span", {}, x.area.id + " " + x.area.corto), h("strong", { class: "num" }, x.n + " preguntas")))),
      h("p", { class: "soft small" }, "Aquí el cronómetro solo informa; no hay límite. El completo sirve para medir tu ritmo y tu resistencia."),
      h("p", { class: "soft small" }, "Lo que falles pasa a Mis errores."),
      h("button", { class: "btn primary block", type: "button", onclick: iniciarSimulacro }, icon("timer"), "Empezar simulacro")));
  }
  function iniciarSimulacro() {
    const cola = [];
    for (const { s, n } of repartoSub()) {
      if (n) cola.push(...App.armarCola({ subareas: [s.id], tipos: ["opcion"], cantidad: n, orden: "mezclado", priorizar: false }));
    }
    App.iniciarSesion({ tipo: "simulacro", titulo: "Simulacro de " + N_SIM + " preguntas", cola: barajar(cola).map(c => ({ id: c.id })), feedback: false });
  }
  App.registrarPantalla("simulacro", { render: pantallaSimulacro });

  return { onAnswer, onSessionEnd, onTarjeta, onMazo, chip, termometro, cronometro, confeti, nivel, LOGROS };
})();
