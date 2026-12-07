// Valida el banco: esquemas, 3 opciones con una correcta, reparto de la letra correcta,
// ids únicos, conteo por subárea, tarjetas y preguntas de Lenguaje y comunicación.
// Uso: node scripts/validar.js   (sale con código 1 si hay errores)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const raiz = path.join(__dirname, "..");
const errores = [], avisos = [];
const err = (m) => errores.push(m), aviso = (m) => avisos.push(m);

function cargar(rel, nombres) {
  const p = path.join(raiz, rel);
  if (!fs.existsSync(p)) return null;
  const src = fs.readFileSync(p, "utf8");
  const exp = "\n;({" + nombres.map(n => `${n}: typeof ${n} !== "undefined" ? ${n} : undefined`).join(",") + "})";
  try { return vm.runInNewContext(src + exp, {}, { filename: rel }); }
  catch (e) { err(`${rel}: no se pudo ejecutar (${e.message})`); return null; }
}

const { TEMARIO, TIPOS } = cargar("data/temario.js", ["TEMARIO", "TIPOS"]) || {};
if (!TEMARIO) { console.error("No se pudo cargar data/temario.js"); process.exit(1); }
const subareas = {};
for (const a of TEMARIO) for (const s of a.subareas) subareas[s.id] = { area: a.id, reactivos: s.reactivos, nombre: s.nombre };

const esTexto = (x) => typeof x === "string" && x.trim().length > 0;
const ids = new Set();
const PROHIBIDAS = /todas las anteriores|ninguna de las anteriores|ambas son correctas/i;

function validarEjercicio(e, archivo, areaEsperada) {
  const tag = `${archivo} ${e && e.id ? e.id : "(sin id)"}`;
  if (!e || typeof e !== "object") return err(`${tag}: no es un objeto`);
  for (const k of ["id", "subarea", "tipo", "explicacion", "concepto"]) if (!esTexto(e[k])) err(`${tag}: falta "${k}"`);
  if (typeof e.area !== "number") err(`${tag}: "area" debe ser número`);
  if (ids.has(e.id)) err(`${tag}: id repetido`); ids.add(e.id);
  if (areaEsperada != null && e.area !== areaEsperada) err(`${tag}: area ${e.area} no corresponde al archivo (${areaEsperada})`);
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
        if (new Set(e.opciones.map(o => o.trim().toLowerCase())).size !== 3) err(`${tag}: opciones repetidas`);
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

function reparto(lista, etiqueta) {
  const ops = lista.filter(e => e.tipo === "opcion" && [0, 1, 2].includes(e.correcta));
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
  const enConstruccion = lista.length < 10;
  for (const s of area.subareas) {
    const c = lista.filter(e => e.subarea === s.id).length;
    const linea = `  ${s.id} ${s.nombre}: ${c}/${s.reactivos}`;
    console.log(linea);
    if (c !== s.reactivos) (enConstruccion ? aviso : err)(`Subárea ${s.id}: ${c} ejercicios, se esperaban ${s.reactivos}`);
  }
  reparto(lista, `Área ${n}`);
}
reparto(todos, "Global");
const opc = todos.filter(e => e.tipo === "opcion");
const conCaso = opc.filter(e => esTexto(e.caso)).length;
if (opc.length) console.log(`Opción múltiple con caso: ${conCaso}/${opc.length} (${(conCaso / opc.length * 100).toFixed(0)}%)`);
if (opc.length >= 15 && conCaso / opc.length < 0.7) err("Menos de 70% de las preguntas de opción múltiple son casos");

// ---- Tarjetas ----
const m = cargar("data/mazos.js", ["TARJETAS"]);
if (m && Array.isArray(m.TARJETAS)) {
  const tids = new Set(); const porSub = {};
  for (const t of m.TARJETAS) {
    const tag = `data/mazos.js ${t && t.id}`;
    for (const k of ["id", "subarea", "frente", "reverso"]) if (!esTexto(t[k])) err(`${tag}: falta "${k}"`);
    if (tids.has(t.id)) err(`${tag}: id repetido`); tids.add(t.id);
    if (!subareas[t.subarea]) err(`${tag}: subárea inexistente`);
    porSub[t.subarea] = (porSub[t.subarea] || 0) + 1;
  }
  console.log(`Tarjetas: ${m.TARJETAS.length}`);
  for (const id of Object.keys(subareas)) if ((porSub[id] || 0) !== 5) err(`Tarjetas de ${id}: ${porSub[id] || 0}, se esperaban 5`);
} else aviso("data/mazos.js no existe todavía");

// ---- Lenguaje y comunicación ----
const l = cargar("data/lenguaje.js", ["LENGUAJE"]);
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
