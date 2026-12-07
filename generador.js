// Generador de ejercicios con Claude: pestaña "Generador" de la barra inferior.
// Genera solo si window.claude ofrece "sample" (artefacto de claude.ai). Fuera de claude.ai
// (Docker o doble clic) la pestaña sigue visible: explica paso a paso cómo abrirla en claude.ai
// y deja practicar lo ya generado.
// Todo texto de Claude entra con textContent (helper h), nunca con innerHTML.
const Generador = (() => {
  const S = () => Storage.get();
  let sample = null;
  let ocupado = false;
  // Varias áreas y subáreas; "otra" = tema propio (Claude elige la subárea entre las áreas marcadas).
  // temas: ids de data/guia.js elegidos en Práctica a la medida (vacío = todos los de cada subárea).
  const paso = { tipo: null, areas: [], subs: [], temas: [], otra: false, tema: "", cantidad: null, instr: "" };
  const MAX = 30;  // ejercicios por vez
  const LOTE = 5;  // se piden a Claude de 5 en 5 para que cada respuesta salga completa
  let avance = 0;  // cuántos van mientras genera
  let mensaje = null;
  let revisado = false; // ya se sabe si hay Claude

  async function init() {
    try { sample = (await (window.claude && window.claude.use ? window.claude.use("sample") : null)) || null; }
    catch (e) { sample = null; }
    revisado = true;
    if (/^#(medida|generador)/.test(location.hash || "")) App.render();
  }

  function textoError(code, accion) {
    if (code === "rate_limited") return "Se alcanzó el límite de uso por ahora. Espera un minuto y vuelve a tocar " + accion + ".";
    if (code === "not_granted") return "No hay permiso para usar Claude en esta página.";
    return "No se pudo generar esta vez. Revisa tu conexión y vuelve a tocar " + accion + " cuando quieras.";
  }
  const visible = () => !!sample;

  // Desde Práctica a la medida sin ejercicios: abre la pestaña con esos filtros ya elegidos.
  function preseleccionar({ tipos = [], subareas = [], temas = [], cantidad = null }) {
    const favs = S().favoritos;
    const validos = tipos.filter(t => TIPOS.some(x => x.id === t));
    paso.tipo = validos.find(t => favs.includes(t)) || validos[0] || null;
    paso.subs = subareas.filter(id => areaDe(id));
    paso.areas = [...new Set(paso.subs.map(id => areaDe(id).id))];
    paso.temas = temas.filter(id => GUIA.tema(id) && paso.subs.includes(subDeTema(id)));
    paso.otra = false;
    if (Number.isInteger(cantidad) && cantidad >= 1 && cantidad <= MAX) paso.cantidad = cantidad;
    mensaje = null;
    App.go("generador");
  }

  // ---------- Esquemas mínimos por tipo ----------
  // Cada elemento trae "fuente": el id de un tema de data/guia.js (por ejemplo "2.2.c").
  const ESQUEMAS = {
    opcion: '{"fuente":"id de tema","formato":"directo|completamiento|ordenamiento","caso":"...","enunciado":"...","opciones":["...","...","..."],"correcta":0,"explicacion":"...","porQueNo":["","por qué falla B","por qué falla C"],"concepto":"..."}',
    ordenar: '{"fuente":"id de tema","enunciado":"Ordena ...","pasos":["paso 1","paso 2","paso 3","paso 4"],"explicacion":"...","concepto":"..."}',
    relacionar: '{"fuente":"id de tema","enunciado":"Relaciona ...","pares":[["concepto","descripción"],["...","..."],["...","..."],["...","..."]],"explicacion":"...","concepto":"..."}',
    error: '{"fuente":"id de tema","enunciado":"... ¿Qué línea está mal?","lineas":["...","...","...","..."],"error":2,"correccion":"línea corregida","explicacion":"...","concepto":"..."}',
    tarjetas: '{"fuente":"id de tema","frente":"pregunta corta","reverso":"respuesta de máximo 2 líneas"}'
  };
  const FORMATOS = ["directo", "completamiento", "ordenamiento"];
  const MAX_LINEAS_TEMAS = 10;
  const tipoReal = (t) => (t === "recuerda" ? "opcion" : t);

  const areaDe = (subId) => TEMARIO.find(a => a.subareas.some(x => x.id === subId));
  const subDe = (subId) => { const a = areaDe(subId); return a && a.subareas.find(x => x.id === subId); };
  const porId = (areas) => areas.slice().sort((a, b) => a.id - b.id);
  const subsDeAreas = () => porId(TEMARIO).filter(a => paso.areas.includes(a.id)).flatMap(a => a.subareas.map(x => x.id));
  const subDeTema = (id) => String(id).split(".").slice(0, 2).join(".");
  // Temas candidatos de una subárea: los elegidos en A la medida o, si no hay, todos los de la guía.
  function candidatos(subId) {
    const propios = paso.temas.filter(id => subDeTema(id) === subId);
    return propios.length ? propios : GUIA.temas(subId).map(t => t.id);
  }
  // Cuántos ejercicios (o tarjetas) de este tipo tiene ya cada tema en el banco.
  function cuentaPorTema(t) {
    const lista = t === "tarjetas" ? (typeof Tarjetas !== "undefined" ? Tarjetas.todas() : []) : App.banco().filter(e => e.tipo === t);
    const c = {}; lista.forEach(e => { if (e.fuente) c[e.fuente] = (c[e.fuente] || 0) + 1; });
    return c;
  }
  // Reparte la cantidad entre las subáreas elegidas (y el tema propio), en orden al azar, y a cada
  // ejercicio le asigna un tema concreto: el que menos ejercicios de este tipo tiene en ese momento.
  // Devuelve ids de tema ("2.2.h") u "otra".
  function plan() {
    const destinos = barajar(subsDeAreas().filter(id => paso.subs.includes(id)).concat(paso.otra && paso.tema.trim() ? ["otra"] : []));
    const cuenta = cuentaPorTema(tipoReal(paso.tipo));
    return Array.from({ length: paso.cantidad }, (_, i) => {
      const d = destinos[i % destinos.length];
      if (d === "otra") return d;
      const ids = barajar(candidatos(d));
      const elegido = ids.reduce((m, id) => ((cuenta[id] || 0) < (cuenta[m] || 0) ? id : m), ids[0]);
      cuenta[elegido] = (cuenta[elegido] || 0) + 1;
      return elegido;
    });
  }
  // ---------- Lo mínimo de data/guia.js para el prompt ----------
  // Subáreas cuyos temas van en el prompt: las del lote y, con "Otro tema", las de las áreas marcadas.
  function subsDelPrompt(lote) {
    const propias = [...new Set(lote.filter(d => d !== "otra").map(subDeTema))];
    const extra = lote.includes("otra") ? subsDeAreas().filter(id => !propias.includes(id)) : [];
    return propias.concat(extra).slice(0, MAX_LINEAS_TEMAS); // una línea por subárea, máximo 10 líneas
  }
  // Temas válidos para "fuente" en este lote (exactamente los que viajaron en el prompt).
  function temasDelPrompt(lote) {
    const ids = new Set();
    subsDelPrompt(lote).forEach(id => GUIA.temas(id).forEach(x => ids.add(x.id)));
    return ids;
  }
  function ejemploOficial(t, areas) {
    const of = GUIA.ejemplosOficiales.filter(e => e.seccion === "disciplinar");
    if (t === "ordenar") return of.find(e => e.formato === "ordenamiento");
    if (t !== "opcion") return null;
    return of.find(e => areas.includes(Number(e.subarea[0]))) || of[0];
  }
  function armarPrompt(lote) {
    const t = tipoReal(paso.tipo);
    const cuenta = {};
    lote.forEach(d => { cuenta[d] = (cuenta[d] || 0) + 1; });
    const lineas = ["Genera " + lote.length + " ejercicio(s) de práctica para el EGEL Plus ISOFT (Ceneval), tipo " + t + ", repartidos así:"];
    for (const [d, n] of Object.entries(cuenta)) {
      if (d === "otra") lineas.push("- " + n + " sobre: " + paso.tema.trim() + " (usa el tema más cercano de la lista)");
      else lineas.push("- " + n + " del tema " + d + " " + GUIA.tema(d).tema + " (subárea " + subDeTema(d) + " " + subDe(subDeTema(d)).nombre + ")");
    }
    lineas.push("Temas (fuente = uno de estos ids):");
    subsDelPrompt(lote).forEach(id => lineas.push(id + ": " + GUIA.temas(id).map(x => x.id + " " + x.tema).join("; ")));
    const areas = [...new Set(subsDelPrompt(lote).map(id => Number(id[0])))].sort();
    areas.forEach(a => lineas.push("Descriptor del área " + a + ": " + GUIA.descriptores[a].resumen));
    const ej = ejemploOficial(t, areas);
    if (ej) lineas.push("Estilo de la guía oficial (" + ej.formato + "): " + ej.caso + " " + ej.enunciado + " " + ej.opciones.map((o, i) => "ABC"[i] + ") " + o).join(" "));
    if (paso.instr.trim()) lineas.push("Instrucción: " + paso.instr.trim());
    lineas.push("Esquema de cada elemento: " + ESQUEMAS[t]);
    const reglas = ["español de México", "caso aplicado breve con una organización concreta, como en la guía", "fuente = id exacto del tema asignado (para un tema propio, el más cercano de la lista)"];
    if (t === "opcion") reglas.push("3 opciones y una sola correcta (correcta = índice 0-2), porQueNo vacío en la correcta, mezcla los formatos directo, completamiento y ordenamiento");
    if (t === "relacionar") reglas.push("4 pares de conceptos que se confunden");
    if (t === "error") reglas.push("un solo error claro; error = índice de la línea");
    if (t !== "tarjetas") reglas.push("explicacion de máx. 40 palabras");
    reglas.push("responde solo con un arreglo JSON");
    lineas.push("Reglas: " + reglas.join("; ") + ".");
    return lineas.join("\n");
  }

  // ---------- Validación contra el esquema ----------
  const txt = (x) => typeof x === "string" && x.trim().length > 0;
  // temas: ids de tema válidos para este lote; sin "fuente" válida, se descarta.
  function validar(o, t, temas) {
    if (!o || typeof o !== "object") return false;
    if (!txt(o.fuente) || !temas.has(o.fuente.trim()) || !GUIA.tema(o.fuente.trim())) return false;
    if (t === "tarjetas") return txt(o.frente) && txt(o.reverso);
    if (!txt(o.enunciado) || !txt(o.explicacion) || !txt(o.concepto)) return false;
    if (t === "opcion") {
      if (!Array.isArray(o.opciones) || o.opciones.length !== 3 || !o.opciones.every(txt)) return false;
      if (![0, 1, 2].includes(o.correcta)) return false;
      if (new Set(o.opciones.map(x => x.trim().toLowerCase())).size !== 3) return false;
      if (!Array.isArray(o.porQueNo) || o.porQueNo.length !== 3) return false;
      if (!o.porQueNo.every((r, i) => i === o.correcta || txt(r))) return false;
      return true;
    }
    if (t === "ordenar") return Array.isArray(o.pasos) && o.pasos.length >= 3 && o.pasos.length <= 8 && o.pasos.every(txt) && new Set(o.pasos).size === o.pasos.length;
    if (t === "relacionar") return Array.isArray(o.pares) && o.pares.length === 4 && o.pares.every(p => Array.isArray(p) && p.length === 2 && p.every(txt)) && new Set(o.pares.map(p => p[0])).size === 4 && new Set(o.pares.map(p => p[1])).size === 4;
    if (t === "error") return Array.isArray(o.lineas) && o.lineas.length >= 2 && o.lineas.every(txt) && Number.isInteger(o.error) && o.error >= 0 && o.error < o.lineas.length && txt(o.correccion);
    return false;
  }
  // Copia solo los campos del esquema (nada extra de la respuesta).
  function limpiar(o, t) {
    const campos = { opcion: ["caso", "enunciado", "opciones", "correcta", "explicacion", "porQueNo", "concepto"], ordenar: ["enunciado", "pasos", "explicacion", "concepto"],
      relacionar: ["enunciado", "pares", "explicacion", "concepto"], error: ["enunciado", "lineas", "error", "correccion", "explicacion", "concepto"], tarjetas: ["frente", "reverso"] }[t];
    const r = { fuente: o.fuente.trim() }; campos.forEach(k => { if (o[k] !== undefined) r[k] = o[k]; });
    if (t === "opcion") { r.porQueNo = r.porQueNo.map((x, i) => (i === r.correcta ? "" : x)); r.formato = FORMATOS.includes(o.formato) ? o.formato : "directo"; if (!txt(r.caso)) delete r.caso; }
    return r;
  }
  function comoArreglo(v) {
    if (Array.isArray(v)) return v;
    if (v && typeof v === "object") { const arr = Object.values(v).find(Array.isArray); if (arr) return arr; if (v.enunciado || v.frente) return [v]; }
    return [];
  }

  function contarHoy(n) {
    const g = S().generadosHoy || (S().generadosHoy = { fecha: "", n: 0 });
    if (g.fecha !== App.hoy()) { g.fecha = App.hoy(); g.n = 0; }
    g.n += n;
  }
  function hoyN() { const g = S().generadosHoy; return g && g.fecha === App.hoy() ? g.n : 0; }

  async function generar() {
    if (ocupado || !sample || !listo()) return;
    ocupado = true; mensaje = null; avance = 0; enPantalla();
    const t = tipoReal(paso.tipo);
    const nuevos = [];
    let descartados = 0, fallo = null;
    const todo = plan();
    const sello = Date.now().toString(36);
    for (let k = 0; k * LOTE < todo.length; k++) {
      const lote = todo.slice(k * LOTE, (k + 1) * LOTE);
      try {
        const resp = await sample.json(armarPrompt(lote), { modelTier: "quick" });
        const lista = comoArreglo(resp).slice(0, lote.length);
        const temas = temasDelPrompt(lote);
        const validos = lista.filter(o => validar(o, t, temas));
        descartados += lista.length - validos.length;
        validos.forEach((o, i) => {
          const limpio = limpiar(o, t);
          const sub = limpio.fuente.split(".").slice(0, 2).join("."); // la subárea sale del tema
          const id = "g-" + sub + "-" + sello + "-" + k + "-" + i;
          if (t === "tarjetas") S().tarjetasExtra[id] = Object.assign({ id, subarea: sub, generado: true }, limpio);
          else S().generados.push(Object.assign({ id, area: areaDe(sub).id, subarea: sub, tipo: t, generado: true }, limpio));
          nuevos.push(id);
        });
        contarHoy(validos.length);
        Storage.save(); App.invalidarBanco();
      } catch (e) {
        fallo = textoError(e && e.code, "Generar y practicar");
        break; // sin reintentos: se queda con lo que ya llegó
      }
      avance = nuevos.length; enPantalla();
    }
    ocupado = false;
    let aviso = descartados && nuevos.length ? "Descarté " + descartados + " que no cumplían el formato o no traían un tema válido de la guía." : null;
    if (fallo && nuevos.length) aviso = (aviso ? aviso + " " : "") + "Se generaron " + nuevos.length + " de " + todo.length + ". " + fallo;
    mensaje = nuevos.length
      ? { ok: true, txt: "Listo: " + nuevos.length + (nuevos.length === 1 ? " ejercicio nuevo" : " ejercicios nuevos") + " en tu banco." + (aviso ? " " + aviso : "") }
      : { ok: false, txt: fallo || "Claude respondió, pero ningún ejercicio cumplía el formato. Puedes intentar de nuevo cuando quieras." };
    // Arranca la práctica con lo nuevo solo si sigue en la pestaña (si se fue, queda en su banco).
    if (!location.hash.startsWith("#generador")) return;
    if (nuevos.length && t === "tarjetas" && typeof Tarjetas !== "undefined") {
      location.hash = "#tarjetas";
      Tarjetas.iniciar("Tarjetas generadas", nuevos);
    } else if (nuevos.length) {
      const modo = paso.tipo === "recuerda" ? "recuerda" : undefined;
      App.iniciarSesion({ tipo: "practica", titulo: "Ejercicios generados", cola: barajar(nuevos).map(id => ({ id, modo })), aviso });
    } else App.render();
  }
  const enPantalla = () => { if (location.hash.startsWith("#generador")) App.render(); };

  // ---------- Pantalla ----------
  const ESTILO = "min-height:56px;padding-right:12px";
  const ESTILO_SEL = "border-color:var(--accent);background:var(--accent-soft);" + ESTILO;
  // Botón de opción; con marca ✓ cuando está elegido (no solo color).
  function opcion(activo, etiqueta, sub, alTocar, multi) {
    return h("button", { class: "type", type: "button", "aria-pressed": activo ? "true" : "false", style: activo ? ESTILO_SEL : ESTILO,
      onclick: () => { alTocar(); App.render(); } },
      h("strong", {}, multi && activo ? "✓ " : "", etiqueta), sub ? h("span", { class: "soft" }, sub) : null);
  }
  function alternar(arr, v) { const i = arr.indexOf(v); if (i < 0) arr.push(v); else arr.splice(i, 1); }
  function pantalla(root) {
    if (!sample) return pantallaSinClaude(root);
    root.appendChild(App.head("Generador con Claude", null));
    root.appendChild(h("p", { class: "soft" }, "Elige con botones y Claude crea ejercicios nuevos; al terminar empiezas a practicarlos. Lo generado no pasó por revisión: usa Verificar o Reportar si algo no te convence."));
    root.appendChild(h("p", { class: "small num" }, h("strong", {}, "Generados hoy: " + hoyN())));
    let gen = null;
    const actualizar = () => { if (gen) gen.disabled = ocupado || !listo(); };
    const favs = S().favoritos;
    const tipos = TIPOS.slice().sort((a, b) => (favs.includes(b.id) ? 1 : 0) - (favs.includes(a.id) ? 1 : 0));
    root.appendChild(h("fieldset", { class: "card" }, h("legend", {}, "1. Tipo de ejercicio"),
      h("div", { class: "types" }, tipos.map(t => opcion(paso.tipo === t.id, t.nombre, favs.includes(t.id) ? "★ favorito" : null, () => { paso.tipo = t.id; })))));
    if (!paso.tipo) return mostrarMensaje(root);

    root.appendChild(h("fieldset", { class: "card" }, h("legend", {}, "2. Áreas (una o varias)"),
      h("div", { class: "types" }, porId(TEMARIO).map(a => opcion(paso.areas.includes(a.id), a.id + " " + a.corto, null, () => {
        alternar(paso.areas, a.id);
        if (!paso.areas.includes(a.id)) paso.subs = paso.subs.filter(id => areaDe(id).id !== a.id);
      }, true)))));
    if (!paso.areas.length) return mostrarMensaje(root);

    const bloques = porId(TEMARIO.filter(a => paso.areas.includes(a.id))).map(a => {
      const ids = a.subareas.map(x => x.id);
      const todas = ids.every(id => paso.subs.includes(id));
      return h("div", { class: "stack", style: "gap:8px;margin-top:8px" },
        h("div", { class: "row", style: "justify-content:space-between" }, h("strong", {}, a.id + " " + a.corto),
          h("button", { class: "btn ghost", type: "button", onclick: () => {
            paso.subs = todas ? paso.subs.filter(id => !ids.includes(id)) : [...new Set(paso.subs.concat(ids))]; App.render(); } },
            todas ? "Quitar todas" : "Elegir todas")),
        h("div", { class: "types" }, a.subareas.map(x => opcion(paso.subs.includes(x.id), x.id + " " + x.nombre, null, () => alternar(paso.subs, x.id), true))));
    });
    let campo = null;
    if (paso.otra) {
      const inp = h("input", { type: "text", maxlength: "60", placeholder: "Por ejemplo: árboles B, OAuth", "aria-label": "Tema propio", value: paso.tema });
      inp.addEventListener("input", () => { paso.tema = inp.value; actualizar(); });
      campo = h("div", { style: "margin-top:8px" }, inp);
    }
    paso.temas = paso.temas.filter(id => paso.subs.includes(subDeTema(id)));
    const notaTemas = paso.temas.length
      ? h("div", { class: "stack", style: "gap:6px;margin-top:12px" },
          h("p", { class: "small" }, icon("book"), " Solo estos temas, elegidos en A la medida: " + paso.temas.map(id => id + " " + GUIA.tema(id).tema).join("; ") + "."),
          h("button", { class: "btn ghost", type: "button", onclick: () => { paso.temas = []; App.render(); } }, "Usar todos los temas"))
      : h("p", { class: "soft small", style: "margin-top:12px" }, "Cada ejercicio se pide para un tema concreto de la guía, empezando por los que tienen menos ejercicios de este tipo.");
    root.appendChild(h("fieldset", { class: "card" }, h("legend", {}, "3. Subáreas (una o varias)"), bloques, notaTemas,
      h("div", { class: "types", style: "margin-top:12px" }, opcion(paso.otra, "Otro tema", "Escribe un tema", () => { paso.otra = !paso.otra; }, true)), campo));
    if (!paso.subs.length && !paso.otra) return mostrarMensaje(root);

    const rapidos = [1, 3, 5, 10, 20];
    const CENTRO = ";align-items:center;justify-content:center;padding:8px 0;min-height:48px";
    const num = h("input", { type: "number", min: "1", max: String(MAX), step: "1", inputmode: "numeric", placeholder: "Otro número (1 a " + MAX + ")",
      "aria-label": "Cuántos ejercicios, de 1 a " + MAX, value: paso.cantidad && !rapidos.includes(paso.cantidad) ? String(paso.cantidad) : "" });
    const botonesCant = rapidos.map(n => opcion(paso.cantidad === n, String(n), null, () => { paso.cantidad = n; }));
    botonesCant.forEach(b => { b.style.cssText += CENTRO; });
    num.addEventListener("input", () => {
      const n = Number(num.value);
      paso.cantidad = Number.isInteger(n) && n >= 1 && n <= MAX ? n : null;
      botonesCant.forEach((b, i) => { const on = paso.cantidad === rapidos[i]; b.setAttribute("aria-pressed", on ? "true" : "false"); b.style.cssText = (on ? ESTILO_SEL : ESTILO) + CENTRO; });
      actualizar();
    });
    const nDestinos = paso.subs.length + (paso.otra ? 1 : 0);
    root.appendChild(h("fieldset", { class: "card stack" }, h("legend", {}, "4. ¿Cuántos?"),
      h("div", { class: "types", style: "grid-template-columns:repeat(5,1fr)" }, botonesCant), num,
      h("p", { class: "soft small" }, "Se reparten entre " + (nDestinos === 1 ? "la subárea elegida" : "las " + nDestinos + " opciones elegidas") +
        ". Claude los hace de " + LOTE + " en " + LOTE + ", así que muchos tardan un poco más.")));

    const ta = h("textarea", { maxlength: "200", placeholder: "Opcional: \"más difíciles\", \"con código en Java\", \"sobre lo que fallé\"", "aria-label": "Instrucción opcional, máximo 200 caracteres" });
    ta.value = paso.instr;
    const cuenta = h("span", { class: "soft small num" }, paso.instr.length + "/200");
    ta.addEventListener("input", () => { paso.instr = ta.value.slice(0, 200); cuenta.textContent = paso.instr.length + "/200"; });
    gen = h("button", { class: "btn primary block", type: "button", disabled: ocupado || !listo(), onclick: generar }, icon("sparkle"),
      ocupado ? "Generando… " + avance + " de " + (paso.cantidad || 0) : "Generar y practicar");
    root.appendChild(h("section", { class: "card" }, h("label", { class: "stack", style: "gap:6px" }, h("strong", {}, "5. Instrucción (opcional)"), ta), cuenta, gen));
    mostrarMensaje(root);
  }
  function mostrarMensaje(root) {
    if (mensaje) root.appendChild(h("p", { class: mensaje.ok ? "feedback ok" : "notice", role: "status" }, mensaje.ok ? h("span", { class: "verdict" }, icon("check"), mensaje.txt) : [icon("info"), mensaje.txt]));
  }
  // Sin Claude (Docker o doble clic): explica paso a paso cómo generar en claude.ai
  // y deja practicar lo ya generado.
  const ARTEFACTO = "https://claude.ai/artifact/CGURfBGRLjZZsFwwUyUEy8";
  function pantallaSinClaude(root) {
    root.appendChild(App.head("Generador con Claude", null));
    if (!revisado) { root.appendChild(h("p", { class: "soft", role: "status" }, "Buscando a Claude…")); return; }
    root.appendChild(h("p", { class: "notice" }, icon("info"),
      "Aquí Claude no está conectado: los ejercicios nuevos se generan abriendo la app en claude.ai. Sigue estos pasos:"));

    root.appendChild(h("section", { class: "card stack" },
      h("h2", {}, "Generar en claude.ai (sin costo extra)"),
      h("p", { class: "soft" }, "Usa tu suscripción de claude.ai. No necesitas instalar nada."),
      h("ol", { class: "steps" },
        h("li", {}, "En el navegador abre esta dirección: ", h("a", { href: ARTEFACTO, target: "_blank", rel: "noopener" }, ARTEFACTO)),
        h("li", {}, "Si te lo pide, entra con la cuenta de claude.ai con la que se creó esa página. Si es de otra persona, pídele que te la comparta."),
        h("li", {}, "Ahí se abre esta misma app. Toca la pestaña ✨ Generador de la barra de abajo."),
        h("li", {}, "Elige tipo, una o varias áreas y subáreas, y cuántos quieres; toca Generar y practicar."),
        h("li", {}, "La primera vez Claude te pide permiso para usar tu cuenta: acéptalo.")),
      h("p", { class: "soft small" }, "Ojo: lo que generes y contestes ahí se queda en claude.ai. No se comparte con la app de la Mac ni con el iPhone.")));

    root.appendChild(h("p", { class: "soft" }, "Lo que ya generaste se guarda en tu banco y se practica igual aquí, en Práctica a la medida y en las misiones."));
    const rep = new Set(S().reportados || []);
    const ej = (S().generados || []).filter(g => !rep.has(g.id));
    root.appendChild(ej.length
      ? h("button", { class: "btn primary block", type: "button", onclick: () => App.iniciarSesion({ tipo: "practica", titulo: "Ejercicios generados", cola: barajar(ej).map(g => ({ id: g.id })) }) },
        icon("play"), "Practicar lo generado (" + ej.length + ")")
      : h("p", { class: "soft small" }, "Todavía no tienes ejercicios generados."));
  }
  function listo() {
    return !!(paso.tipo && paso.areas.length && Number.isInteger(paso.cantidad) && paso.cantidad >= 1 && paso.cantidad <= MAX &&
      (paso.subs.length || paso.otra) && (!paso.otra || paso.tema.trim()));
  }

  // ---------- Reportar y Verificar (en cada ejercicio generado) ----------
  function reportar(ej) {
    S().reportados.push(ej.id);
    S().generados = S().generados.filter(g => g.id !== ej.id);
    delete S().errores[ej.id];
    delete S().tarjetasExtra["e-" + ej.id];
    Storage.save(); App.invalidarBanco();
    App.toast("Reportado: lo quité de tu banco.");
  }
  async function verificar(ej, salida, boton) {
    if (!sample) return;
    boton.disabled = true; boton.textContent = "Verificando…";
    let pregunta, esperado, leer;
    if (ej.tipo === "opcion") {
      pregunta = (ej.caso ? ej.caso + "\n" : "") + ej.enunciado + "\n" + ej.opciones.map((o, i) => i + ") " + o).join("\n") + '\nResponde solo JSON {"respuesta": índice 0-2}.';
      esperado = ej.correcta; leer = v => v && v.respuesta;
    } else if (ej.tipo === "error") {
      pregunta = ej.enunciado + "\n" + ej.lineas.map((l, i) => i + ") " + l).join("\n") + '\nResponde solo JSON {"respuesta": índice de la línea con el error}.';
      esperado = ej.error; leer = v => v && v.respuesta;
    } else if (ej.tipo === "ordenar") {
      const rev = barajar(ej.pasos.map((_, i) => i));
      pregunta = ej.enunciado + "\n" + rev.map((idx, k) => k + ") " + ej.pasos[idx]).join("\n") + '\nResponde solo JSON {"respuesta": [índices en el orden correcto]}.';
      esperado = JSON.stringify(ej.pasos.map((_, i) => rev.indexOf(i))); leer = v => v && JSON.stringify(v.respuesta);
    } else {
      const rev = barajar(ej.pares.map((_, i) => i));
      pregunta = ej.enunciado + "\nConceptos:\n" + ej.pares.map((p, i) => i + ") " + p[0]).join("\n") + "\nDescripciones:\n" + rev.map((idx, k) => k + ") " + ej.pares[idx][1]).join("\n") +
        '\nResponde solo JSON {"respuesta": [para cada descripción en orden, el índice de su concepto]}.';
      esperado = JSON.stringify(rev); leer = v => v && JSON.stringify(v.respuesta);
    }
    try {
      const v = await sample.json("Resuelve este ejercicio del EGEL Plus ISOFT. " + pregunta, { modelTier: "quick" });
      const coincide = leer(v) === esperado;
      salida.textContent = "";
      append(salida, [coincide ? icon("check") : icon("x"), coincide ? " Claude respondió sin ver la clave y coincide." : " Claude respondió otra cosa sin ver la clave. Revisa la explicación; si no te convence, repórtalo."]);
      salida.className = "small " + (coincide ? "feedback ok" : "feedback bad");
      boton.textContent = "Verificado";
    } catch (e) {
      salida.textContent = textoError(e && e.code, "Verificar");
      salida.className = "notice small";
      boton.disabled = false; boton.textContent = "Verificar";
    }
  }
  function acciones(ej, cont) {
    if (!ej.generado) return;
    const salida = h("p", { role: "status" });
    const bVer = h("button", { class: "btn", type: "button", disabled: !sample, onclick: () => verificar(ej, salida, bVer) }, icon("check"), "Verificar");
    const bRep = h("button", { class: "btn", type: "button", onclick: () => { reportar(ej); bRep.disabled = true; bVer.disabled = true; bRep.textContent = "Reportado"; } }, icon("flag"), "Reportar");
    cont.appendChild(h("div", { class: "card stack" },
      h("span", { class: "tag ai" }, icon("sparkle"), "Generado por IA"),
      h("div", { class: "grid2" }, bVer, bRep), salida));
  }

  App.registrarPantalla("generador", { render: pantalla, visible });
  return { init, acciones, visible, preseleccionar };
})();
