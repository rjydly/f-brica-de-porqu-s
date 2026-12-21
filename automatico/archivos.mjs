// Lo que escribe Gemini, de su respuesta a la carpeta del vídeo: separa los archivos, mira que el código solo use lo
// que puede usar y lo ejecuta aparte, sin las claves.
import { spawn } from "node:child_process";
import { join } from "node:path";
import { CASA } from "../nucleo/base.mjs";

// === ARCHIVO video/escenas/01-x.js ===  ...  === FIN ===
// Devuelve { archivos: Map(ruta → texto), aMedias: ruta | null } (a medias: el que se quedó sin cerrar).
export function separa(texto, { cortado = false } = {}) {
  const archivos = new Map();
  let ruta = null, lineas = [], aMedias = null;
  const cierra = () => { if (ruta) archivos.set(ruta, limpia(lineas)); ruta = null; lineas = []; };
  for (const linea of texto.split(/\r?\n/)) {
    const m = /^\s*={3,}\s*ARCHIVO:?\s+`?([\w./-]+)`?\s*={3,}\s*$/.exec(linea);
    if (m) { cierra(); ruta = m[1].replace(/^\.\//, ""); continue; }
    if (/^\s*={3,}\s*FIN\s*={3,}\s*$/.test(linea)) { cierra(); continue; }
    if (ruta) lineas.push(linea);
  }
  if (ruta && cortado) aMedias = ruta; else cierra();
  return { archivos, aMedias };
}
function limpia(lineas) {
  const l = [...lineas];
  while (l.length && (!l[0].trim() || /^\s*```/.test(l[0]))) l.shift();
  while (l.length && (!l.at(-1).trim() || /^\s*```\s*$/.test(l.at(-1)))) l.pop();
  return l.join("\n") + "\n";
}

// El código de un vídeo solo dibuja: nada de red, disco, reloj ni azar sin semilla.
const PROHIBIDO = [
  [/\bMath\s*\.\s*random\b/, "Math.random: usa p.azar(semilla)"], [/\bDate\b|\bperformance\b/, "el reloj del sistema: todo sale de t"],
  [/\bimport\s*\(/, "import() dinámico"], [/\bimport\s*\.\s*meta\b/, "import.meta"], [/\brequire\s*\(/, "require"],
  [/\b(process|globalThis|global|Buffer|fetch|WebSocket|eval|Function|setTimeout|setInterval|constructor|Reflect|Proxy)\b/, "algo que no es dibujar"],
  [/\bp\s*\.\s*(imagen|toma)\b/, "p.imagen o p.toma: no hay imágenes ni tomas, dibújalo"],
];
export function vigila(ruta, codigo) {
  if (!ruta.endsWith(".js")) return [];
  const solo = codigo.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1")
    .replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, (s) => (/^["'](#|\.|node:)/.test(s) ? s : '"x"'));
  const fuera = PROHIBIDO.filter(([re]) => re.test(solo)).map(([, que]) => `No se puede usar ${que}.`);
  const deEscena = ruta.startsWith("video/escenas/"), permite = (de) => ["#pincel", "#estilo", "#voz"].includes(de)
    || (deEscena && (de === "../comun.js" || /^\.\/\d\d-[\w-]+\.js$/.test(de)))
    || (ruta === "efectos.js" && /^\.\/video\/(comun|escenas\/\d\d-[\w-]+)\.js$/.test(de));
  for (const m of solo.matchAll(/\bimport\s*["']([^"']+)["']|\b(?:import|export)\b[^;"'=]*?\bfrom\s*["']([^"']+)["']/g)) { const de = m[1] ?? m[2]; if (!permite(de)) fuera.push(`No se puede importar «${de}» desde ${ruta}.`); }
  return fuera;
}

// Lanza una herramienta que ejecuta código del vídeo: en otro proceso y sin ninguna clave en su entorno.
export function aparte(args, { minutos = 5, callado = false } = {}) {
  const env = Object.fromEntries(["PATH", "HOME", "TMPDIR", "LANG", "SystemRoot"].filter((k) => process.env[k]).map((k) => [k, process.env[k]]));
  return new Promise((listo) => {
    const h = spawn(process.execPath, args, { cwd: CASA, env, stdio: ["ignore", "pipe", "pipe"] });
    let salida = "", errores = "", tarde = false;
    const reloj = setTimeout(() => { tarde = true; h.kill("SIGKILL"); }, minutos * 60e3);
    h.stdout.on("data", (d) => { salida += d; if (!callado) process.stdout.write(d); });
    h.stderr.on("data", (d) => { errores += d; });
    h.on("close", (codigo) => { clearTimeout(reloj); listo({ ok: codigo === 0, salida, errores, tarde }); });
  });
}
export const fabrica = (...args) => aparte([join(CASA, "fabrica.mjs"), ...args], { minutos: 60 });
