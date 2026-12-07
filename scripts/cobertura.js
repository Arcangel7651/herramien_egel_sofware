// Genera docs/COBERTURA.md: ejercicios y tarjetas por tema de data/guia.js.
// Uso: node scripts/cobertura.js
// "Tras la auditoría" cuenta el banco original ya auditado: los ids NNN del 001 al número de
// reactivos de la subárea (el banco original tenía exactamente esos) que siguen existiendo.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const raiz = path.join(__dirname, "..");
const ctx = {};
for (const f of ["guia", "temario", "area1", "area2", "area3", "area4", "mazos"])
  vm.runInNewContext(fs.readFileSync(path.join(raiz, "data", f + ".js"), "utf8"), ctx, { filename: f });
vm.runInNewContext("this.G = GUIA; this.T = TEMARIO; this.E = [].concat(EJERCICIOS_AREA1, EJERCICIOS_AREA2, EJERCICIOS_AREA3, EJERCICIOS_AREA4); this.C = TARJETAS;", ctx);
const { G, T, E, C } = ctx;

const ELIMINADOS = [
  ["2.3-005", "Método HTTP PUT e idempotencia en REST", "La guía trata 2.3 como interfaz humano-computadora (bocetos, casos de prueba de interfaz, usabilidad); el diseño de APIs no aparece en sus descriptores ni en su bibliografía."],
  ["2.3-007", "Convenciones de URIs y métodos en REST", "Mismo motivo que 2.3-005."],
  ["3.4-006", "Respaldos completos, incrementales y diferenciales", "Ningún descriptor ni libro de la guía menciona respaldos; se cambió por temas que sí pide (tipos de datos y consultas en bases no relacionales)."]
];

const reactivos = {}; T.forEach(a => a.subareas.forEach(s => { reactivos[s.id] = s.reactivos; }));
const original = (e) => !e.oficial && Number(e.id.split("-")[1]) <= reactivos[e.subarea];
const minimo = (t) => (t.origen === "guia" ? 2 : 1);

const L = [];
L.push("# Cobertura del banco contra la guía oficial", "");
L.push("Generado con `node scripts/cobertura.js` a partir de data/guia.js, data/area1-4.js y data/mazos.js.", "");
L.push("- **Mínimo por tema:** 2 ejercicios si el tema sale de la guía, 1 si es inferido.");
L.push("- **Mínimo por subárea:** tantos ejercicios como reactivos tiene en el examen.");
L.push("- **Tras la auditoría:** el banco original (143) después de quitar los 3 que no encajaban.");
L.push("- **Ahora:** con los ejercicios nuevos y los 4 ejemplos oficiales disciplinarios.", "");

const res = [];
let sinAntes = 0, sinAhora = 0, sinTarjeta = 0;
for (const a of G.areas) for (const s of a.subareas) {
  const temas = G.temasPorSubarea[s.id];
  const ej = E.filter(e => e.subarea === s.id);
  const antes = ej.filter(original);
  res.push([s.id, s.reactivos, temas.length, temas.filter(t => t.origen === "guia").length, antes.length, ej.length, ej.filter(e => e.oficial).length]);
}
L.push("## Resumen por subárea", "");
L.push("| Subárea | Reactivos | Temas (de la guía) | Ejercicios tras la auditoría | Ejercicios ahora | Oficiales |");
L.push("|---|---|---|---|---|---|");
res.forEach(r => L.push(`| ${r[0]} | ${r[1]} | ${r[2]} (${r[3]}) | ${r[4]} | ${r[5]} | ${r[6]} |`));
const tot = res.reduce((x, r) => x.map((v, i) => v + [0, r[1], r[2], r[3], r[4], r[5], r[6]][i]), [0, 0, 0, 0, 0, 0, 0]);
L.push(`| **Total** | ${tot[1]} | ${tot[2]} (${tot[3]}) | ${tot[4]} | ${tot[5]} | ${tot[6]} |`, "");

L.push("## Detalle por tema", "");
for (const a of G.areas) for (const s of a.subareas) {
  L.push(`### ${s.id} ${s.nombre} (${s.reactivos} reactivos)`, "");
  L.push("| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |");
  L.push("|---|---|---|---|---|---|");
  const vacios = [];
  for (const t of G.temasPorSubarea[s.id]) {
    const ej = E.filter(e => e.fuente === t.id);
    const antes = ej.filter(original).length;
    const tj = C.filter(c => c.fuente === t.id).length;
    if (!antes) sinAntes++;
    if (!ej.length) { sinAhora++; vacios.push(t.id); }
    if (!tj) sinTarjeta++;
    const falta = ej.length < minimo(t) ? " ⚠" : "";
    L.push(`| ${t.id} ${t.tema} | ${t.origen === "guia" ? "guía, p. " + t.pagina : "inferido"} | ${minimo(t)} | ${antes} | ${ej.length}${falta} | ${tj} |`);
  }
  L.push("", vacios.length ? `Temas sin ningún ejercicio: ${vacios.join(", ")}.` : "Todos los temas tienen al menos un ejercicio.", "");
}

L.push("## Temas sin ejercicios", "");
L.push(`- Tras la auditoría: ${sinAntes} de ${tot[2]} temas no tenían ningún ejercicio.`);
L.push(`- Ahora: ${sinAhora} temas sin ejercicios y ${sinTarjeta} sin tarjeta.`, "");
L.push("## Ejercicios eliminados en la auditoría (fuente \"fuera\")", "");
L.push("| Id | Tema | Por qué |", "|---|---|---|");
ELIMINADOS.forEach(([id, tema, porque]) => L.push(`| ${id} | ${tema} | ${porque} |`));
L.push("");

fs.writeFileSync(path.join(raiz, "docs", "COBERTURA.md"), L.join("\n"));
console.log(`docs/COBERTURA.md: ${E.length} ejercicios, ${tot[2]} temas; sin ejercicios: ${sinAntes} tras la auditoría, ${sinAhora} ahora; sin tarjeta: ${sinTarjeta}.`);
