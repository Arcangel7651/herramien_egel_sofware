// Extras: mensaje de bienvenida (MENSAJE.txt), hoja de repaso imprimible y Lenguaje y comunicación.
const Extras = (() => {
  const S = () => Storage.get();
  let mensaje = null; // texto de MENSAJE.txt si existe

  const MENSAJE_BASE = "Hoy es tu primer día como ingeniera en Nimbus Software. Cada pregunta es un caso del proyecto: responde, lee la explicación y sigue. Rondas cortas, sin prisa y sin castigos.";

  function init() {
    // MENSAJE.txt se lee cuando la app se sirve por http (Docker). Con doble clic el navegador no deja leerlo y queda el texto base.
    if (location.protocol !== "file:") try {
      fetch("MENSAJE.txt", { cache: "no-store" })
        .then(r => (r.ok ? r.text() : null))
        .then(t => { if (t && t.trim()) { mensaje = t.trim().slice(0, 2000); if (!location.hash || location.hash === "#inicio") App.render(); } })
        .catch(() => {});
    } catch (e) { /* sin mensaje */ }
  }

  function bienvenida(root) {
    root.appendChild(h("section", { class: "card welcome" },
      h("h2", {}, mensaje ? "Un mensaje para ti" : "Bienvenida a EGEL Quest"),
      h("p", { class: "welcome" }, mensaje || MENSAJE_BASE)));
  }

  // ---------- Hoja de repaso final: una página por área con los conceptos de sus errores ----------
  function pantallaRepaso(root) {
    root.appendChild(h("div", { class: "screen-head no-print" },
      h("a", { class: "iconbtn", href: "#mas", "aria-label": "Volver" }, icon("back")),
      h("h1", {}, "Hoja de repaso final"),
      h("button", { class: "btn", type: "button", onclick: () => window.print() }, icon("printer"), "Imprimir")));
    const fallados = App.banco().filter(e => S().resp[e.id] && S().resp[e.id].fallos > 0);
    if (!fallados.length) {
      root.appendChild(h("div", { class: "card empty" }, h("p", {}, "Aún no hay errores registrados. Cuando falles ejercicios, aquí aparecerán sus conceptos, una página por área, listos para imprimir."), h("a", { class: "btn primary", href: "#inicio" }, "Ir a practicar")));
      root.appendChild(temasPendientes());
      return;
    }
    root.appendChild(h("p", { class: "soft no-print" }, "Conceptos de los ejercicios que alguna vez fallaste. Los que siguen en Mis errores aparecen primero."));
    for (const a of TEMARIO) {
      const items = fallados.filter(e => e.area === a.id)
        .sort((x, y) => (S().errores[y.id] ? 1 : 0) - (S().errores[x.id] ? 1 : 0) || x.subarea.localeCompare(y.subarea, undefined, { numeric: true }));
      if (!items.length) continue;
      const vistos = new Set();
      const filas = items.filter(e => { const k = e.concepto; if (vistos.has(k)) return false; vistos.add(k); return true; })
        .map(e => h("li", {}, h("strong", {}, e.concepto + (S().errores[e.id] ? "  •  pendiente" : "")), h("span", { class: "small soft" }, e.subarea + (temaDe(e) ? " · " + temaDe(e).tema : "")), h("span", {}, e.explicacion)));
      root.appendChild(h("section", { class: "card area a" + a.id + " print-page" },
        h("h2", {}, a.id + ". " + a.nombre), h("ul", { class: "list" }, filas)));
    }
    root.appendChild(temasPendientes());
  }

  // Temas de data/guia.js sin ningún ejercicio respondido, por subárea: lo que falta ver antes del examen.
  function temasPendientes() {
    if (typeof GUIA === "undefined") return null;
    const hechos = new Set(App.banco().filter(e => e.fuente && S().resp[e.id]).map(e => e.fuente));
    const filas = [];
    for (const a of TEMARIO) for (const s of a.subareas) {
      const faltan = GUIA.temas(s.id).filter(t => !hechos.has(t.id));
      if (faltan.length) filas.push(h("li", {}, h("strong", {}, s.id + " " + s.nombre), h("span", {}, faltan.map(t => t.tema).join("; "))));
    }
    return h("section", { class: "card print-page" }, h("h2", {}, "Temas de la guía que aún no practicas"),
      filas.length ? h("ul", { class: "list" }, filas) : h("p", {}, "Ya practicaste todos los temas de la guía."));
  }

  // ---------- Lenguaje y comunicación ----------
  function porId(id) { return typeof LENGUAJE !== "undefined" ? LENGUAJE.preguntas.find(p => p.id === id) || null : null; }
  const seccion = (p) => (/^Comprensión lectora/.test(p.concepto || "") ? "comprension" : "redaccion");
  const deSeccion = (s) => LENGUAJE.preguntas.filter(p => s === "todas" || seccion(p) === s);
  // Baraja por bloques: cada lectura (mismo grupo o mismo texto) es un bloque que conserva su orden.
  function practicar(s) {
    const bloques = new Map();
    for (const p of deSeccion(s)) {
      const k = p.grupo || (p.caso && seccion(p) === "comprension" ? p.caso : p.id);
      if (!bloques.has(k)) bloques.set(k, []);
      bloques.get(k).push(p);
    }
    const cola = barajar([...bloques.values()]).flat().map(p => ({ id: p.id }));
    const titulo = { todas: "Lenguaje y comunicación", comprension: "Comprensión lectora", redaccion: "Redacción indirecta" }[s];
    App.iniciarSesion({ tipo: "practica", titulo, cola });
  }
  function pantallaLenguaje(root) {
    root.appendChild(App.head("Lenguaje y comunicación", "#mas"));
    if (typeof LENGUAJE === "undefined") return;
    root.appendChild(h("section", { class: "card" },
      h("p", {}, "60 reactivos: 30 de comprensión lectora y 30 de redacción indirecta. No piden definir reglas: piden elegir el texto o enunciado correcto."),
      h("button", { class: "btn primary block", type: "button", onclick: () => practicar("todas") },
        icon("play"), "Practicar todas (" + LENGUAJE.preguntas.length + ")"),
      h("div", { class: "grid2", style: "margin-top:8px" },
        h("button", { class: "btn", type: "button", onclick: () => practicar("comprension") }, "Comprensión lectora (" + deSeccion("comprension").length + ")"),
        h("button", { class: "btn", type: "button", onclick: () => practicar("redaccion") }, "Redacción indirecta (" + deSeccion("redaccion").length + ")")),
      h("p", { class: "soft small" }, "Las preguntas de una misma lectura salen seguidas, como en el examen."),
      h("p", { class: "soft small" }, "Incluye los " + LENGUAJE.preguntas.filter(p => p.oficial).length + " ejemplos de la guía oficial: lectura y redacción.")));
    const lista = (t, xs) => h("section", { class: "card" }, h("h2", {}, t), h("ul", { style: "margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px" }, xs.map(x => h("li", {}, x))));
    root.appendChild(lista("Comprensión lectora", LENGUAJE.estrategias.lectura));
    root.appendChild(lista("Redacción indirecta", LENGUAJE.estrategias.redaccion));
  }

  App.registrarPantalla("repaso", { render: pantallaRepaso });
  App.registrarPantalla("lenguaje", { render: pantallaLenguaje });
  return { init, bienvenida, porId };
})();
