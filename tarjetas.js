// Tarjetas tipo Anki: mazos por área, volteo y cola del día.
// Otra vez: vuelve 2 tarjetas después. Difícil: 6 después. Bien: al final del mazo una vez más. Fácil: se retira hoy.
const Tarjetas = (() => {
  const S = () => Storage.get();
  const save = () => Storage.save();
  const base = () => (typeof TARJETAS !== "undefined" ? TARJETAS : []);

  function todas() {
    const extra = Object.values(S().tarjetasExtra || {});
    return base().concat(extra);
  }
  function porId(id) { return todas().find(t => t.id === id); }
  function areaDeSub(sub) { return Number(String(sub).split(".")[0]); }
  function estado(id) { return S().tarjetas[id] || (S().tarjetas[id] = {}); }
  function retiradaHoy(id) { const e = S().tarjetas[id]; return !!(e && e.retirada === App.hoy()); }
  function pendientesSub(sub) { return todas().filter(t => t.subarea === sub && !retiradaHoy(t.id)).length; }
  function pendientesArea(a) { return todas().filter(t => areaDeSub(t.subarea) === a && !retiradaHoy(t.id)).length; }
  function pendientesTotal() { return todas().filter(t => !retiradaHoy(t.id)).length; }
  function dificiles() { return todas().filter(t => S().tarjetas[t.id] && S().tarjetas[t.id].dificil); }

  // Cada pregunta fallada agrega su concepto como tarjeta nueva.
  function agregarDeError(ej) {
    if (!ej || !ej.concepto || !/^\d\.\d$/.test(ej.subarea)) return;
    const id = "e-" + ej.id;
    if (S().tarjetasExtra[id]) return;
    S().tarjetasExtra[id] = { id, subarea: ej.subarea, frente: "¿Qué recuerdas de: " + ej.concepto + "?", reverso: ej.explicacion || ej.concepto, deError: true, fuente: ej.fuente };
  }

  function iniciar(nombre, ids, express) {
    if (!ids.length) return App.toast(express ? "Aún no tienes tarjetas marcadas como Otra vez o Difícil." : "No hay tarjetas pendientes en este mazo hoy.");
    S().mazo = { nombre, cola: barajar(ids), vuelta: {}, volteada: false, total: ids.length, hechas: 0, express: !!express };
    save(); App.render(); window.scrollTo(0, 0);
  }

  function calificar(r) {
    const m = S().mazo; if (!m || !m.volteada) return;
    const id = m.cola.shift();
    const e = estado(id);
    e.r = r;
    if (r === "otra") { e.dificil = true; delete m.vuelta[id]; m.cola.splice(Math.min(2, m.cola.length), 0, id); }
    else if (r === "dificil") { e.dificil = true; delete m.vuelta[id]; m.cola.splice(Math.min(6, m.cola.length), 0, id); }
    else if (r === "bien") {
      if (m.vuelta[id]) { e.retirada = App.hoy(); m.hechas++; }
      else { m.vuelta[id] = true; m.cola.push(id); }
    } else if (r === "facil") { e.retirada = App.hoy(); delete m.vuelta[id]; m.hechas++; }
    m.volteada = false;
    if (typeof Game !== "undefined") Game.onTarjeta();
    if (!m.cola.length) {
      S().mazo = null; save();
      if (typeof Game !== "undefined") Game.onMazo();
      App.toast("¡Mazo terminado! Todas quedaron en Bien o Fácil.", 3200);
    } else save();
    App.render();
  }
  function voltear() { const m = S().mazo; if (!m) return; m.volteada = !m.volteada; save(); App.render(); }

  // Teclas en computadora: espacio voltea, 1 a 4 califican.
  document.addEventListener("keydown", (ev) => {
    if (!location.hash.startsWith("#tarjetas") || !S().mazo) return;
    if (ev.target && /input|textarea|select/i.test(ev.target.tagName)) return;
    if (ev.code === "Space") { ev.preventDefault(); voltear(); }
    const k = { Digit1: "otra", Digit2: "dificil", Digit3: "bien", Digit4: "facil", Numpad1: "otra", Numpad2: "dificil", Numpad3: "bien", Numpad4: "facil" }[ev.code];
    if (k && S().mazo.volteada) { ev.preventDefault(); calificar(k); }
  });

  function pantalla(root) {
    const m = S().mazo;
    if (m && m.cola.length) return pantallaMazo(root, m);
    root.appendChild(App.head("Tarjetas", null));
    root.appendChild(h("p", { class: "soft" }, "Recuerda la respuesta antes de voltear. Las de \"Otra vez\" y \"Difícil\" regresan pronto; \"Bien\" vuelve una vez al final; \"Fácil\" se retira por hoy."));
    const nd = dificiles().length;
    root.appendChild(h("section", { class: "card" },
      h("h2", {}, "Repaso exprés"),
      h("p", { class: "soft" }, nd ? nd + " tarjetas que alguna vez marcaste Otra vez o Difícil. Ideal para el martes en la mañana." : "Aquí aparecerán las tarjetas que marques como Otra vez o Difícil."),
      h("button", { class: "btn primary block", type: "button", disabled: !nd, onclick: () => iniciar("Repaso exprés", dificiles().map(t => t.id), true) }, icon("flame"), "Empezar repaso exprés")));
    for (const a of TEMARIO) {
      const cards = todas().filter(t => areaDeSub(t.subarea) === a.id);
      const pend = cards.filter(t => !retiradaHoy(t.id));
      const deErr = cards.filter(t => t.deError).length;
      root.appendChild(h("section", { class: "card area a" + a.id },
        h("div", { class: "row", style: "justify-content:space-between" }, h("h2", {}, a.corto), h("span", { class: "soft small num" }, pend.length + " de " + cards.length + " pendientes")),
        deErr ? h("p", { class: "soft small" }, "Incluye " + deErr + (deErr === 1 ? " tarjeta creada" : " tarjetas creadas") + " a partir de tus errores.") : null,
        h("button", { class: "btn block", type: "button", disabled: !pend.length, onclick: () => iniciar("Mazo " + a.corto, pend.map(t => t.id)) },
          icon("cards"), pend.length ? "Estudiar mazo" : "Mazo terminado por hoy")));
    }
  }

  function pantallaMazo(root, m) {
    const t = porId(m.cola[0]);
    if (!t) { m.cola.shift(); save(); return App.render(); }
    const a = TEMARIO.find(x => x.id === areaDeSub(t.subarea));
    const sub = App.subarea(t.subarea);
    root.appendChild(h("div", { class: "screen-head" },
      h("button", { class: "iconbtn", type: "button", "aria-label": "Salir del mazo (se guarda)", onclick: () => { S().mazo = null; save(); App.render(); } }, icon("back")),
      h("h1", { style: "font-size:1.05rem" }, m.nombre)));
    root.appendChild(h("div", { class: "progress-line num" }, h("span", {}, m.cola.length + (m.cola.length === 1 ? " tarjeta en la cola" : " tarjetas en la cola")), App.bar(m.hechas / Math.max(1, m.total))));
    const flip = h("div", { class: "flip" + (m.volteada ? " flipped" : "") + (a ? " a" + a.id : "") },
      h("div", { class: "flip-inner", role: "button", tabindex: "0", "aria-label": m.volteada ? "Ver el frente" : "Voltear la tarjeta", onclick: voltear,
        onkeydown: (e) => { if (e.key === "Enter") voltear(); } },
        h("div", { class: "face front", "aria-hidden": m.volteada ? "true" : "false" },
          h("span", { class: "tag" }, sub ? sub.id + " " + sub.nombre : t.subarea),
          h("p", { class: "q" }, t.frente),
          h("p", { class: "soft small" }, "Piensa la respuesta y toca para voltear")),
        h("div", { class: "face back", "aria-hidden": m.volteada ? "false" : "true" },
          t.deError ? h("span", { class: "tag" }, "De tus errores") : h("span", { class: "tag" }, sub ? sub.id : t.subarea),
          h("p", { class: "front-echo" }, t.frente),
          h("p", { style: "font-size:1.05rem" }, t.reverso),
          temaDe(t) ? h("p", { class: "soft small" }, "Tema " + temaDe(t).id + ": " + temaDe(t).tema) : null)));
    root.appendChild(flip);
    if (!m.volteada) {
      root.appendChild(h("button", { class: "btn primary block", type: "button", onclick: voltear }, "Voltear"));
      root.appendChild(h("p", { class: "soft small", style: "text-align:center" }, "En computadora: ", h("span", { class: "kbd" }, "Espacio"), " voltea y ", h("span", { class: "kbd" }, "1"), "–", h("span", { class: "kbd" }, "4"), " califican."));
    } else {
      const b = (k, txt, sub2) => h("button", { class: "btn", type: "button", onclick: () => calificar(k) }, txt, h("small", {}, sub2));
      root.appendChild(h("div", { class: "rate", role: "group", "aria-label": "Calificar" },
        b("otra", "Otra vez", "en 2"), b("dificil", "Difícil", "en 6"), b("bien", "Bien", m.vuelta[t.id] ? "retirar" : "al final"), b("facil", "Fácil", "retirar")));
    }
  }

  App.registrarPantalla("tarjetas", { render: pantalla });
  return { pendientesSub, pendientesArea, pendientesTotal, agregarDeError, todas, iniciar };
})();
