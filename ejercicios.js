// Helpers de DOM y un renderizador por tipo de ejercicio.
// Regla: el texto de datos o de Claude siempre entra con textContent (nunca innerHTML).

// h("div", {class:"x", onclick:fn}, "texto", nodo, [hijos]) -> Element. Las cadenas se vuelven nodos de texto.
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = v;
    else if (k === "style") el.style.cssText = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  append(el, kids);
  return el;
}
function append(el, kids) {
  for (const k of kids.flat(Infinity)) {
    if (k == null || k === false) continue;
    el.appendChild(k instanceof Node ? k : document.createTextNode(String(k)));
  }
  return el;
}

// Íconos SVG de trazo uniforme (marcado constante del código, no de datos).
const ICONOS = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  circle: '<circle cx="12" cy="12" r="8"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  inbox: '<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5 5h14l2 8v6H3v-6z"/>',
  cards: '<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  back: '<path d="M15 18 9 12l6-6"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  download: '<path d="M12 4v12M6 10l6 6 6-6M4 20h16"/>',
  upload: '<path d="M12 20V8M6 14l6-6 6 6M4 4h16"/>',
  printer: '<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2"/><rect x="6" y="14" width="12" height="7"/>',
  book: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  flame: '<path d="M12 21c4 0 7-2.7 7-6.5 0-4-3.5-6.5-4.5-10.5-2 1.5-3 3.5-3 5.5-1-1-1.5-2-1.7-3C7.5 8.5 5 11 5 14.5 5 18.3 8 21 12 21z"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  phone: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18h3"/>',
  sync: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 3.5V8h4.5"/><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 20.5V16h-4.5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  thermo: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
  logo: '<path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>'
};
function icon(name) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("fill", "none"); s.setAttribute("stroke", "currentColor");
  s.setAttribute("stroke-width", "2"); s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round");
  s.setAttribute("aria-hidden", "true");
  s.innerHTML = ICONOS[name] || ""; // marcado constante, nunca texto de datos
  return s;
}

// Tema de data/guia.js al que apunta "fuente" (ejercicio o tarjeta); null si no hay.
function temaDe(x) {
  return x && x.fuente && typeof GUIA !== "undefined" ? GUIA.tema(x.fuente) : null;
}

function barajar(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// Baraja asegurando que el resultado no quede en el orden original (si hay más de un elemento).
function barajarDistinto(arr) {
  if (arr.length < 2) return arr.slice();
  let a; let guard = 0;
  do { a = barajar(arr); guard++; } while (a.every((x, i) => x === arr[i]) && guard < 20);
  return a;
}
const LETRAS = ["A", "B", "C", "D"];

const Ejercicios = (() => {
  // Bloque de retroalimentación común: ícono + texto, explicación y concepto.
  function feedback(ok, cuerpo, ej) {
    return h("div", { class: "feedback " + (ok ? "ok" : "bad"), role: "status" },
      h("div", { class: "verdict" }, icon(ok ? "check" : "x"), ok ? "¡Correcto!" : "No es la respuesta"),
      ej.explicacion ? h("p", {}, ej.explicacion) : null,
      cuerpo,
      ej.concepto ? h("p", { class: "concepto soft" }, h("strong", {}, "Concepto: "), ej.concepto) : null,
      temaDe(ej) ? h("p", { class: "soft small" }, icon("book"), " Tema " + temaDe(ej).id + ": " + temaDe(ej).tema + (temaDe(ej).origen === "guia" ? " (de la guía, p. " + temaDe(ej).pagina + ")" : " (inferido)")) : null,
      ej.oficial && ej.claveInferida ? h("p", { class: "soft small" }, icon("info"), " La guía oficial no publica la respuesta de este ejemplo: la clave y la explicación son nuestras.") : null
    );
  }

  // ---------- Opción múltiple (y "Recuerda primero") ----------
  function opcion(ej, root, opts) {
    if (ej.caso) root.appendChild(h("p", { class: "caso" }, ej.caso));
    root.appendChild(h("p", { class: "enunciado" }, ej.enunciado));
    const lista = h("div", { class: "opts", role: "group", "aria-label": "Opciones" });
    const botones = ej.opciones.map((txt, i) => {
      const b = h("button", { class: "opt", type: "button", onclick: () => elegir(i) },
        h("span", { class: "letter", "aria-hidden": "true" }, LETRAS[i]),
        h("span", { class: "txt" }, txt),
        h("span", { class: "mark" }));
      b.setAttribute("aria-label", "Opción " + LETRAS[i] + ": " + txt);
      return b;
    });
    append(lista, botones);

    if (opts.modo === "recuerda") {
      const oculto = h("div", { class: "hidden-opts" },
        h("p", { class: "soft" }, "Piensa tu respuesta antes de ver las opciones. Recordar sin pistas fija más."),
        h("button", { class: "btn primary block", type: "button", onclick: () => { oculto.replaceWith(lista); botones[0].focus(); } },
          icon("eye"), "Ver opciones"));
      root.appendChild(oculto);
    } else root.appendChild(lista);

    let hecho = false;
    function elegir(i) {
      if (hecho) return; hecho = true;
      const ok = i === ej.correcta;
      botones.forEach(b => b.disabled = true);
      botones[i].classList.add("chosen");
      if (opts.feedback === false) { opts.onDone(ok, { elegida: i }); return; }
      botones.forEach((b, j) => {
        const mark = b.querySelector(".mark");
        if (j === ej.correcta) { b.classList.add("ok"); append(mark, [icon("check"), "Correcta"]); }
        else if (j === i) { b.classList.add("bad"); append(mark, [icon("x"), "Tu respuesta"]); }
      });
      const razones = (ej.porQueNo || []).map((r, j) => (r && j !== ej.correcta) ? h("li", {}, h("strong", {}, LETRAS[j] + ": "), r) : null).filter(Boolean);
      root.appendChild(feedback(ok, razones.length ? h("ul", {}, razones) : null, ej));
      opts.onDone(ok, { elegida: i });
    }
  }

  // ---------- Ordenar: botones subir/bajar (táctil y teclado) y arrastre en computadora ----------
  function ordenar(ej, root, opts) {
    root.appendChild(h("p", { class: "enunciado" }, ej.enunciado));
    root.appendChild(h("p", { class: "soft small" }, "Usa las flechas (o arrastra) para dejar los pasos en orden y toca Comprobar."));
    let orden = barajarDistinto(ej.pasos.map((_, i) => i));
    const ul = h("ol", { class: "order" });
    root.appendChild(ul);
    let hecho = false, arrastrado = null;

    function mover(from, to) {
      if (to < 0 || to >= orden.length) return;
      const [x] = orden.splice(from, 1); orden.splice(to, 0, x); pintar(to);
    }
    function pintar(foco) {
      ul.textContent = "";
      orden.forEach((idx, pos) => {
        const li = h("li", { draggable: hecho ? null : "true" },
          h("span", { class: "pos" }, pos + 1),
          h("span", { class: "txt" }, ej.pasos[idx]),
          hecho ? null : h("button", { class: "iconbtn", type: "button", "aria-label": "Subir: " + ej.pasos[idx], disabled: pos === 0, onclick: () => mover(pos, pos - 1) }, icon("up")),
          hecho ? null : h("button", { class: "iconbtn", type: "button", "aria-label": "Bajar: " + ej.pasos[idx], disabled: pos === orden.length - 1, onclick: () => mover(pos, pos + 1) }, icon("down")));
        if (hecho) { li.classList.add(idx === pos ? "ok" : "bad"); li.appendChild(h("span", { class: "mark-line", "aria-label": idx === pos ? "Posición correcta" : "Posición incorrecta" }, icon(idx === pos ? "check" : "x"))); }
        li.addEventListener("dragstart", () => { arrastrado = pos; li.classList.add("dragging"); });
        li.addEventListener("dragend", () => li.classList.remove("dragging"));
        li.addEventListener("dragover", e => e.preventDefault());
        li.addEventListener("drop", e => { e.preventDefault(); if (arrastrado !== null) mover(arrastrado, pos); arrastrado = null; });
        ul.appendChild(li);
      });
      if (foco != null) { const btns = ul.children[foco] && ul.children[foco].querySelectorAll("button"); if (btns && btns.length) (btns[0].disabled ? btns[1] : btns[0]).focus(); }
    }
    pintar();
    const comprobar = h("button", { class: "btn primary block", type: "button", onclick: () => {
      if (hecho) return; hecho = true; comprobar.remove();
      const ok = orden.every((idx, pos) => idx === pos);
      pintar();
      if (opts.feedback === false) { opts.onDone(ok); return; }
      const correcto = h("ol", {}, ej.pasos.map(p => h("li", {}, p)));
      root.appendChild(feedback(ok, ok ? null : h("div", {}, h("p", {}, h("strong", {}, "Orden correcto:")), correcto), ej));
      opts.onDone(ok);
    } }, "Comprobar");
    root.appendChild(comprobar);
  }

  // ---------- Relacionar: a cada descripción se le asigna la letra de un concepto ----------
  function relacionar(ej, root, opts) {
    root.appendChild(h("p", { class: "enunciado" }, ej.enunciado));
    const conceptos = ej.pares.map(p => p[0]);
    root.appendChild(h("div", { class: "legend-pairs" }, conceptos.map((c, i) => h("div", {}, h("b", {}, LETRAS[i]), h("span", {}, c)))));
    root.appendChild(h("p", { class: "soft small" }, "Asigna a cada descripción la letra de su concepto. Cada letra se usa una vez."));
    const descs = barajarDistinto(ej.pares.map((_, i) => i)); // índice del par correcto de cada descripción
    const asign = new Array(descs.length).fill(null);
    let hecho = false;
    const cajas = descs.map((parIdx, k) => {
      const pick = h("div", { class: "pick", role: "group", "aria-label": "Concepto para la descripción " + (k + 1) });
      const caja = h("div", { class: "match" }, h("p", {}, ej.pares[parIdx][1]), pick);
      conceptos.forEach((c, ci) => pick.appendChild(h("button", { type: "button", "aria-pressed": "false", "aria-label": LETRAS[ci] + ": " + c,
        onclick: () => { if (hecho) return; asign.forEach((a, j) => { if (a === ci) asign[j] = null; }); asign[k] = asign[k] === ci ? null : ci; refrescar(); } }, LETRAS[ci])));
      return caja;
    });
    append(root, cajas);
    const comprobar = h("button", { class: "btn primary block", type: "button", disabled: true, onclick: () => {
      if (hecho) return; hecho = true; comprobar.remove();
      const ok = descs.every((parIdx, k) => asign[k] === parIdx);
      cajas.forEach((c, k) => { c.querySelectorAll("button").forEach(b => b.disabled = true); });
      if (opts.feedback === false) { opts.onDone(ok); return; }
      cajas.forEach((c, k) => {
        const bien = asign[k] === descs[k];
        c.classList.add(bien ? "ok" : "bad");
        c.appendChild(h("p", { class: "small" }, icon(bien ? "check" : "x"), h("strong", {}, bien ? " Correcto: " : " Era: "), LETRAS[descs[k]] + " · " + conceptos[descs[k]]));
      });
      root.appendChild(feedback(ok, null, ej));
      opts.onDone(ok);
    } }, "Comprobar");
    root.appendChild(comprobar);
    function refrescar() {
      cajas.forEach((c, k) => c.querySelectorAll(".pick button").forEach((b, ci) => b.setAttribute("aria-pressed", asign[k] === ci ? "true" : "false")));
      comprobar.disabled = asign.some(a => a === null);
    }
  }

  // ---------- Encuentra el error: tocar la línea equivocada ----------
  function error(ej, root, opts) {
    root.appendChild(h("p", { class: "enunciado" }, ej.enunciado));
    root.appendChild(h("p", { class: "soft small" }, "Toca la línea que tiene el error."));
    const code = h("div", { class: "code", role: "group", "aria-label": "Líneas" });
    let hecho = false;
    const lineas = ej.lineas.map((l, i) => h("button", { type: "button", onclick: () => elegir(i) },
      h("span", { class: "ln", "aria-hidden": "true" }, i + 1), h("span", {}, l)));
    append(code, lineas);
    root.appendChild(code);
    function elegir(i) {
      if (hecho) return; hecho = true;
      const ok = i === ej.error;
      lineas.forEach(b => b.disabled = true);
      if (opts.feedback === false) { opts.onDone(ok); return; }
      lineas[ej.error].classList.add("ok");
      lineas[ej.error].appendChild(h("span", { class: "mark-line" }, icon("check"), "Error aquí"));
      if (!ok) { lineas[i].classList.add("bad"); lineas[i].appendChild(h("span", { class: "mark-line" }, icon("x"), "Tu respuesta")); }
      root.appendChild(feedback(ok, h("div", { class: "stack", style: "gap:4px" },
        h("p", {}, h("strong", {}, "Línea con el error: "), String(ej.error + 1)),
        ej.correccion ? h("p", {}, h("strong", {}, "Corrección: "), h("span", { class: "mono" }, ej.correccion)) : null), ej));
      opts.onDone(ok);
    }
  }

  const RENDER = { opcion, ordenar, relacionar, error };

  // opts: { modo: "recuerda"|undefined, feedback: bool, onDone(ok) }
  function render(ej, root, opts) {
    const fn = RENDER[ej.tipo];
    if (!fn) { root.appendChild(h("p", {}, "Tipo de ejercicio no disponible.")); return; }
    fn(ej, root, Object.assign({ feedback: true, onDone() {} }, opts));
  }
  return { render, tipos: Object.keys(RENDER) };
})();
