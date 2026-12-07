// Lectura y escritura del estado en localStorage (clave egelQuest.v1), siempre en try/catch.
const Storage = (() => {
  const KEY = "egelQuest.v1";
  const base = () => ({
    v: 1,
    resp: {},          // id -> { ult: bool, n: intentos, ok: aciertos, fecha: ms, fallos: n }
    errores: {},       // id -> { ok: aciertos desde que entró a Mis errores }
    favoritos: ["opcion"],
    statsTipo: {},     // tipo -> { n, ok }
    ultimaCombinacion: null,
    sesion: null,      // sesión en curso para retomar
    ultimaSesion: null,
    xp: 0, racha: 0, mejorRacha: 0, logros: {}, misiones: 0, simulacros: 0,
    tarjetas: {},      // id -> { r: última calificación, retirada: "AAAA-MM-DD", dificil: bool }
    tarjetasExtra: {}, // id de ejercicio -> tarjeta creada a partir de su concepto
    mazo: null,        // mazo en curso
    generados: [], reportados: [], generadosHoy: { fecha: "", n: 0 },
    avisoNoche: "", bienvenidaVista: false
  });
  let state = base();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) state = Object.assign(base(), JSON.parse(raw));
    } catch (e) { state = base(); }
    return state;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { return false; }
  }
  function get() { return state; }

  function exportar() {
    try {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "progreso.json";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      return true;
    } catch (e) { return false; }
  }
  // Lee un File elegido por la usuaria y reemplaza el estado. Devuelve una promesa con true/false.
  function importar(file) {
    return file.text().then(txt => {
      const data = JSON.parse(txt);
      if (!data || typeof data !== "object" || data.v !== 1 || typeof data.resp !== "object") return false;
      state = Object.assign(base(), data);
      save();
      return true;
    }).catch(() => false);
  }
  function reset() { state = base(); save(); }

  return { load, save, get, exportar, importar, reset, KEY };
})();
