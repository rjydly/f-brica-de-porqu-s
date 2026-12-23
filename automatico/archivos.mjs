// Lo que escribe Gemini, de su respuesta a la carpeta del vídeo: separa los archivos, mira que el código solo use lo
// que puede usar y lo ejecuta aparte, sin las claves.
import { spawn } from "node:child_process";
import { join } from "node:path";
import { CASA } from "../nucleo/base.mjs";

// === ARCHIVO video/escenas/01-x.js ===  ...  === FIN ===     el archivo entero
// === CAMBIO video/comun.js ===  <<<<<<< ANTES ... ======= ... >>>>>>> DESPUES  === FIN ===     solo unas líneas
// Devuelve { archivos: Map(ruta → texto), cambios: Map(ruta → [{ antes, despues }]), aMedias: ruta | null } (a medias: el que
// se quedó sin cerrar).
export function separa(texto, { cortado = false } = {}) {
  const archivos = new Map(), cambios = new Map();
  let ruta = null, parche = false, lineas = [], aMedias = null;
  const cierra = () => {
    if (ruta && parche) cambios.set(ruta, [...(cambios.get(ruta) || []), ...bloques(lineas)]);
    else if (ruta) archivos.set(ruta, limpia(lineas));
    ruta = null; lineas = [];
  };
  for (const linea of texto.split(/\r?\n/)) {
    const m = /^\s*={3,}\s*(ARCHIVO|CAMBIO):?\s+`?([\w./-]+)`?\s*={3,}\s*$/.exec(linea);
    if (m) { cierra(); parche = m[1] === "CAMBIO"; ruta = m[2].replace(/^\.\//, ""); continue; }
    if (/^\s*={3,}\s*FIN\s*={3,}\s*$/.test(linea)) { cierra(); continue; }
    if (ruta) lineas.push(linea);
  }
  if (ruta && cortado) aMedias = ruta; else cierra();
  return { archivos, cambios, aMedias };
}
function bloques(lineas) {
  const sale = [];
  let b = null, en = "";
  for (const l of lineas) {
    if (/^\s*<{5,}/.test(l)) { b = { antes: [], despues: [] }; en = "antes"; }
    else if (b && en === "antes" && /^\s*={5,}\s*$/.test(l)) en = "despues";
    else if (b && /^\s*>{5,}/.test(l)) { sale.push({ antes: b.antes.join("\n"), despues: b.despues.join("\n") }); b = null; }
    else if (b) b[en].push(l);
  }
  return sale;
}
// Pone unos cambios en un archivo. Devuelve { texto } o { mal }: lo de antes tiene que estar, y una sola vez.
export function aplica(texto, cambios) {
  if (!cambios.length) return { mal: "El CAMBIO no lleva ningún bloque <<<<<<< ANTES ... ======= ... >>>>>>> DESPUES." };
  for (const { antes, despues } of cambios) {
    const suyas = texto.split("\n"), busca = antes.split("\n"), igual = (f) => suyas.map((_, i) => i).filter((i) => busca.every((l, k) => suyas[i + k] !== undefined && f(suyas[i + k]) === f(l)));
    if (!antes.trim()) return { mal: "Un bloque ANTES está vacío: pon ahí las líneas que hay ahora." };
    let en = igual((l) => l.trimEnd());
    if (!en.length) en = igual((l) => l.trim()); // con otra sangría también vale
    if (en.length !== 1) return { mal: `Estas líneas de ANTES ${en.length ? `están ${en.length} veces: añade alguna de alrededor` : "no están en el archivo: cópialas tal cual"}:\n${antes.slice(0, 400)}` };
    suyas.splice(en[0], busca.length, ...(despues ? despues.split("\n") : []));
    texto = suyas.join("\n");
  }
  return { texto };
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
