// La voz de Gemini (gratis con la clave de Google AI Studio). Gemini no dice cuándo suena cada palabra: eso lo mide
// Whisper en este ordenador (automatico/palabras.py). Devuelve la misma toma que las otras voces.
import { spawnSync } from "node:child_process";
import { mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CASA, ff, json, para, redondea, secretos } from "./base.mjs";
import { palabrasDe } from "./kokoro.mjs";
import { Gemini } from "../automatico/gemini.mjs";

export const VOZ = "Puck";
// Cómo lo dice: el prompt del creador, con sus palabras. Va aparte del texto (speechMetadata.style), así que no se lee en voz alta.
export const TONO = "don't make huge gaps between sentences. speaking rapidly but evenly, like a narrator of a fast-paced short video. pronounce every word fully and clearly, keep the same speed from start to finish, flow straight from one sentence into the next. natural storyteller with a dry sense of humor, varied intonation, not exaggerated";
export const VOCES = {
  Puck: "animada", Charon: "informativa", Kore: "firme", Fenrir: "con energía", Aoede: "ligera", Leda: "juvenil",
  Orus: "firme, grave", Zephyr: "luminosa",
};
export async function toma(dir, dichos, a, firma, log = () => {}, gemini = null) {
  secretos();
  const g = gemini || new Gemini(process.env.GEMINI_API_KEY);
  const voz = a.gemini || VOZ, idioma = a.idioma || "es", tono = a.tono || TONO;
  const dirVoz = join(dir, "voz"), wav = join(dirVoz, "toma.wav");
  mkdirSync(dirVoz, { recursive: true });
  const palabras = dichos.flatMap(palabrasDe);
  let mejor = null;
  for (let i = 0; i < 2 && !(mejor?.coinciden >= 0.75); i++) { // si se come palabras o dice otras, otra toma
    let r;
    try { r = await g.habla(dichos.join(" "), { voz, tono }); }
    catch (err) { if (mejor) break; throw err; }
    const crudo = join(dirVoz, "crudo.wav"), entra = join(dirVoz, "entra.json"), sale = join(dirVoz, "sale.json");
    guarda(crudo, r);
    json.escribe(entra, { idioma, palabras });
    log(`voz ${voz} (${r.modelo}): midiendo cada palabra…`);
    const w = spawnSync(process.env.PYTHON || "python3", [join(CASA, "automatico", "palabras.py"), crudo, entra, sale], { encoding: "utf8" });
    if (w.status !== 0) para(`No se pudieron medir las palabras de la voz (pip install -r automatico/requirements.txt):\n${String(w.stderr || w.error).slice(-800)}`);
    if (w.stderr.trim()) log(`  ${w.stderr.trim().slice(-2000)}`);
    const m = json.lee(sale);
    log(`  ${Math.round(100 * m.coinciden)} % de las palabras, tal cual`);
    if (!mejor || m.coinciden > mejor.coinciden) { mejor = { ...m, modelo: r.modelo }; renameSync(crudo, wav); }
    for (const f of [crudo, entra, sale]) rmSync(f, { force: true });
  }
  if (mejor.coinciden < 0.5) throw new Error(`La voz no dice el guion (${Math.round(100 * mejor.coinciden)} % de las palabras).`);
  const quita = Math.max(0, mejor.inicio - 0.1); // si dijo algo antes del guion, fuera
  if (quita) { const corta = join(dirVoz, "corta.wav"); ff(["-ss", quita.toFixed(3), "-i", wav, corta]); renameSync(corta, wav); }
  return {
    firma, motor: "gemini", modelo: mejor.modelo, ajustes: { ...a, gemini: voz, tono },
    palabras: mejor.palabras.map((p) => ({ dice: p.dice, desde: redondea(p.desde - quita), hasta: redondea(p.hasta - quita) })),
  };
}

// Los modelos nuevos mandan un wav entero; los de antes, muestras sueltas de 16 bits sin cabecera.
function guarda(ruta, { audio, mime }) {
  if (audio.subarray(0, 4).toString("latin1") === "RIFF") { writeFileSync(ruta, audio); return; }
  const crudo = ruta + ".pcm";
  writeFileSync(crudo, audio);
  ff(["-f", "s16le", "-ar", /rate=(\d+)/.exec(mime)?.[1] || "24000", "-ac", "1", "-i", crudo, ruta]);
  rmSync(crudo);
}
