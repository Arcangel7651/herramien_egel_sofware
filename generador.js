// Generador de ejercicios con Claude: pestaña "Generador" de la barra inferior.
// Genera de dos formas:
//  1. Artefacto de claude.ai: window.claude ofrece "sample".
//  2. Docker con ANTHROPIC_API_KEY en el archivo .env: nginx reenvía claude/mensajes a la API
//     de Anthropic y la clave nunca llega al navegador.
// Sin ninguna (doble clic, o Docker sin clave) la pestaña explica paso a paso cómo activarlo
// y deja practicar lo ya generado.
// Todo texto de Claude entra con textContent (helper h), nunca con innerHTML.
const Generador = (() => {
  const S = () => Storage.get();
  let sample = null;
  let modo = null;     // "artefacto" | "clave" | null
  let ocupado = false;
  const paso = { tipo: null, area: null, sub: null, tema: "", cantidad: null, instr: "" };
  let mensaje = null;
  let revisado = false; // ya se sabe si hay Claude
  const MODELO = "claude-haiku-5-5"; // el rápido y económico (equivale a modelTier "quick")

  async function init() {
    try { sample = (await (window.claude && window.claude.use ? window.claude.use("sample") : null)) || null; }
    catch (e) { sample = null; }
    if (sample) modo = "artefacto";
    else { sample = await conClave(); if (sample) modo = "clave"; }
    revisado = true;
    if (/^#(medida|generador)/.test(location.hash || "")) App.render();
  }

  // ---------- Forma 2: clave de la API a través de nginx ----------
  async function conClave() {
    if (!/^https?:$/.test(location.protocol)) return null; // doble clic: no hay servidor
    try {
      const r = await fetch("claude/estado", { cache: "no-store" });
      if (!r.ok) return null;
      const j = await r.json();
      return j && j.disponible === true ? { json: pedirApi } : null;
    } catch (e) { return null; }
  }
  async function pedirApi(prompt) {
    let r;
    try {
      r = await fetch("claude/mensajes", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ model: MODELO, max_tokens: 8000, output_config: { effort: "low" },
          messages: [{ role: "user", content: prompt }] })
      });
    } catch (e) { throw { code: "red" }; }
    if (!r.ok) {
      let err = {};
      try { err = (await r.json()).error || {}; } catch (e) { /* sin cuerpo JSON */ }
      const msj = String(err.message || "").toLowerCase();
      if (r.status === 429 || r.status === 529 || err.type === "rate_limit_error" || err.type === "overloaded_error") throw { code: "rate_limited" };
      if (r.status === 401 || r.status === 403) throw { code: "clave" };
      if (r.status === 402 || err.type === "billing_error" || msj.includes("credit")) throw { code: "saldo" };
      if (r.status === 503) throw { code: "sin_clave" };
      throw { code: "api" };
    }
    const m = await r.json();
    const texto = (m.content || []).filter(b => b.type === "text").map(b => b.text).join("");
    return leerJson(texto);
  }
  // La API responde texto: quita ``` si los hay y toma el JSON.
  function leerJson(t) {
    t = String(t).replace(/```(?:json)?/gi, "").trim();
    try { return JSON.parse(t); } catch (e) { /* busca el JSON dentro del texto */ }
    const ini = t.search(/[[{]/), fin = Math.max(t.lastIndexOf("]"), t.lastIndexOf("}"));
    if (ini >= 0 && fin > ini) { try { return JSON.parse(t.slice(ini, fin + 1)); } catch (e) { /* abajo */ } }
    return [];
  }
  function textoError(code, accion) {
    if (code === "rate_limited") return "Se alcanzó el límite de uso por ahora. Espera un minuto y vuelve a tocar " + accion + ".";
    if (code === "not_granted") return "No hay permiso para usar Claude en esta página.";
    if (code === "clave") return "La clave del archivo .env no es válida o ya se borró. Crea otra en console.anthropic.com → API Keys, cámbiala en el .env y vuelve a correr docker compose up -d.";
    if (code === "saldo") return "Tu cuenta de la API de Anthropic no tiene saldo. Agrégalo en console.anthropic.com → Billing y vuelve a intentar.";
    if (code === "sin_clave") return "El servidor ya no tiene la clave. Revisa el archivo .env y vuelve a correr docker compose up -d.";
    return "No se pudo generar esta vez. Revisa tu conexión y vuelve a tocar " + accion + " cuando quieras.";
  }
  const visible = () => !!sample;

  // Desde Práctica a la medida sin ejercicios: abre la pestaña con esos filtros ya elegidos.
  function preseleccionar({ tipos = [], subareas = [] }) {
    const favs = S().favoritos;
    const validos = tipos.filter(t => TIPOS.some(x => x.id === t));
    paso.tipo = validos.find(t => favs.includes(t)) || validos[0] || null;
    const areas = [...new Set(subareas.map(id => Number(String(id).split(".")[0])))].filter(a => TEMARIO.some(x => x.id === a));
    paso.area = areas.length === 1 ? areas[0] : null;
    paso.sub = paso.area && subareas.length === 1 ? subareas[0] : null;
    mensaje = null;
    App.go("generador");
  }

  // ---------- Esquemas mínimos por tipo ----------
  const ESQUEMAS = {
    opcion: '{"caso":"...","enunciado":"...","opciones":["...","...","..."],"correcta":0,"explicacion":"...","porQueNo":["","por qué falla B","por qué falla C"],"concepto":"..."}',
    ordenar: '{"enunciado":"Ordena ...","pasos":["paso 1","paso 2","paso 3","paso 4"],"explicacion":"...","concepto":"..."}',
    relacionar: '{"enunciado":"Relaciona ...","pares":[["concepto","descripción"],["...","..."],["...","..."],["...","..."]],"explicacion":"...","concepto":"..."}',
    error: '{"enunciado":"... ¿Qué línea está mal?","lineas":["...","...","...","..."],"error":2,"correccion":"línea corregida","explicacion":"...","concepto":"..."}',
    tarjetas: '{"frente":"pregunta corta","reverso":"respuesta de máximo 2 líneas"}'
  };
  const tipoReal = (t) => (t === "recuerda" ? "opcion" : t);

  function armarPrompt() {
    const area = TEMARIO.find(a => a.id === paso.area);
    const t = tipoReal(paso.tipo);
    let esquema = ESQUEMAS[t];
    const lineas = ["Genera " + paso.cantidad + " ejercicio(s) de práctica para el EGEL Plus ISOFT (Ceneval), tipo " + t + "."];
    if (paso.sub === "otra") {
      lineas.push("Área: " + area.nombre + ". Tema: " + paso.tema + ".");
      lineas.push("Agrega a cada uno \"subarea\" con una de: " + area.subareas.map(s => s.id + " " + s.nombre).join("; ") + ".");
      esquema = esquema.replace("{", '{"subarea":"' + area.subareas[0].id + '",');
    } else {
      const s = area.subareas.find(x => x.id === paso.sub);
      lineas.push("Subárea " + s.id + " " + s.nombre + ". Temas: " + s.temas + ".");
    }
    if (paso.instr.trim()) lineas.push("Instrucción: " + paso.instr.trim());
    lineas.push("Esquema de cada elemento: " + esquema);
    const reglas = ["español de México", "caso de la empresa ficticia Nimbus Software"];
    if (t === "opcion") reglas.push("3 opciones y una sola correcta (correcta = índice 0-2), porQueNo vacío en la correcta");
    if (t === "relacionar") reglas.push("4 pares de conceptos que se confunden");
    if (t === "error") reglas.push("un solo error claro; error = índice de la línea");
    if (t !== "tarjetas") reglas.push("explicacion de máx. 40 palabras");
    reglas.push("responde solo con un arreglo JSON");
    lineas.push("Reglas: " + reglas.join("; ") + ".");
    return lineas.join("\n");
  }

  // ---------- Validación contra el esquema ----------
  const txt = (x) => typeof x === "string" && x.trim().length > 0;
  function validar(o, t) {
    if (!o || typeof o !== "object") return false;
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
    const r = {}; campos.forEach(k => { if (o[k] !== undefined) r[k] = o[k]; });
    if (t === "opcion") { r.porQueNo = r.porQueNo.map((x, i) => (i === r.correcta ? "" : x)); r.formato = "directo"; if (!txt(r.caso)) delete r.caso; }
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
    if (ocupado || !sample) return;
    ocupado = true; mensaje = null; App.render();
    const t = tipoReal(paso.tipo);
    const nuevos = [];
    let aviso = null;
    try {
      const resp = await sample.json(armarPrompt(), { modelTier: "quick" });
      const area = TEMARIO.find(a => a.id === paso.area);
      const subsArea = area.subareas.map(s => s.id);
      const lista = comoArreglo(resp).slice(0, paso.cantidad);
      const validos = lista.filter(o => validar(o, t));
      const sello = Date.now().toString(36);
      validos.forEach((o, i) => {
        const sub = paso.sub === "otra" ? (subsArea.includes(o.subarea) ? o.subarea : subsArea[0]) : paso.sub;
        const limpio = limpiar(o, t);
        const id = "g-" + sub + "-" + sello + "-" + i;
        if (t === "tarjetas") {
          S().tarjetasExtra[id] = Object.assign({ id, subarea: sub, generado: true }, limpio);
        } else {
          S().generados.push(Object.assign({ id, area: area.id, subarea: sub, tipo: t, generado: true }, limpio));
        }
        nuevos.push(id);
      });
      contarHoy(validos.length);
      Storage.save(); App.invalidarBanco();
      const descartados = lista.length - validos.length;
      if (descartados && validos.length) aviso = "Descarté " + descartados + " que no cumplían el formato.";
      mensaje = validos.length
        ? { ok: true, txt: "Listo: " + validos.length + (validos.length === 1 ? " ejercicio nuevo" : " ejercicios nuevos") + " en tu banco." + (aviso ? " " + aviso : "") }
        : { ok: false, txt: "Claude respondió, pero ningún ejercicio cumplía el formato. Puedes intentar de nuevo cuando quieras." };
    } catch (e) {
      mensaje = { ok: false, txt: textoError(e && e.code, "Generar y practicar") };
    } finally {
      ocupado = false;
    }
    // Arranca la práctica con lo nuevo solo si sigue en la pestaña (si se fue, queda en su banco).
    if (!location.hash.startsWith("#generador")) return;
    if (nuevos.length && t === "tarjetas" && typeof Tarjetas !== "undefined") {
      location.hash = "#tarjetas";
      Tarjetas.iniciar("Tarjetas generadas", nuevos);
    } else if (nuevos.length) {
      const modo = paso.tipo === "recuerda" ? "recuerda" : undefined;
      App.iniciarSesion({ tipo: "practica", titulo: "Ejercicios generados", cola: nuevos.map(id => ({ id, modo })), aviso });
    } else App.render();
  }

  // ---------- Pantalla ----------
  function grupo(titulo, opciones, actual, onPick, extra) {
    return h("fieldset", { class: "card" }, h("legend", {}, titulo),
      h("div", { class: "types" }, opciones.map(([v, etiqueta, sub]) => h("button", {
        class: "type", type: "button", "aria-pressed": actual === v ? "true" : "false", style: actual === v ? "border-color:var(--accent);background:var(--accent-soft);min-height:56px;padding-right:12px" : "min-height:56px;padding-right:12px",
        onclick: () => { onPick(v); App.render(); } }, h("strong", {}, etiqueta), sub ? h("span", { class: "soft" }, sub) : null))),
      extra || null);
  }
  function pantalla(root) {
    if (!sample) return pantallaSinClaude(root);
    root.appendChild(App.head("Generador con Claude", null));
    root.appendChild(h("p", { class: "soft" }, "Elige con botones y Claude crea ejercicios nuevos; al terminar empiezas a practicarlos. Lo generado no pasó por revisión: usa Verificar o Reportar si algo no te convence."));
    root.appendChild(h("p", { class: "small num" }, h("strong", {}, "Generados hoy: " + hoyN()), " · ",
      modo === "clave" ? "con tu clave de la API (archivo .env)" : "con tu cuenta de claude.ai"));
    const favs = S().favoritos;
    const tipos = TIPOS.slice().sort((a, b) => (favs.includes(b.id) ? 1 : 0) - (favs.includes(a.id) ? 1 : 0));
    root.appendChild(grupo("1. Tipo de ejercicio", tipos.map(t => [t.id, t.nombre, favs.includes(t.id) ? "★ favorito" : null]), paso.tipo, v => { paso.tipo = v; }));
    if (paso.tipo) root.appendChild(grupo("2. Área", TEMARIO.map(a => [a.id, a.id + " " + a.corto]), paso.area, v => { paso.area = v; paso.sub = null; }));
    if (paso.tipo && paso.area) {
      const area = TEMARIO.find(a => a.id === paso.area);
      let campo = null;
      if (paso.sub === "otra") {
        const inp = h("input", { type: "text", maxlength: "60", placeholder: "Por ejemplo: árboles B, OAuth", "aria-label": "Tema propio", value: paso.tema });
        inp.addEventListener("input", () => { paso.tema = inp.value; gen && (gen.disabled = !listo()); });
        campo = h("div", { style: "margin-top:8px" }, inp);
      }
      root.appendChild(grupo("3. Subárea", area.subareas.map(s => [s.id, s.id + " " + s.nombre]).concat([["otra", "Otra", "Escribe un tema"]]), paso.sub, v => { paso.sub = v; }, campo));
    }
    if (paso.tipo && paso.area && paso.sub) root.appendChild(grupo("4. Cantidad", [[1, "1"], [3, "3"], [5, "5"]], paso.cantidad, v => { paso.cantidad = v; }));
    let gen = null;
    if (paso.tipo && paso.area && paso.sub && paso.cantidad) {
      const ta = h("textarea", { maxlength: "200", placeholder: "Opcional: \"más difíciles\", \"con código en Java\", \"sobre lo que fallé\"", "aria-label": "Instrucción opcional, máximo 200 caracteres" });
      ta.value = paso.instr;
      const cuenta = h("span", { class: "soft small num" }, paso.instr.length + "/200");
      ta.addEventListener("input", () => { paso.instr = ta.value.slice(0, 200); cuenta.textContent = paso.instr.length + "/200"; });
      gen = h("button", { class: "btn primary block", type: "button", disabled: ocupado || !listo(), onclick: generar }, icon("sparkle"), ocupado ? "Generando…" : "Generar y practicar");
      root.appendChild(h("section", { class: "card" }, h("label", { class: "stack", style: "gap:6px" }, h("strong", {}, "5. Instrucción (opcional)"), ta), cuenta, gen));
    }
    if (mensaje) root.appendChild(h("p", { class: mensaje.ok ? "feedback ok" : "notice", role: "status" }, mensaje.ok ? h("span", { class: "verdict" }, icon("check"), mensaje.txt) : [icon("info"), mensaje.txt]));
  }
  // Sin Claude (doble clic, o Docker sin clave): explica paso a paso las dos formas de activarlo
  // y deja practicar lo ya generado.
  const ARTEFACTO = "https://claude.ai/artifact/CGURfBGRLjZZsFwwUyUEy8";
  function comando(texto) {
    const fila = h("div", { class: "cmd" }, h("code", {}, texto));
    if (navigator.clipboard && window.isSecureContext) {
      const b = h("button", { class: "btn", type: "button", onclick: () => navigator.clipboard.writeText(texto).then(() => { b.textContent = "Copiado"; }, () => {}) }, "Copiar");
      fila.appendChild(b);
    }
    return fila;
  }
  function pantallaSinClaude(root) {
    root.appendChild(App.head("Generador con Claude", null));
    if (!revisado) { root.appendChild(h("p", { class: "soft", role: "status" }, "Buscando a Claude…")); return; }
    const dobleClic = !/^https?:$/.test(location.protocol);
    root.appendChild(h("p", { class: "notice" }, icon("info"),
      dobleClic ? "Abriste la app con doble clic, así que aquí Claude no está conectado. Tienes dos formas de generar ejercicios nuevos:"
        : "Esta app aún no tiene Claude conectado. Tienes dos formas de generar ejercicios nuevos; elige una:"));

    root.appendChild(h("section", { class: "card stack" },
      h("h2", {}, "Forma 1. En claude.ai (sin costo extra)"),
      h("p", { class: "soft" }, "Usa tu suscripción de claude.ai. No necesitas instalar nada."),
      h("ol", { class: "steps" },
        h("li", {}, "En el navegador abre esta dirección: ", h("a", { href: ARTEFACTO, target: "_blank", rel: "noopener" }, ARTEFACTO)),
        h("li", {}, "Si te lo pide, entra con la cuenta de claude.ai con la que se creó esa página. Si es de otra persona, pídele que te la comparta."),
        h("li", {}, "Ahí se abre esta misma app. Toca la pestaña ✨ Generador de la barra de abajo."),
        h("li", {}, "Elige tipo, área, subárea y cantidad, y toca Generar y practicar."),
        h("li", {}, "La primera vez Claude te pide permiso para usar tu cuenta: acéptalo.")),
      h("p", { class: "soft small" }, "Ojo: lo que generes y contestes ahí se queda en claude.ai. No se comparte con la app de la Mac ni con el iPhone.")));

    root.appendChild(h("section", { class: "card stack" },
      h("h2", {}, "Forma 2. Con tu clave en Docker (aquí mismo)"),
      h("p", { class: "soft" }, "El generador aparece en esta pestaña, en la Mac y en el iPhone, y lo generado se comparte entre los dos. La API de Anthropic se paga aparte de claude.ai: con el modelo rápido, 5 dólares alcanzan para miles de ejercicios."),
      h("ol", { class: "steps" },
        h("li", {}, "Entra a ", h("a", { href: "https://console.anthropic.com", target: "_blank", rel: "noopener" }, "console.anthropic.com"), " y crea una cuenta. Es distinta de claude.ai."),
        h("li", {}, "En Billing agrega saldo (el mínimo que te pida)."),
        h("li", {}, "En API Keys toca Create Key, ponle de nombre EGEL Quest y copia la clave. Empieza con sk-ant- y solo se muestra una vez."),
        h("li", {}, h("div", { class: "stack", style: "gap:6px" }, h("span", {}, "En la Mac abre la Terminal y entra a la carpeta de la app:"), comando("cd ~/EGEL-Quest"))),
        h("li", {}, h("div", { class: "stack", style: "gap:6px" }, h("span", {}, "Pega esto cambiando TU-CLAVE por la clave que copiaste. Lleva dos signos >>; con uno solo se borra el nombre de la Mac que usa el código QR."),
          comando('echo "ANTHROPIC_API_KEY=TU-CLAVE" >> .env'))),
        h("li", {}, h("div", { class: "stack", style: "gap:6px" }, h("span", {}, "Reinicia la app para que lea la clave:"), comando("docker compose up -d"))),
        h("li", {}, dobleClic ? "Abre la app desde http://localhost:8080 (con doble clic no funciona) y entra a esta pestaña: ya verás los botones para generar."
          : "Recarga esta página: en esta pestaña ya verás los botones para generar.")),
      h("p", { class: "soft small" }, "La clave se queda en el archivo .env de la Mac: no se sube a git ni llega al navegador ni al iPhone. Si algún día ya no la quieres, bórrala en console.anthropic.com.")));

    root.appendChild(h("p", { class: "soft" }, "Lo que ya generaste se guarda en tu banco y se practica igual aquí, en Práctica a la medida y en las misiones."));
    const rep = new Set(S().reportados || []);
    const ej = (S().generados || []).filter(g => !rep.has(g.id));
    root.appendChild(ej.length
      ? h("button", { class: "btn primary block", type: "button", onclick: () => App.iniciarSesion({ tipo: "practica", titulo: "Ejercicios generados", cola: barajar(ej).map(g => ({ id: g.id })) }) },
        icon("play"), "Practicar lo generado (" + ej.length + ")")
      : h("p", { class: "soft small" }, "Todavía no tienes ejercicios generados."));
  }
  function listo() { return !!(paso.tipo && paso.area && paso.sub && paso.cantidad && (paso.sub !== "otra" || paso.tema.trim())); }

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
