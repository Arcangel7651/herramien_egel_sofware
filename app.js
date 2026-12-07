// Navegación, panel de progreso, práctica a la medida, practicar por tipo, misión, sesión y errores.
const App = (() => {
  const S = () => Storage.get();
  const save = () => Storage.save();
  const main = () => document.getElementById("app");
  const extraScreens = {}; // pantallas que agregan otros módulos (tarjetas, simulacro, generador, extras)

  // ---------- Banco ----------
  let _banco = null, _porId = null;
  function banco() {
    if (_banco) return _banco;
    const base = [].concat(
      typeof EJERCICIOS_AREA1 !== "undefined" ? EJERCICIOS_AREA1 : [],
      typeof EJERCICIOS_AREA2 !== "undefined" ? EJERCICIOS_AREA2 : [],
      typeof EJERCICIOS_AREA3 !== "undefined" ? EJERCICIOS_AREA3 : [],
      typeof EJERCICIOS_AREA4 !== "undefined" ? EJERCICIOS_AREA4 : [],
      S().generados || []);
    const fuera = new Set(S().reportados || []);
    _banco = base.filter(e => e && !fuera.has(e.id));
    _porId = new Map(_banco.map(e => [e.id, e]));
    return _banco;
  }
  function porId(id) { banco(); return _porId.get(id) || (typeof Extras !== "undefined" && Extras.porId ? Extras.porId(id) : null); }
  function invalidarBanco() { _banco = null; _porId = null; }

  const AREAS = () => TEMARIO; // ya vienen ordenadas por peso: 3, 2, 1, 4
  function subarea(id) { for (const a of TEMARIO) for (const s of a.subareas) if (s.id === id) return Object.assign({ area: a }, s); return null; }
  function areaDe(id) { return TEMARIO.find(a => a.id === Number(id)); }
  function nombreTipo(t) { const x = TIPOS.find(x => x.id === t); return x ? x.nombre : t; }

  // ---------- Estadísticas ----------
  function statsSub(subId) {
    const items = banco().filter(e => e.subarea === subId);
    let vistos = 0, dominados = 0, n = 0, ok = 0, ultima = 0;
    for (const e of items) {
      const r = S().resp[e.id];
      if (!r) continue;
      vistos++; if (r.ult) dominados++; n += r.n; ok += r.ok; ultima = Math.max(ultima, r.fecha || 0);
    }
    const total = items.length;
    return { total, vistos, dominados, dominio: total ? dominados / total : 0, pct: n ? ok / n : null, ultima };
  }
  function statsArea(area) {
    let w = 0, acc = 0, vistos = 0, total = 0;
    for (const s of area.subareas) { const st = statsSub(s.id); w += s.reactivos; acc += s.reactivos * st.dominio; vistos += st.vistos; total += st.total; }
    return { dominio: w ? acc / w : 0, vistos, total };
  }
  function dominioGlobal() {
    let w = 0, acc = 0;
    for (const a of TEMARIO) for (const s of a.subareas) { w += s.reactivos; acc += s.reactivos * statsSub(s.id).dominio; }
    return w ? acc / w : 0;
  }
  function estado(vistos, dominio) {
    if (!vistos) return { cls: "st-gris", txt: "Sin empezar" };
    if (dominio < 0.5) return { cls: "st-rojo", txt: "Bajo" };
    if (dominio < 0.8) return { cls: "st-amarillo", txt: "Medio" };
    return { cls: "st-verde", txt: "Dominado" };
  }
  function statsTipo(t) {
    const real = t === "recuerda" ? "opcion" : t;
    const items = banco().filter(e => e.tipo === real);
    const pend = items.filter(e => !(S().resp[e.id] && S().resp[e.id].ult)).length;
    const st = S().statsTipo[t];
    return { total: items.length, pend, pct: st && st.n ? st.ok / st.n : null };
  }
  const pct = (x) => Math.round(x * 100) + "%";
  function hace(ms) {
    if (!ms) return "nunca";
    const m = Math.round((Date.now() - ms) / 60000);
    if (m < 1) return "hace un momento";
    if (m < 60) return "hace " + m + " min";
    const hh = Math.round(m / 60);
    if (hh < 24) return "hace " + hh + " h";
    return "hace " + Math.round(hh / 24) + " d";
  }
  function hoy() { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

  // ---------- UI comunes ----------
  function toast(msg, ms = 2600) {
    let box = document.getElementById("toasts");
    if (!box) { box = h("div", { id: "toasts", class: "toasts", "aria-live": "polite" }); document.body.appendChild(box); }
    const t = h("div", { class: "toast", role: "status" }, msg);
    box.appendChild(t); setTimeout(() => t.remove(), ms);
  }
  function head(titulo, atras) {
    return h("div", { class: "screen-head" },
      atras ? h("a", { class: "iconbtn", href: atras, "aria-label": "Volver" }, icon("back")) : null,
      h("h1", {}, titulo));
  }
  function bar(valor, cls) {
    const s = h("span", {}); const b = h("div", { class: "bar " + (cls || ""), role: "img", "aria-label": pct(valor) }, s);
    requestAnimationFrame(() => { s.style.width = Math.round(valor * 100) + "%"; });
    return b;
  }

  // ---------- Pantalla: Inicio ----------
  function pantallaInicio(root) {
    if (typeof Sync !== "undefined") Sync.avisoInicio(root);
    if (typeof Extras !== "undefined") Extras.bienvenida(root);
    const ses = S().sesion;
    if (ses && ses.cola && ses.i < ses.cola.length) {
      root.appendChild(h("section", { class: "card" },
        h("h2", {}, "Tienes una sesión a medias"),
        h("p", { class: "soft" }, ses.titulo + " · vas en el " + (ses.i + 1) + " de " + ses.cola.length),
        h("a", { class: "btn primary block", href: "#sesion" }, icon("play"), "Continuar")));
    }
    // Siguiente misión
    const m = elegirSubareaMision();
    root.appendChild(h("section", { class: "card mission" },
      h("h2", {}, "Siguiente misión"),
      h("p", { class: "soft" }, m ? "10 ejercicios de tus tipos favoritos en " + m.id + " " + m.nombre + ", donde más puedes subir, repartidos entre sus temas (primero los que no has practicado)." : "Aún no hay ejercicios cargados."),
      h("button", { class: "btn primary block", type: "button", disabled: !m, onclick: iniciarMision }, icon("flag"), "Empezar misión"),
      extraScreens.simulacro ? h("a", { class: "btn block", href: "#simulacro" }, icon("timer"), "Simulacro (30, 72 o 143 preguntas)") : null));
    if (typeof Game !== "undefined") Game.termometro(root);
    // Practicar por tipo
    root.appendChild(h("div", { class: "section-title" }, h("h2", {}, "Practicar por tipo"), h("span", { class: "soft small" }, "La estrella marca tus favoritos")));
    root.appendChild(filaTipos());
    // Panel de progreso
    root.appendChild(h("div", { class: "section-title" }, h("h2", {}, "Tu progreso"), h("span", { class: "soft small" }, "Toca un área para ver sus subáreas")));
    for (const a of AREAS()) root.appendChild(tarjetaArea(a));
  }

  function filaTipos() {
    const grid = h("div", { class: "types" });
    for (const t of TIPOS) {
      const fav = S().favoritos.includes(t.id);
      let disponible, sub;
      if (t.id === "tarjetas") {
        disponible = typeof Tarjetas !== "undefined";
        sub = disponible ? Tarjetas.pendientesTotal() + " pendientes" : "Próximamente";
      } else {
        const st = statsTipo(t.id);
        disponible = st.total > 0;
        sub = disponible ? st.pend + " pendientes · " + (st.pct == null ? "sin intentos" : pct(st.pct) + " aciertos") : "Próximamente";
      }
      const btn = h("button", { class: "type" + (disponible ? "" : " soon"), type: "button", "aria-disabled": disponible ? null : "true",
        onclick: () => { if (!disponible) return toast("Este tipo todavía no está disponible."); t.id === "tarjetas" ? go("tarjetas") : iniciarPorTipo(t.id); } },
        h("strong", {}, t.nombre), h("span", { class: "soft" }, sub));
      const star = h("button", { class: "iconbtn star", type: "button", "aria-pressed": fav ? "true" : "false",
        "aria-label": (fav ? "Quitar de favoritos: " : "Marcar como favorito: ") + t.nombre,
        onclick: () => { toggleFav(t.id); render(); } }, icon("star"));
      grid.appendChild(h("div", { class: "type-wrap" }, btn, star));
    }
    return grid;
  }
  function toggleFav(t) {
    const f = S().favoritos; const i = f.indexOf(t);
    if (i >= 0) f.splice(i, 1); else f.push(t);
    save();
  }

  const abiertas = new Set();
  function tarjetaArea(a) {
    const st = statsArea(a); const e = estado(st.vistos, st.dominio);
    const id = "subs-" + a.id; const open = abiertas.has(a.id);
    const subs = h("div", { class: "subs", id, hidden: !open });
    for (const s of a.subareas) {
      const ss = statsSub(s.id); const es = estado(ss.vistos, ss.dominio);
      const tp = typeof Tarjetas !== "undefined" ? Tarjetas.pendientesSub(s.id) : null;
      const boton = h("button", { class: "sub", type: "button", onclick: () => go("medida", { sub: s.id }) },
        h("div", { class: "top" }, h("strong", {}, s.id + " " + s.nombre), h("span", { class: "status " + es.cls }, es.txt)),
        bar(ss.dominio),
        h("div", { class: "meta num" },
          h("span", {}, "Dominio " + pct(ss.dominio)),
          h("span", {}, ss.vistos + "/" + ss.total + " vistos"),
          h("span", {}, ss.pct == null ? "sin intentos" : pct(ss.pct) + " aciertos"),
          tp == null ? null : h("span", {}, tp + " tarjetas pendientes"),
          h("span", {}, "Última: " + hace(ss.ultima)),
          h("span", {}, s.reactivos + " reactivos")));
      subs.appendChild(h("div", { class: "sub-wrap" }, boton, listaTemas(s.id)));
    }
    subs.appendChild(h("button", { class: "btn block", type: "button", onclick: () => go("medida", { area: a.id }) }, icon("play"), "Practicar toda el área"));
    const cab = h("button", { class: "area-head", type: "button", "aria-expanded": open ? "true" : "false", "aria-controls": id,
      onclick: () => { const o = !abiertas.has(a.id); o ? abiertas.add(a.id) : abiertas.delete(a.id); cab.setAttribute("aria-expanded", o); subs.hidden = !o; } },
      h("span", { class: "area-dot", "aria-hidden": "true" }, a.id),
      h("span", { class: "grow" },
        h("span", { class: "row", style: "justify-content:space-between" }, h("strong", {}, a.corto), h("span", { class: "status " + e.cls }, e.txt)),
        bar(st.dominio),
        h("span", { class: "soft small num" }, "Dominio " + pct(st.dominio) + " · " + st.vistos + "/" + st.total + " vistos · " + a.reactivos + " reactivos")),
      h("span", { class: "chev" }, icon("chevron")));
    return h("section", { class: "card area a" + a.id }, cab, subs);
  }

  // Temas de la subárea según data/guia.js, con indicador (ícono + texto) de los ya practicados.
  // Practicado = al menos un ejercicio con ese tema en "fuente" ya respondido.
  const temasAbiertos = new Set();
  function listaTemas(subId) {
    if (typeof GUIA === "undefined") return null;
    const temas = GUIA.temas(subId);
    if (!temas.length) return null;
    const delSub = banco().filter(e => e.subarea === subId && e.fuente);
    const hechos = new Set(delSub.filter(e => S().resp[e.id]).map(e => e.fuente));
    const n = temas.filter(t => hechos.has(t.id)).length;
    const det = h("details", { class: "temas", open: temasAbiertos.has(subId) ? "" : null },
      h("summary", {}, "Temas de la guía: " + n + " de " + temas.length + " practicados"),
      h("p", { class: "soft small" }, "Toca un tema para practicar solo sus ejercicios."),
      h("ul", {}, temas.map(t => {
        const ok = hechos.has(t.id);
        const cuantos = delSub.filter(e => e.fuente === t.id).length;
        return h("li", { class: ok ? "hecho" : "" },
          h("button", { class: "tema", type: "button", disabled: !cuantos, onclick: () => practicarTema(t) }, icon(ok ? "check" : "circle"),
            h("span", {}, t.tema, h("span", { class: "soft small" }, (ok ? " · practicado" : " · sin practicar") + " · " + cuantos + (cuantos === 1 ? " ejercicio" : " ejercicios") + (t.origen === "guia" ? " · de la guía, p. " + t.pagina : " · inferido")))));
      })));
    det.addEventListener("toggle", () => { det.open ? temasAbiertos.add(subId) : temasAbiertos.delete(subId); });
    return det;
  }

  // Sesión con los ejercicios de un solo tema (primero los no vistos y los fallados).
  function practicarTema(t) {
    const pool = repartirPorTema(barajar(banco().filter(e => e.fuente === t.id)), true);
    iniciarSesion({ tipo: "practica", titulo: "Tema " + t.id + " · " + t.tema, cola: pool.map(e => ({ id: e.id })) });
  }

  // ---------- Selección de ejercicios ----------
  // Devuelve elementos de cola {id, modo}. tipos puede incluir "recuerda" (opcion con opciones ocultas).
  // temas: ids de data/guia.js; vacío = todos los temas de las subáreas elegidas.
  // dificultad: "todas", "2" (medias y difíciles) o "3" (solo difíciles); origen: "todos" o "guia" (temas que cita la guía).
  function armarCola({ subareas, tipos, temas = [], filtro = "todas", orden = "mezclado", cantidad = 10, priorizar = true, dificultad = "todas", origen = "todos" }) {
    const subs = new Set(subareas);
    const tem = new Set(temas || []);
    const quiereOpcion = tipos.includes("opcion"), quiereRec = tipos.includes("recuerda");
    let pool = banco().filter(e => subs.has(e.subarea) && (!tem.size || tem.has(e.fuente)) && (tipos.includes(e.tipo) || (e.tipo === "opcion" && quiereRec)));
    if (filtro === "novistas") pool = pool.filter(e => !S().resp[e.id]);
    if (filtro === "errores") pool = pool.filter(e => S().errores[e.id]);
    if (filtro === "temasnuevos") { const h = temasPracticados(); pool = pool.filter(e => e.fuente && !h.has(e.fuente)); }
    if (dificultad !== "todas") pool = pool.filter(e => (e.dificultad || 2) >= Number(dificultad));
    if (origen === "guia") pool = pool.filter(e => { const t = typeof GUIA !== "undefined" && e.fuente ? GUIA.tema(e.fuente) : null; return t && t.origen === "guia"; });
    pool = repartirPorTema(barajar(pool), priorizar);
    if (cantidad !== "todas") pool = pool.slice(0, Number(cantidad));
    if (orden === "subarea") pool.sort((x, y) => x.subarea.localeCompare(y.subarea, undefined, { numeric: true }));
    pool = juntarGrupos(pool);
    return pool.map(e => ({ id: e.id, modo: e.tipo === "opcion" && quiereRec && (!quiereOpcion || Math.random() < 0.5) ? "recuerda" : undefined }));
  }
  function peso(e) { const r = S().resp[e.id]; if (!r) return 0; return r.ult ? 2 : 1; }
  // Las preguntas de un mismo caso (multirreactivo, campo "grupo") que entren a la sesión van seguidas y en orden.
  function juntarGrupos(lista) {
    const vistos = new Set(), out = [];
    for (const e of lista) {
      if (vistos.has(e.id)) continue;
      const del = e.grupo ? lista.filter(x => x.grupo === e.grupo) : [e];
      del.sort((x, y) => x.id.localeCompare(y.id, undefined, { numeric: true })).forEach(x => { vistos.add(x.id); out.push(x); });
    }
    return out;
  }
  // Temas con al menos un ejercicio respondido.
  function temasPracticados() { return new Set(banco().filter(e => e.fuente && S().resp[e.id]).map(e => e.fuente)); }
  // Orden que cubre muchos temas: una ronda por tema antes de repetir (empezando por los temas sin practicar).
  // Con priorizar, antes que todo van los no vistos y luego los fallados.
  function repartirPorTema(pool, priorizar) {
    if (priorizar) pool.sort((x, y) => peso(x) - peso(y));
    const hechos = temasPracticados(), cuenta = {}, ronda = {};
    pool.forEach(e => { const t = e.fuente || e.id; ronda[e.id] = cuenta[t] = (cuenta[t] || 0) + 1; });
    const clave = e => [priorizar ? peso(e) : 0, ronda[e.id], priorizar && hechos.has(e.fuente) ? 1 : 0];
    return pool.sort((x, y) => { const a = clave(x), b = clave(y); return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
  }

  function elegirSubareaMision() {
    let mejor = null, val = -1;
    for (const a of TEMARIO) for (const s of a.subareas) {
      const st = statsSub(s.id); if (!st.total) continue;
      const v = s.reactivos * (1 - st.dominio);
      if (v > val || (v === val && s.id === "2.2")) { val = v; mejor = s; }
    }
    return mejor;
  }
  function iniciarMision() {
    const s = elegirSubareaMision(); if (!s) return;
    let favs = S().favoritos.filter(t => t !== "tarjetas");
    if (!favs.length) favs = ["opcion"];
    let cola = armarCola({ subareas: [s.id], tipos: favs, cantidad: 10 });
    let aviso = null;
    if (cola.length < 10) {
      const ya = new Set(cola.map(c => c.id));
      const extra = armarCola({ subareas: [s.id], tipos: ["opcion"], cantidad: "todas" }).filter(c => !ya.has(c.id)).slice(0, 10 - cola.length);
      if (extra.length) aviso = "No había suficientes ejercicios de tus tipos favoritos en " + s.id + ": completé con opción múltiple.";
      cola = cola.concat(extra);
    }
    iniciarSesion({ tipo: "mision", titulo: "Misión " + s.id + " " + s.nombre, cola, aviso });
  }
  function iniciarPorTipo(t) {
    const subs = TEMARIO.flatMap(a => a.subareas.map(s => s.id));
    const cola = armarCola({ subareas: subs, tipos: [t], cantidad: 10 });
    if (!cola.length) return toast("No hay ejercicios de ese tipo todavía.");
    iniciarSesion({ tipo: "practica", titulo: nombreTipo(t), cola });
  }

  // ---------- Sesión ----------
  function iniciarSesion({ tipo, titulo, cola, aviso, feedback = true }) {
    if (!cola.length) return toast("No hay ejercicios con esa combinación.");
    S().sesion = { tipo, titulo, cola, i: 0, res: [], reins: {}, aviso: aviso || null, pend: false, feedback, inicio: Date.now() };
    save();
    if (location.hash === "#sesion") render(); else go("sesion");
  }

  function registrar(ej, ok, modo, ses) {
    const st = S();
    const r = st.resp[ej.id] || (st.resp[ej.id] = { n: 0, ok: 0, fallos: 0 });
    r.n++; if (ok) r.ok++; else r.fallos++;
    r.ult = ok; r.fecha = Date.now();
    const tk = modo === "recuerda" ? "recuerda" : ej.tipo;
    const tt = st.statsTipo[tk] || (st.statsTipo[tk] = { n: 0, ok: 0 });
    tt.n++; if (ok) tt.ok++;
    const eraError = !!st.errores[ej.id];
    let salioDeErrores = false;
    if (!ok) {
      st.errores[ej.id] = { ok: 0 };
      if (typeof Tarjetas !== "undefined") Tarjetas.agregarDeError(ej);
      // Repaso: vuelve 3 ejercicios después (máximo 2 veces por sesión, para no ciclar).
      if (ses.tipo !== "simulacro") {
        const c = ses.reins[ej.id] || 0;
        if (c < 2) { ses.reins[ej.id] = c + 1; ses.cola.splice(Math.min(ses.i + 4, ses.cola.length), 0, { id: ej.id, modo, repaso: true }); }
      }
    } else if (eraError) {
      st.errores[ej.id].ok++;
      if (st.errores[ej.id].ok >= 2) { delete st.errores[ej.id]; salioDeErrores = true; }
    }
    ses.res.push({ id: ej.id, ok, tipo: tk, subarea: ej.subarea, area: ej.area });
    if (typeof Game !== "undefined") Game.onAnswer({ ok, eraError, salioDeErrores, ses, ej });
    save();
    badgeErrores();
  }

  function pantallaSesion(root) {
    const ses = S().sesion;
    if (!ses) { root.appendChild(head("Sesión", "#inicio")); root.appendChild(h("div", { class: "card empty" }, h("p", {}, "No hay una sesión en curso."), h("a", { class: "btn primary", href: "#inicio" }, "Ir al inicio"))); return; }
    if (ses.pend) { ses.pend = false; ses.i++; save(); }
    if (ses.i >= ses.cola.length) { terminarSesion(); return; }
    const item = ses.cola[ses.i];
    const ej = porId(item.id);
    if (!ej) { ses.i++; save(); return render(); }
    const area = areaDe(ej.area);
    const sub = subarea(ej.subarea);
    root.appendChild(h("div", { class: "screen-head" },
      h("a", { class: "iconbtn", href: "#inicio", "aria-label": "Salir al inicio (la sesión se guarda)" }, icon("back")),
      h("h1", { style: "font-size:1.05rem" }, ses.titulo),
      ses.tipo === "simulacro" && typeof Game !== "undefined" ? Game.cronometro(ses) : null));
    root.appendChild(h("div", { class: "progress-line num" }, h("span", {}, (ses.i + 1) + " de " + ses.cola.length), bar(ses.i / ses.cola.length)));
    if (ses.aviso && ses.i === 0) root.appendChild(h("p", { class: "notice" }, icon("info"), ses.aviso));
    const card = h("section", { class: "card stack" + (area ? " area a" + area.id : "") });
    card.appendChild(h("div", { class: "row" },
      h("span", { class: "tag" }, sub ? sub.id + " " + sub.nombre : (ej.subarea || "")),
      h("span", { class: "tag" }, nombreTipo(item.modo === "recuerda" ? "recuerda" : ej.tipo)),
      item.repaso ? h("span", { class: "tag" }, "Repaso") : null,
      ej.generado ? h("span", { class: "tag ai" }, icon("sparkle"), "Generado por IA") : null,
      ej.grupo ? h("span", { class: "tag" }, "Caso con varias preguntas") : null,
      ej.oficial ? h("span", { class: "tag oficial" }, icon("book"), "Ejemplo de la guía oficial" + (ej.pagina ? " (p. " + ej.pagina + ")" : "")) : null));
    const cuerpo = h("div", { class: "stack" });
    card.appendChild(cuerpo);
    root.appendChild(card);
    const acciones = h("div", { class: "stack" });
    root.appendChild(acciones);
    Ejercicios.render(ej, cuerpo, { modo: item.modo, feedback: ses.feedback !== false, onDone: (ok) => {
      registrar(ej, ok, item.modo, ses);
      ses.pend = true; save();
      if (ej.generado && typeof Generador !== "undefined") Generador.acciones(ej, acciones);
      const ultimo = ses.i + 1 >= ses.cola.length;
      const sig = h("button", { class: "btn primary block", type: "button", onclick: () => { ses.pend = false; ses.i++; save(); render(); window.scrollTo(0, 0); } },
        ultimo ? "Ver resultados" : "Siguiente");
      acciones.prepend(sig);
      sig.focus({ preventScroll: true });
    } });
  }

  function terminarSesion() {
    const ses = S().sesion;
    S().ultimaSesion = { tipo: ses.tipo, titulo: ses.titulo, res: ses.res, inicio: ses.inicio, fin: Date.now() };
    S().sesion = null;
    if (ses.tipo === "mision") S().misiones = (S().misiones || 0) + 1;
    if (ses.tipo === "simulacro") S().simulacros = (S().simulacros || 0) + 1;
    save();
    if (typeof Game !== "undefined") Game.onSessionEnd(ses);
    go("resultados");
  }

  function pantallaResultados(root) {
    const u = S().ultimaSesion;
    root.appendChild(head("Resultados de la sesión", "#inicio"));
    if (!u || !u.res.length) { root.appendChild(h("div", { class: "card empty" }, h("p", {}, "Aún no terminas ninguna sesión."))); return; }
    const total = u.res.length, ok = u.res.filter(r => r.ok).length;
    const resumen = h("section", { class: "card" },
      h("h2", {}, u.titulo),
      h("p", { class: "num" }, h("strong", { style: "font-size:1.6rem" }, ok + " de " + total), " respuestas correctas (" + pct(ok / total) + ")"),
      u.tipo === "simulacro" ? h("p", { class: "soft num" }, "Tiempo: " + Math.round((u.fin - u.inicio) / 60000) + " min") : null);
    root.appendChild(resumen);
    const tabla = (titulo, clave, nombre) => {
      const g = {};
      for (const r of u.res) { const k = r[clave]; (g[k] = g[k] || { n: 0, ok: 0 }); g[k].n++; if (r.ok) g[k].ok++; }
      const filas = Object.keys(g).sort((a, b) => String(a).localeCompare(String(b), undefined, { numeric: true }))
        .map(k => h("tr", {}, h("td", {}, nombre(k)), h("td", { class: "r" }, g[k].ok + "/" + g[k].n), h("td", { class: "r" }, pct(g[k].ok / g[k].n))));
      return h("section", { class: "card" }, h("h2", {}, titulo),
        h("table", { class: "res" }, h("thead", {}, h("tr", {}, h("th", {}, titulo.replace("Por ", "")), h("th", { class: "r" }, "Aciertos"), h("th", { class: "r" }, "%"))), h("tbody", {}, filas)));
    };
    if (u.tipo === "simulacro") root.appendChild(tabla("Por área", "area", k => { const a = areaDe(k); return a ? a.id + " " + a.corto : k; }));
    root.appendChild(tabla("Por subárea", "subarea", k => { const s = subarea(k); return s ? s.id + " " + s.nombre : k; }));
    if (u.tipo !== "simulacro") root.appendChild(tabla("Por tipo", "tipo", nombreTipo));
    const fallos = [...new Set(u.res.filter(r => !r.ok).map(r => r.id))].map(porId).filter(Boolean);
    if (fallos.length) {
      root.appendChild(h("section", { class: "card" }, h("h2", {}, "Para repasar"),
        h("p", { class: "soft small" }, "Ya están en Mis errores. Salen de ahí al acertarlos dos veces."),
        h("ul", { class: "list" }, fallos.map(e => h("li", {}, h("strong", {}, e.concepto || e.enunciado), e.explicacion ? h("span", { class: "soft small" }, e.explicacion) : null)))));
    }
    root.appendChild(h("div", { class: "grid2" },
      h("a", { class: "btn", href: "#inicio" }, "Inicio"),
      h("button", { class: "btn primary", type: "button", onclick: iniciarMision }, icon("flag"), "Otra misión")));
  }

  // ---------- Pantalla: Práctica a la medida ----------
  function pantallaMedida(root, params) {
    root.appendChild(head("Práctica a la medida", "#inicio"));
    const ult = S().ultimaCombinacion || {};
    const favs = S().favoritos.filter(t => t !== "tarjetas");
    let sel = {
      subareas: new Set(ult.subareas || TEMARIO.flatMap(a => a.subareas.map(s => s.id))),
      tipos: new Set(ult.tipos || (favs.length ? favs : ["opcion"])),
      temas: new Set(ult.temas || []),
      dificultad: ult.dificultad || "todas", origen: ult.origen || "todos",
      cantidad: ult.cantidad || "10", orden: ult.orden || "subarea", filtro: ult.filtro || "todas"
    };
    if (params.sub) { sel.subareas = new Set([params.sub]); sel.temas = new Set(); }
    if (params.area) { sel.subareas = new Set(areaDe(params.area).subareas.map(s => s.id)); sel.temas = new Set(); }
    if (params.filtro) sel.filtro = params.filtro;

    const form = h("form", { class: "stack", onsubmit: (e) => { e.preventDefault(); empezar(); } });
    // Áreas y subáreas
    const fsA = h("fieldset", { class: "card" }, h("legend", {}, "Áreas y subáreas"));
    const checksSub = {};
    for (const a of TEMARIO) {
      const ca = h("input", { type: "checkbox" });
      const subsDe = a.subareas.map(s => s.id);
      ca.addEventListener("change", () => { subsDe.forEach(id => ca.checked ? sel.subareas.add(id) : sel.subareas.delete(id)); sync(); });
      fsA.appendChild(h("label", { class: "check a" + a.id }, ca, h("span", { class: "area-dot", style: "width:28px;height:28px;font-size:.85rem" }, a.id), h("strong", {}, a.corto)));
      a._chk = ca;
      for (const s of a.subareas) {
        const c = h("input", { type: "checkbox", value: s.id });
        c.addEventListener("change", () => { c.checked ? sel.subareas.add(s.id) : sel.subareas.delete(s.id); sync(); });
        checksSub[s.id] = c;
        fsA.appendChild(h("label", { class: "check sub-check" }, c, h("span", {}, s.id + " " + s.nombre)));
      }
    }
    // Tipos
    const fsT = h("fieldset", { class: "card" }, h("legend", {}, "Tipos de ejercicio"));
    const checksTipo = {};
    for (const t of TIPOS.filter(t => t.id !== "tarjetas")) {
      const st = statsTipo(t.id);
      const c = h("input", { type: "checkbox", value: t.id, disabled: !st.total });
      c.addEventListener("change", () => { c.checked ? sel.tipos.add(t.id) : sel.tipos.delete(t.id); sync(); });
      checksTipo[t.id] = c;
      fsT.appendChild(h("label", { class: "check" }, c, h("span", {}, t.nombre, S().favoritos.includes(t.id) ? " ★" : "", st.total ? "" : " (próximamente)")));
    }
    const seg = (nombre, leyenda, opciones, clave) => {
      const fs = h("fieldset", { class: "card" }, h("legend", {}, leyenda));
      const box = h("div", { class: opciones.length > 3 ? "seg dos" : "seg" });
      for (const [v, txt] of opciones) {
        const r = h("input", { type: "radio", name: nombre, value: v });
        r.checked = String(sel[clave]) === v;
        r.addEventListener("change", () => { sel[clave] = v; sync(); });
        box.appendChild(h("label", {}, r, txt));
      }
      fs.appendChild(box); return fs;
    };
    const info = h("p", { class: "soft num", "aria-live": "polite" });
    const btn = h("button", { class: "btn primary block", type: "submit" }, icon("play"), "Empezar");
    // Solo si el generador existe (window.claude): abre la pestaña Generador con estos filtros
    // y, si faltan ejercicios, con la cantidad que falta (máximo lo que el Generador hace por vez).
    const MAX_GEN = 30;
    const conGen = extraScreens.generador && extraScreens.generador.visible();
    const txtGen = h("span", {}, "Generar con Claude");
    const btnGen = conGen ? h("button", { class: "btn block", type: "button", hidden: true, style: "margin-top:8px",
      onclick: () => {
        const { faltan, pedidos } = disponibles();
        // Con temas elegidos, el Generador recibe solo sus subáreas, para que todo vaya a esos temas.
        const subs = sel.temas.size ? [...new Set([...sel.temas].map(id => id.split(".").slice(0, 2).join(".")))] : [...sel.subareas];
        Generador.preseleccionar({ tipos: [...sel.tipos], subareas: subs, temas: [...sel.temas], cantidad: Math.min(faltan || pedidos || 10, MAX_GEN) });
      } }, icon("sparkle"), txtGen) : null;

    // Temas de data/guia.js, agrupados por subárea marcada (plegables).
    // Si hay temas marcados, solo entran esos; sin marcar ninguno, entran todos los de las subáreas marcadas.
    const listaTem = h("div", { class: "stack", style: "gap:8px" });
    const fsTem = h("fieldset", { class: "card" }, h("legend", {}, "Temas de la guía (opcional)"), listaTem);
    const temAbiertos = new Set(params.sub ? [params.sub] : []);
    const resumenes = {};
    let clavePintada = null;
    const textoResumen = (s) => {
      const n = GUIA.temas(s.id).filter(t => sel.temas.has(t.id)).length;
      return s.id + " " + s.nombre + " · " + (n ? n + (n === 1 ? " tema elegido" : " temas elegidos") : sel.temas.size ? "ninguno elegido" : "todos sus temas");
    };
    function pintarTemas() {
      const subs = [...sel.subareas].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
      const validos = new Set(subs.flatMap(id => GUIA.temas(id).map(t => t.id)));
      [...sel.temas].forEach(id => { if (!validos.has(id)) sel.temas.delete(id); });
      for (const id of subs) if (resumenes[id]) resumenes[id].textContent = textoResumen(subarea(id));
      const clave = subs.join(",");
      if (clave === clavePintada) return;
      clavePintada = clave;
      listaTem.textContent = "";
      for (const k in resumenes) delete resumenes[k];
      if (!subs.length) { listaTem.appendChild(h("p", { class: "soft small" }, "Marca al menos una subárea para ver sus temas.")); return; }
      listaTem.appendChild(h("p", { class: "soft small" }, "Abre una subárea y marca los temas que quieras: si marcas alguno, solo entran los temas marcados. Sin marcar ninguno, entran todos los temas de las subáreas marcadas y la sesión se reparte entre ellos."));
      const hechos = temasPracticados();
      for (const id of subs) {
        const s = subarea(id);
        const resumen = h("summary", {}, textoResumen(s));
        resumenes[id] = resumen;
        const det = h("details", { class: "temas-sub", open: temAbiertos.has(id) ? "" : null }, resumen);
        det.addEventListener("toggle", () => { det.open ? temAbiertos.add(id) : temAbiertos.delete(id); });
        for (const t of GUIA.temas(id)) {
          const ej = banco().filter(e => e.fuente === t.id);
          const porTipo = TIPOS.filter(x => !["tarjetas", "recuerda"].includes(x.id))
            .map(x => [x.nombre, ej.filter(e => e.tipo === x.id).length]).filter(([, n]) => n).map(([nom, n]) => n + " " + nom.toLowerCase()).join(", ");
          const c = h("input", { type: "checkbox", value: t.id });
          c.checked = sel.temas.has(t.id);
          c.addEventListener("change", () => { c.checked ? sel.temas.add(t.id) : sel.temas.delete(t.id); sync(); });
          det.appendChild(h("label", { class: "check" }, c, h("span", {}, t.id + " " + t.tema,
            h("span", { class: "soft small" }, " · " + (porTipo || "sin ejercicios") + (hechos.has(t.id) ? " · practicado" : " · sin practicar")))));
        }
        listaTem.appendChild(det);
      }
      listaTem.appendChild(h("button", { class: "btn ghost", type: "button", onclick: () => { sel.temas.clear(); clavePintada = null; sync(); } }, "Quitar los temas elegidos"));
    }

    // Cantidad: atajos o cualquier número de 1 a 50.
    const MAX_CANT = 50;
    const fsCant = seg("cantidad", "Cantidad", [["5", "5"], ["10", "10"], ["20", "20"], ["todas", "Todas"]], "cantidad");
    const radiosCant = [...fsCant.querySelectorAll("input[type=radio]")];
    const otraCant = h("input", { type: "number", min: "1", max: String(MAX_CANT), step: "1", inputmode: "numeric",
      placeholder: "Otra cantidad (1 a " + MAX_CANT + ")", "aria-label": "Otra cantidad, de 1 a " + MAX_CANT, style: "margin-top:8px",
      value: radiosCant.some(r => r.value === String(sel.cantidad)) ? "" : String(sel.cantidad) });
    otraCant.addEventListener("input", () => {
      const v = Number(otraCant.value);
      if (Number.isInteger(v) && v >= 1 && v <= MAX_CANT) { sel.cantidad = String(v); radiosCant.forEach(r => { r.checked = false; }); sync(); }
    });
    radiosCant.forEach(r => r.addEventListener("change", () => { otraCant.value = ""; }));
    fsCant.appendChild(otraCant);
    append(form, [fsA, fsTem, fsT,
      fsCant,
      seg("orden", "Orden", [["subarea", "Por subárea"], ["mezclado", "Mezclado"]], "orden"),
      seg("filtro", "Filtro", [["todas", "Todas"], ["novistas", "No vistas"], ["errores", "Solo errores"], ["temasnuevos", "Temas sin practicar"]], "filtro"),
      seg("dificultad", "Dificultad", [["todas", "Todas"], ["2", "Medias y difíciles"], ["3", "Solo difíciles"]], "dificultad"),
      seg("origen", "Origen del tema", [["todos", "Todos"], ["guia", "Solo los que cita la guía"]], "origen"),
      h("div", { class: "card" }, info, btn, btnGen)]);
    root.appendChild(form);
    // Atajo arriba: empezar sin bajar
    root.insertBefore(h("button", { class: "btn primary block", type: "button", onclick: empezar }, icon("play"), "Empezar con esta combinación"), form);

    function sync() {
      for (const a of TEMARIO) { const ids = a.subareas.map(s => s.id); const n = ids.filter(id => sel.subareas.has(id)).length; a._chk.checked = n === ids.length; a._chk.indeterminate = n > 0 && n < ids.length; }
      for (const id in checksSub) checksSub[id].checked = sel.subareas.has(id);
      for (const id in checksTipo) checksTipo[id].checked = sel.tipos.has(id);
      pintarTemas();
      const { hay, pedidos, faltan } = disponibles();
      if (!hay) info.textContent = "No hay ejercicios con esta combinación." + (conGen ? " Puedes generarlos con Claude." : " Prueba otro filtro o tipo, o genera ejercicios en claude.ai (pestaña Generador).");
      else if (faltan) info.textContent = "Hay " + hay + " de los " + pedidos + " que pediste con esta combinación." + (conGen ? " Puedes generar los que faltan con Claude." : " Para tener más, genéralos en claude.ai (pestaña Generador).");
      else info.textContent = Math.min(hay, pedidos || hay) + " ejercicios con esta combinación.";
      btn.disabled = !hay;
      if (btnGen) {
        btnGen.hidden = !!hay && !faltan;
        txtGen.textContent = faltan ? "Generar los " + Math.min(faltan, MAX_GEN) + " que faltan con Claude" : "Generar con Claude";
      }
    }
    // Cuántos hay con esta combinación sin tope, cuántos se pidieron y cuántos faltan.
    function disponibles() {
      const hay = armarCola(Object.assign(combinacion(), { cantidad: "todas" })).length;
      const pedidos = sel.cantidad === "todas" ? null : Number(sel.cantidad);
      return { hay, pedidos, faltan: pedidos && hay < pedidos ? pedidos - hay : 0 };
    }
    function combinacion() { return { subareas: [...sel.subareas], tipos: [...sel.tipos], temas: [...sel.temas], cantidad: sel.cantidad, orden: sel.orden, filtro: sel.filtro, dificultad: sel.dificultad, origen: sel.origen }; }
    function empezar() {
      const comb = combinacion();
      S().ultimaCombinacion = comb; save();
      const { hay, pedidos, faltan } = disponibles();
      iniciarSesion({ tipo: "practica", titulo: "Práctica a la medida", cola: armarCola(comb),
        aviso: faltan ? "Solo hay " + hay + " de los " + pedidos + " ejercicios que pediste con esta combinación." : null });
    }
    sync();
  }

  // ---------- Pantalla: Mis errores ----------
  function pantallaErrores(root) {
    root.appendChild(head("Mis errores", null));
    const ids = Object.keys(S().errores).filter(id => porId(id));
    if (!ids.length) {
      root.appendChild(h("div", { class: "card empty" }, icon("check"), h("h2", {}, "Bandeja vacía"),
        h("p", {}, "Cuando falles un ejercicio aparecerá aquí hasta que lo aciertes dos veces."),
        h("a", { class: "btn primary", href: "#inicio" }, "Ir a practicar")));
      return;
    }
    root.appendChild(h("section", { class: "card" },
      h("p", {}, "Tienes " + ids.length + (ids.length === 1 ? " ejercicio" : " ejercicios") + " por repasar. Cada uno sale de aquí cuando lo aciertas dos veces."),
      h("button", { class: "btn primary block", type: "button", onclick: () => iniciarSesion({ tipo: "errores", titulo: "Repaso de mis errores",
        cola: barajar(ids).map(id => ({ id })) }) }, icon("play"), "Repasar mis errores")));
    const porSub = {};
    ids.forEach(id => { const e = porId(id); (porSub[e.subarea] = porSub[e.subarea] || []).push(e); });
    for (const sid of Object.keys(porSub).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))) {
      const s = subarea(sid);
      root.appendChild(h("section", { class: "card area a" + (s ? s.area.id : "") },
        h("h2", {}, s ? s.id + " " + s.nombre : sid),
        h("ul", { class: "list" }, porSub[sid].map(e => h("li", {},
          h("strong", {}, e.concepto || nombreTipo(e.tipo)),
          h("span", { class: "soft small" }, e.enunciado),
          h("span", { class: "small num" }, "Aciertos de repaso: " + S().errores[e.id].ok + " de 2"))))));
    }
  }

  // ---------- Pantalla: Más ----------
  function pantallaMas(root) {
    root.appendChild(head("Más", null));
    if (typeof Sync !== "undefined") Sync.tarjetaQR(root);
    const enlaces = h("section", { class: "card stack" }, h("h2", {}, "Herramientas"));
    const add = (href, ic, txt, desc) => enlaces.appendChild(h("a", { class: "btn block", href, style: "justify-content:flex-start;text-align:left" }, icon(ic), h("span", { class: "stack", style: "gap:0" }, txt, desc ? h("span", { class: "soft small", style: "font-weight:400" }, desc) : null)));
    if (extraScreens.simulacro) add("#simulacro", "timer", "Simulacro", "30, 72 o 143 preguntas con cronómetro, en la proporción real");
    if (extraScreens.repaso) add("#repaso", "printer", "Hoja de repaso final", "Conceptos de tus errores, imprimible");
    if (extraScreens.lenguaje) add("#lenguaje", "book", "Lenguaje y comunicación", "Estrategias y preguntas de redacción");
    add("#resultados", "check", "Resultados de la última sesión");
    root.appendChild(enlaces);

    const file = h("input", { type: "file", accept: "application/json,.json", hidden: true });
    file.addEventListener("change", async () => {
      const f = file.files[0]; if (!f) return;
      const ok = await Storage.importar(f);
      invalidarBanco();
      toast(ok ? "Progreso importado." : "Ese archivo no parece un progreso.json de EGEL Quest.");
      if (ok && typeof Sync !== "undefined") Sync.sincronizar();
      render();
    });
    if (typeof Sync !== "undefined") Sync.tarjeta(root);
    root.appendChild(h("section", { class: "card stack" },
      h("h2", {}, "Respaldo de tu progreso"),
      h("p", { class: "soft" }, "Respaldo en archivo. Sirve para guardar una copia o para pasar el progreso cuando no hay Docker."),
      h("button", { class: "btn block", type: "button", onclick: () => toast(Storage.exportar() ? "Descargando progreso.json" : "No se pudo exportar.") }, icon("download"), "Exportar progreso.json"),
      h("button", { class: "btn block", type: "button", onclick: () => file.click() }, icon("upload"), "Importar progreso.json"),
      file));
  }

  // ---------- Router ----------
  const SCREENS = { inicio: pantallaInicio, medida: pantallaMedida, sesion: pantallaSesion, resultados: pantallaResultados, errores: pantallaErrores, mas: pantallaMas };
  function parse() {
    const raw = location.hash.slice(1) || "inicio";
    const [name, qs] = raw.split("?");
    const params = {}; (qs || "").split("&").filter(Boolean).forEach(p => { const [k, v] = p.split("="); params[k] = decodeURIComponent(v || ""); });
    return { name, params };
  }
  function go(name, params) {
    const qs = params ? "?" + Object.entries(params).map(([k, v]) => k + "=" + encodeURIComponent(v)).join("&") : "";
    const nuevo = "#" + name + qs;
    if (location.hash === nuevo) render(); else location.hash = nuevo;
  }
  function render() {
    const { name, params } = parse();
    const root = main(); root.textContent = "";
    const fn = SCREENS[name] || (extraScreens[name] && extraScreens[name].render);
    try { (fn || pantallaInicio)(root, params); }
    catch (e) { console.warn(e); root.appendChild(h("div", { class: "card" }, h("p", {}, "Algo falló al mostrar esta pantalla."), h("a", { class: "btn", href: "#inicio" }, "Volver al inicio"))); }
    // Navegación inferior
    const tab = { inicio: "inicio", medida: "medida", errores: "errores", tarjetas: "tarjetas", generador: "generador", mas: "mas" }[name] || (["simulacro", "repaso", "lenguaje", "resultados"].includes(name) ? "mas" : "");
    document.querySelectorAll(".bottomnav a").forEach(a => a.setAttribute("aria-current", a.dataset.tab === tab ? "page" : "false"));
    badgeErrores();
    if (typeof Game !== "undefined") Game.chip();
  }
  function badgeErrores() {
    const nErr = Object.keys(S().errores).filter(id => porId(id)).length;
    const b = document.getElementById("badge-errores"); if (b) { b.textContent = nErr; b.hidden = !nErr; }
  }
  function registrarPantalla(name, def) { extraScreens[name] = def; }

  function init() {
    Storage.load();
    if (typeof Sync !== "undefined") Sync.init();
    window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
    render();
    if (typeof Extras !== "undefined") Extras.init();
    if (typeof Generador !== "undefined") Generador.init();
  }

  return { init, render, go, toast, head, bar, badgeErrores, banco, porId, invalidarBanco, statsSub, statsArea, dominioGlobal, estado, subarea, areaDe,
    nombreTipo, iniciarSesion, armarCola, registrarPantalla, pct, hoy, hace };
})();

document.addEventListener("DOMContentLoaded", App.init);
