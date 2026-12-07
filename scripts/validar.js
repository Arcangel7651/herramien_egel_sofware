// Valida el banco: esquemas, 3 opciones con una correcta, reparto de la letra correcta, ids únicos,
// "fuente" de cada ejercicio y tarjeta contra los temas de data/guia.js, mínimos por subárea
// (tantos ejercicios como reactivos) y por tema (2 si sale de la guía, 1 si es inferido),
// tarjetas y preguntas de Lenguaje y comunicación.
// Uso: node scripts/validar.js   (sale con código 1 si hay errores)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const raiz = path.join(__dirname, "..");
const errores = [], avisos = [];
const err = (m) => errores.push(m), aviso = (m) => avisos.push(m);

// previos: archivos que se cargan antes en el mismo contexto (por ejemplo, data/guia.js).
function cargar(rel, nombres, previos = []) {
  const p = path.join(raiz, rel);
  if (!fs.existsSync(p)) return null;
  const src = previos.map(x => fs.readFileSync(path.join(raiz, x), "utf8")).join("\n;") + "\n;" + fs.readFileSync(p, "utf8");
  const exp = "\n;({" + nombres.map(n => `${n}: typeof ${n} !== "undefined" ? ${n} : undefined`).join(",") + "})";
  try { return vm.runInNewContext(src + exp, {}, { filename: rel }); }
  catch (e) { err(`${rel}: no se pudo ejecutar (${e.message})`); return null; }
}

const { TEMARIO, TIPOS } = cargar("data/temario.js", ["TEMARIO", "TIPOS"]) || {};
if (!TEMARIO) { console.error("No se pudo cargar data/temario.js"); process.exit(1); }
const subareas = {};
for (const a of TEMARIO) for (const s of a.subareas) subareas[s.id] = { area: a.id, reactivos: s.reactivos, nombre: s.nombre };

const esTexto = (x) => typeof x === "string" && x.trim().length > 0;

// ---- Guía oficial (data/guia.js) ----
const { GUIA } = cargar("data/guia.js", ["GUIA"]) || {};
if (!GUIA) { console.error("No se pudo cargar data/guia.js"); process.exit(1); }
const temas = {}; // id -> tema (con su subárea)
for (const a of GUIA.areas) {
  const t = TEMARIO.find(x => x.id === a.id);
  if (!t || t.reactivos !== a.reactivos) err(`guia.js: el área ${a.id} no coincide con temario.js`);
  for (const s of a.subareas) if (!subareas[s.id] || subareas[s.id].reactivos !== s.reactivos) err(`guia.js: la subárea ${s.id} (${s.reactivos} reactivos) no coincide con temario.js`);
}
for (const id of Object.keys(subareas)) {
  const lista = GUIA.temasPorSubarea[id] || [];
  if (lista.length < 6 || lista.length > 10) err(`guia.js: ${id} tiene ${lista.length} temas (deben ser de 6 a 10)`);
  for (const t of lista) {
    if (!/^\d\.\d\.[a-j]$/.test(t.id) || !t.id.startsWith(id + ".")) err(`guia.js: id de tema inválido "${t.id}" en ${id}`);
    if (temas[t.id]) err(`guia.js: tema repetido ${t.id}`);
    if (!esTexto(t.tema)) err(`guia.js: ${t.id} sin texto`);
    if (t.origen === "guia") { if (!Number.isInteger(t.pagina)) err(`guia.js: ${t.id} es de la guía pero no trae página`); }
    else if (t.origen !== "inferido") err(`guia.js: ${t.id} con origen "${t.origen}" (debe ser "guia" o "inferido")`);
    if (!esTexto(t.respaldo)) aviso(`guia.js: ${t.id} sin respaldo`);
    temas[t.id] = Object.assign({ subarea: id }, t);
  }
}
for (const n of [1, 2, 3, 4]) if (!GUIA.descriptores[n] || !esTexto(GUIA.descriptores[n].resumen)) err(`guia.js: faltan los descriptores del área ${n}`);
const nTemas = Object.values(temas), nGuia = nTemas.filter(t => t.origen === "guia").length;
console.log(`Guía: ${nTemas.length} temas (${nGuia} de la guía, ${nTemas.length - nGuia} inferidos), ${GUIA.ejemplosOficiales.length} ejemplos oficiales`);
function revisarFuente(tag, x) {
  if (!esTexto(x.fuente)) return err(`${tag}: falta "fuente" (id de tema de data/guia.js)`);
  const t = temas[x.fuente];
  if (!t) return err(`${tag}: la fuente "${x.fuente}" no es un tema de data/guia.js`);
  if (t.subarea !== x.subarea) err(`${tag}: la fuente ${x.fuente} es de otra subárea (${t.subarea})`);
}
const ids = new Set();
const PROHIBIDAS = /todas las anteriores|ninguna de las anteriores|ambas son correctas/i;

function validarEjercicio(e, archivo, areaEsperada) {
  const tag = `${archivo} ${e && e.id ? e.id : "(sin id)"}`;
  if (!e || typeof e !== "object") return err(`${tag}: no es un objeto`);
  for (const k of ["id", "subarea", "tipo", "explicacion", "concepto"]) if (!esTexto(e[k])) err(`${tag}: falta "${k}"`);
  if (typeof e.area !== "number") err(`${tag}: "area" debe ser número`);
  if (ids.has(e.id)) err(`${tag}: id repetido`); ids.add(e.id);
  if (areaEsperada != null && e.area !== areaEsperada) err(`${tag}: area ${e.area} no corresponde al archivo (${areaEsperada})`);
  if (areaEsperada != null) revisarFuente(tag, e);
  if (e.oficial && !Number.isInteger(e.pagina)) err(`${tag}: ejemplo oficial sin página`);
  const sub = subareas[e.subarea];
  if (areaEsperada != null) {
    if (!sub) err(`${tag}: subárea ${e.subarea} no existe en el temario`);
    else if (sub.area !== e.area) err(`${tag}: la subárea ${e.subarea} no es del área ${e.area}`);
    if (e.id && e.subarea && !e.id.startsWith(e.subarea + "-")) err(`${tag}: el id debe empezar con "${e.subarea}-"`);
  }
  switch (e.tipo) {
    case "opcion":
      if (!esTexto(e.enunciado)) err(`${tag}: falta enunciado`);
      if (!Array.isArray(e.opciones) || e.opciones.length !== 3 || !e.opciones.every(esTexto)) err(`${tag}: debe tener exactamente 3 opciones con texto`);
      else {
        if (new Set(e.opciones.map(o => o.trim())).size !== 3) err(`${tag}: opciones repetidas`);
        if (e.opciones.some(o => PROHIBIDAS.test(o))) err(`${tag}: usa "todas/ninguna de las anteriores"`);
      }
      if (![0, 1, 2].includes(e.correcta)) err(`${tag}: "correcta" debe ser 0, 1 o 2`);
      if (!Array.isArray(e.porQueNo) || e.porQueNo.length !== 3) err(`${tag}: porQueNo debe tener 3 elementos`);
      else e.porQueNo.forEach((r, i) => {
        if (i === e.correcta && r) err(`${tag}: porQueNo[${i}] debe ir vacío (es la correcta)`);
        if (i !== e.correcta && !esTexto(r)) err(`${tag}: falta porQueNo[${i}]`);
      });
      if (e.formato && !["directo", "completamiento", "ordenamiento"].includes(e.formato)) err(`${tag}: formato inválido`);
      break;
    case "ordenar":
      if (!esTexto(e.enunciado)) err(`${tag}: falta enunciado`);
      if (!Array.isArray(e.pasos) || e.pasos.length < 3 || !e.pasos.every(esTexto)) err(`${tag}: "pasos" necesita al menos 3 textos`);
      else if (new Set(e.pasos).size !== e.pasos.length) err(`${tag}: pasos repetidos`);
      break;
    case "relacionar":
      if (!esTexto(e.enunciado)) err(`${tag}: falta enunciado`);
      if (!Array.isArray(e.pares) || e.pares.length !== 4 || !e.pares.every(p => Array.isArray(p) && p.length === 2 && p.every(esTexto))) err(`${tag}: "pares" debe tener 4 pares [concepto, descripción]`);
      else if (new Set(e.pares.map(p => p[0])).size !== 4 || new Set(e.pares.map(p => p[1])).size !== 4) err(`${tag}: conceptos o descripciones repetidos`);
      break;
    case "error":
      if (!esTexto(e.enunciado)) err(`${tag}: falta enunciado`);
      if (!Array.isArray(e.lineas) || e.lineas.length < 2 || !e.lineas.every(esTexto)) err(`${tag}: "lineas" necesita al menos 2 textos`);
      else if (!Number.isInteger(e.error) || e.error < 0 || e.error >= e.lineas.length) err(`${tag}: "error" fuera de rango`);
      if (!esTexto(e.correccion)) err(`${tag}: falta "correccion"`);
      break;
    default: err(`${tag}: tipo desconocido "${e.tipo}"`);
  }
}

// Los ejemplos oficiales conservan el orden de la guía, así que no cuentan en el reparto.
function reparto(lista, etiqueta) {
  const ops = lista.filter(e => e.tipo === "opcion" && !e.oficial && [0, 1, 2].includes(e.correcta));
  if (!ops.length) return;
  const c = [0, 0, 0]; ops.forEach(e => c[e.correcta]++);
  const p = c.map(x => x / ops.length * 100);
  const linea = `${etiqueta}: A ${c[0]} (${p[0].toFixed(0)}%), B ${c[1]} (${p[1].toFixed(0)}%), C ${c[2]} (${p[2].toFixed(0)}%) de ${ops.length}`;
  console.log("  Letra correcta " + linea);
  if (p.some(x => x < 30 || x > 37)) (ops.length >= 15 ? err : aviso)(`Reparto de letra fuera de 30-37% en ${linea}`);
}

// ---- Ejercicios por área ----
const todos = [];
for (const n of [1, 2, 3, 4]) {
  const nombre = "EJERCICIOS_AREA" + n, rel = `data/area${n}.js`;
  const d = cargar(rel, [nombre]);
  if (!d) { aviso(`${rel} no existe`); continue; }
  const lista = d[nombre];
  if (!Array.isArray(lista)) { err(`${rel}: ${nombre} no es un arreglo`); continue; }
  lista.forEach(e => validarEjercicio(e, rel, n));
  todos.push(...lista);
  const area = TEMARIO.find(a => a.id === n);
  console.log(`Área ${n} (${area.corto}): ${lista.length}/${area.reactivos} ejercicios`);
  const porTipo = {}; lista.forEach(e => porTipo[e.tipo] = (porTipo[e.tipo] || 0) + 1);
  if (lista.length) console.log("  Tipos: " + Object.entries(porTipo).map(([k, v]) => `${k} ${v}`).join(", "));
  const fmts = {}; lista.filter(e => e.tipo === "opcion").forEach(e => fmts[e.formato || "directo"] = (fmts[e.formato || "directo"] || 0) + 1);
  if (lista.length) console.log("  Formatos de opción: " + Object.entries(fmts).map(([k, v]) => `${k} ${v}`).join(", "));
  for (const s of area.subareas) {
    const c = lista.filter(e => e.subarea === s.id).length;
    console.log(`  ${s.id} ${s.nombre}: ${c} ejercicios (mínimo ${s.reactivos})`);
    if (c < s.reactivos) err(`Subárea ${s.id}: ${c} ejercicios, el mínimo son ${s.reactivos} (sus reactivos en el examen)`);
  }
  reparto(lista, `Área ${n}`);
}
reparto(todos, "Global");
// Mínimo por tema: 2 si sale de la guía, 1 si es inferido.
for (const t of nTemas) {
  const c = todos.filter(e => e.fuente === t.id).length, min = t.origen === "guia" ? 2 : 1;
  if (c < min) err(`Tema ${t.id} (${t.origen}): ${c} ejercicios, el mínimo es ${min}`);
}
for (const g of GUIA.ejemplosOficiales.filter(g => g.seccion === "disciplinar"))
  if (!todos.some(e => e.oficial && e.fuente === g.fuente && e.enunciado === g.enunciado)) err(`El ejemplo oficial ${g.id} no está en el banco`);
console.log(`Ejemplos oficiales en el banco: ${todos.filter(e => e.oficial).length}`);
const opc = todos.filter(e => e.tipo === "opcion");
const conCaso = opc.filter(e => esTexto(e.caso)).length;
if (opc.length) console.log(`Opción múltiple con caso: ${conCaso}/${opc.length} (${(conCaso / opc.length * 100).toFixed(0)}%)`);
if (opc.length >= 15 && conCaso / opc.length < 0.7) err("Menos de 70% de las preguntas de opción múltiple son casos");
// Pista involuntaria: si la correcta suele ser la opción más larga, se adivina sin saber. Al azar sería ~33%.
const propias = opc.filter(e => !e.oficial);
const masLarga = propias.filter(e => { const L = e.opciones.map(o => String(o).length); return L[e.correcta] > Math.max(...L.filter((_, i) => i !== e.correcta)); }).length;
if (propias.length) console.log(`Correcta estrictamente más larga: ${masLarga}/${propias.length} (${(masLarga / propias.length * 100).toFixed(0)}%)`);
if (propias.length >= 15 && masLarga / propias.length > 0.4) aviso("La correcta es la opción más larga en más de 40% de los casos: se puede adivinar por la longitud");
// Mínimo por tema para estudiar: 3 ejercicios (aviso, no error).
const flojos = nTemas.filter(t => todos.filter(e => e.fuente === t.id).length < 3).map(t => t.id);
if (flojos.length) aviso(`Temas con menos de 3 ejercicios: ${flojos.join(", ")}`);

// ---- Tarjetas ----
const m = cargar("data/mazos.js", ["TARJETAS"]);
if (m && Array.isArray(m.TARJETAS)) {
  const tids = new Set(); const porSub = {};
  for (const t of m.TARJETAS) {
    const tag = `data/mazos.js ${t && t.id}`;
    for (const k of ["id", "subarea", "frente", "reverso"]) if (!esTexto(t[k])) err(`${tag}: falta "${k}"`);
    if (tids.has(t.id)) err(`${tag}: id repetido`); tids.add(t.id);
    if (!subareas[t.subarea]) err(`${tag}: subárea inexistente`);
    revisarFuente(tag, t);
    porSub[t.subarea] = (porSub[t.subarea] || 0) + 1;
  }
  console.log(`Tarjetas: ${m.TARJETAS.length}`);
  for (const id of Object.keys(subareas)) if ((porSub[id] || 0) < 5) err(`Tarjetas de ${id}: ${porSub[id] || 0}, el mínimo son 5`);
  for (const t of nTemas) if (!m.TARJETAS.some(x => x.fuente === t.id)) err(`Tema ${t.id} sin tarjeta`);
} else aviso("data/mazos.js no existe todavía");

// ---- Lenguaje y comunicación ----
const l = cargar("data/lenguaje.js", ["LENGUAJE"], ["data/guia.js"]);
if (l && l.LENGUAJE) {
  const preg = l.LENGUAJE.preguntas || [];
  preg.forEach(e => validarEjercicio(e, "data/lenguaje.js", null));
  console.log(`Lenguaje y comunicación: ${preg.length} preguntas`);
  reparto(preg, "Lenguaje");
}

for (const a of avisos) console.log("AVISO  " + a);
for (const e of errores) console.log("ERROR  " + e);
console.log(errores.length ? `\n${errores.length} error(es).` : "\nSin errores.");
process.exit(errores.length ? 1 : 0);
