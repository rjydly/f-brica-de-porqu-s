// La voz de los vídeos hechos a mano («aMano» en su auto.json) que aún no la tienen: lo lanza .github/workflows/veu.yml.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { CASA, ff, json } from "../nucleo/base.mjs";
import { corre as voz } from "../ordenes/voz.mjs";
import { todos } from "./calendario.mjs";
import { Gemini } from "./gemini.mjs";

const videos = join(CASA, "videos"), g = new Gemini(process.env.GEMINI_API_KEY);
let mal = 0;
// Primero los que tienen «pronto» en su auto.json, y luego los que caducan: la cuota gratis da para unas 10 voces al día.
const faltan = todos(videos).filter(({ nombre: n, estado: e }) => e.aMano && !e.descartado && !existsSync(join(videos, n, "voz", "voz.mp3"))).sort((a, b) => !!b.estado.pronto - !!a.estado.pronto || (a.estado.caduca || "9999").localeCompare(b.estado.caduca || "9999"));
for (const { nombre } of faltan) {
  const dir = join(videos, nombre), guion = json.lee(join(dir, "guion.json"));
  console.log(`\n── ${nombre} ──`);
  guion.voz = { ...guion.voz, ...(process.env.GEMINI_VOZ ? { gemini: process.env.GEMINI_VOZ } : {}), ...(process.env.GEMINI_TONO ? { tono: process.env.GEMINI_TONO } : {}) };
  json.escribe(join(dir, "guion.json"), guion);
  try {
    await voz({ libres: [dir], marcas: { motor: "gemini" } }, { gemini: g });
    ff(["-i", join(dir, "voz", "voz.wav"), "-c:a", "libmp3lame", "-b:a", "128k", join(dir, "voz", "voz.mp3")]);
  } catch (err) {
    console.log(`✗ ${err.message}`);
    mal++;
    if (err.ajeno) break; // sin cuota o saturado: las que falten, la próxima vez
  }
}
if (mal) process.exit(1);
