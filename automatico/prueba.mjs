// Prueba lo que ha escrito Gemini, en un proceso aparte (archivos.mjs lo lanza sin claves).
//   node automatico/prueba.mjs <video> plan                 resuelve los «empieza» de escenas.json
//   node automatico/prueba.mjs <video> capturas             fotogramas grandes (540 × 960) de cada escena, para revisarla
//   node automatico/prueba.mjs <video> escenas [01-x,02-y]  dibuja todas y hace revisar/lote.jpg con esas
// La última línea que imprime es un JSON: { errores: [{ archivo, error }], avisos: [...], escenas: [...] }.
import { createCanvas } from "@napi-rs/canvas";
import { existsSync, readdirSync, rmSync } from "node:fs";
import { basename, join } from "node:path";
import { pathToFileURL } from "node:url";
import { json, redondea } from "../nucleo/base.mjs";
import { cargaEstilo } from "../nucleo/estilo-vivo.js";
import { pinta, prepara } from "../nucleo/fotograma.mjs";
import { huella } from "../nucleo/analisis.mjs";
import { guarda, lamina, reparte } from "../nucleo/laminas.mjs";
import { abre, cuando } from "../nucleo/video.mjs";
import { rellenaVoz, voz } from "../nucleo/voz-viva.js";
import { memoria } from "../pinceles/brazo.js";

const [dir, que, cuales = ""] = process.argv.slice(2);
const errores = [], avisos = [];
const acaba = (mas = {}) => { console.log("\n" + JSON.stringify({ errores, avisos, ...mas })); process.exit(0); };
// el mensaje y las líneas del archivo donde pasa, con rutas cortas
const explica = (err) => String(err?.stack || err).split("\n").filter((l, i) => i < 5 || /escenas\/|comun\.js|efectos\.js/.test(l))
  .slice(0, 9).map((l) => l.replaceAll(pathToFileURL(dir).href + "/", "").replaceAll(dir + "/", "").trim()).join("\n");

rellenaVoz(json.lee(join(dir, "voz", "linea.json")));
const guion = json.lee(join(dir, "guion.json"));
await cargaEstilo(guion.estilo);

if (que === "plan") {
  const mal = (error) => errores.push({ archivo: "escenas.json", error });
  let plan = [];
  try { plan = json.lee(join(dir, "escenas.json")); } catch (err) { mal(`No es un JSON válido: ${err.message}`); acaba(); }
  if (!Array.isArray(plan) || plan.length < 4 || plan.length > 16) { mal("Tiene que ser una lista de 6 a 12 escenas."); acaba(); }
  const escenas = [], sobran = [];
  plan.forEach((s, i) => {
    if (!new RegExp(`^${String(i + 1).padStart(2, "0")}-[a-z0-9-]+\\.js$`).test(s.archivo || "")) mal(`Escena ${i + 1}: «archivo» tiene que ser ${String(i + 1).padStart(2, "0")}-nombre.js (minúsculas, sin tildes), en orden.`);
    try { escenas.push({ archivo: s.archivo, empieza: i ? redondea(cuando(s.empieza)) : 0 }); } catch (err) { mal(`${s.archivo}: ${err.message}`); }
  });
  if (!errores.length) escenas.forEach((s, i) => {
    s.acaba = escenas[i + 1]?.empieza ?? voz.dura;
    if (s.acaba - s.empieza < 1) sobran.push(s.archivo) && mal(`${s.archivo} va de ${s.empieza} a ${s.acaba} s: ${s.acaba <= s.empieza ? "las escenas no están en orden (¿una palabra repetida? usa palabra@frase)" : "dura menos de 1 s (lo normal, 2 o más); únela a la de al lado"}.`);
  });
  if (existsSync(join(dir, "video", "comun.js"))) try { await import(pathToFileURL(join(dir, "video", "comun.js")).href); } catch (err) { errores.push({ archivo: "video/comun.js", error: explica(err) }); }
  acaba({ escenas, sobran });
}

if (que === "capturas") { // dos por escena, y más en las largas: una cada tres segundos
  const v = await abre(dir), est = prepara(v), carpeta = join(dir, "revisar", "capturas"), capturas = [];
  rmSync(carpeta, { recursive: true, force: true });
  for (const s of v.escenas) {
    const n = Math.max(2, Math.min(4, Math.round((s.acaba - s.empieza) / 3)));
    for (let i = 0; i < n; i++) {
      const t = s.empieza + ((s.acaba - s.empieza) * (i + 0.55)) / n, L = createCanvas(540, 960);
      L.getContext("2d").drawImage(pinta(v, est, t), 0, 0, 540, 960);
      capturas.push({ t: redondea(t, 2), escena: s.archivo, ruta: guarda(L, join(carpeta, `${t.toFixed(2).padStart(5, "0")}.jpg`)) });
    }
  }
  acaba({ capturas });
}

// 1. que cargue cada archivo, por separado, para dar todos los errores de una vez
const comun = join(dir, "video", "comun.js"), carpeta = join(dir, "video", "escenas");
if (existsSync(comun)) try { await import(pathToFileURL(comun).href); } catch (err) { errores.push({ archivo: "video/comun.js", error: explica(err) }); acaba(); }
for (const f of readdirSync(carpeta).filter((x) => x.endsWith(".js")).sort()) {
  const archivo = `video/escenas/${f}`;
  try {
    const m = await import(pathToFileURL(join(carpeta, f)).href);
    if (typeof m.pinta !== "function") throw new Error("No exporta pinta(c, t).");
    cuando(m.empieza ?? 0);
  } catch (err) { errores.push({ archivo, error: explica(err) }); }
}
if (errores.length) acaba();

// 2. que se dibuje entera: cuatro veces por segundo y en sus extremos
const v = await abre(dir).catch((err) => { errores.push({ archivo: "escenas.json", error: err.message }); acaba(); });
const est = prepara(v), plan = existsSync(join(dir, "escenas.json")) ? json.lee(join(dir, "escenas.json")) : [];
for (const s of v.escenas) {
  // mientras faltan escenas por escribir, la última no se alarga hasta el final
  const i = plan.findIndex((x) => x.archivo === s.archivo), sig = plan[i + 1];
  const fin = i >= 0 && sig ? Math.min(s.acaba, cuando(sig.empieza)) : s.acaba;
  s.hasta = Math.max(s.empieza + 0.1, fin);
  const toca = i > 0 ? cuando(plan[i].empieza) : 0;
  if (i >= 0 && Math.abs(s.empieza - toca) > 0.05) { errores.push({ archivo: `video/escenas/${s.archivo}`, error: `Empieza en ${s.empieza.toFixed(2)} s y tiene que empezar en ${toca.toFixed(2)}: export const empieza = ${JSON.stringify(plan[i].empieza)};` }); continue; }
  const ts = [s.empieza + 0.001];
  for (let t = s.empieza + 0.25; t < s.hasta - 0.02; t += 0.25) ts.push(t);
  ts.push(s.hasta - 0.02);
  const inicio = performance.now();
  let vacios = 0, quietos = 0, antes = null, ahora = 0;
  const lejos = [], cerca = []; // las manos que se piden donde un brazo no llega
  memoria.quejas = (q) => (q.cerca ? cerca : lejos).push({ ...q, t: ahora });
  try {
    for (const t of ts) {
      ahora = t;
      const h = huella(v, est, t);
      const media = h.reduce((a, b) => a + b, 0) / h.length, vario = h.reduce((a, b) => a + (Math.abs(b - media) > 14 ? 1 : 0), 0) / h.length;
      if (vario < 0.05) vacios++;
      if (antes && h.every((x, k) => Math.abs(x - antes[k]) < 2)) quietos++;
      antes = h;
    }
  } catch (err) { errores.push({ archivo: `video/escenas/${s.archivo}`, error: explica(err) }); continue; }
  const ms = (performance.now() - inicio) / ts.length;
  for (const [l, que] of [[lejos, "no llega a donde le pides: acerca a la persona"], [cerca, "señala algo que tiene encima: separa a la persona"]]) if (l.length > 1) { const p = l.reduce((a, b) => (b.falta > a.falta ? b : a)); avisos.push(`${s.id}: a los ${p.t.toFixed(1)} s la mano${p.mano} ${que} unos ${Math.round(p.falta)} px.`); }
  if (ms > 250) avisos.push(`${s.id}: cada fotograma tarda ${Math.round(ms)} ms (máximo 100). Menos e.objeto por partícula: júntalas en uno solo.`);
  if (vacios > ts.length * 0.2) avisos.push(`${s.id}: la pantalla está casi vacía en ${vacios} de ${ts.length} momentos. Más grande y con su sitio dibujado.`);
  if (quietos > ts.length * 0.35) avisos.push(`${s.id}: no se mueve nada en ${quietos} de ${ts.length} momentos. La cosa principal tiene que hacer algo toda la frase.`);
}
if (errores.length) acaba();

// 3. la lámina de las que se piden, grande para que se vea bien
const quiero = cuales.split(",").filter(Boolean), ts = [];
for (const s of v.escenas.filter((x) => quiero.includes(x.id))) reparte(s.empieza + 0.02, s.hasta - 0.03, 6).forEach((t, i) => ts.push(i ? t : { t, nota: s.id.slice(0, 20) }));
let hoja = null;
if (ts.length) hoja = guarda(lamina(v, est, ts, { ancho: 250, columnas: 6, titulo: `${basename(dir)}: seis momentos de cada escena, del principio al final` }), join(dir, "revisar", "lote.jpg"));
acaba({ hoja, escenas: v.escenas.map((s) => ({ id: s.id, empieza: s.empieza, acaba: s.hasta })) });
