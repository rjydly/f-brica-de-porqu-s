// Prueba los modelos de OpenRouter con los encargos de verdad de un vídeo ya hecho: guion, plan y sonidos, con los mismos
// mensajes y las mismas comprobaciones que la fábrica, para leer el resultado al lado del de Gemini. No toca el vídeo.
//   node automatico/compara.mjs <modelo> [guion,plan,efectos] [vídeo]
import { cpSync, existsSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { CASA, json } from "../nucleo/base.mjs";
import { Trabajo } from "../ordenes/auto.mjs";
import { Gemini } from "./gemini.mjs";
import { OpenRouter } from "./openrouter.mjs";

const [modelo, cuales = "guion,plan,efectos", video = "2026-12-22-power-line-car"] = process.argv.slice(2);
const QUITA = { guion: ["guion.md", "guion.json", "idea.md", "pie.txt", "plan.md", "escenas.json", "video"], plan: ["plan.md", "escenas.json", "video", "efectos.js"], efectos: ["efectos.js", "sonidos"] };
const DEJA = { guion: ["guion.md", "idea.md", "pie.txt"], plan: ["plan.md", "escenas.json"], efectos: ["efectos.js"] };
const resumen = [];

for (const paso of cuales.split(",").map((x) => x.trim()).filter((x) => QUITA[x])) {
  const dir = join(CASA, "videos", `prova-${paso}-${modelo.replace(/[^\w]+/g, "-")}`);
  rmSync(dir, { recursive: true, force: true });
  cpSync(join(CASA, "videos", video), dir, { recursive: true });
  const estado = json.lee(join(dir, "auto.json"));
  for (const f of QUITA[paso]) rmSync(join(dir, f), { recursive: true, force: true });
  // sin Gemini detrás: si este modelo no puede, se tiene que ver
  const g = new Gemini("ninguna"), otro = new OpenRouter(process.env.OPENROUTER_API_KEY, { modelos: [modelo] });
  g.genera = async (etapa, op) => {
    const r = await otro.genera(etapa, op, g.uso);
    if (!r) throw new Error(`${modelo} no ha contestado${otro.agotado ? `: ${otro.agotado}` : ""}`);
    return r;
  };
  const t = new Trabajo(g, { dir, estado: { ...estado, uso: [], notas: [], hechos: [] } }), desde = Date.now();
  let mal = "";
  if (paso === "plan") { // solo el plan: las piezas que vienen detrás son dibujo, y las hace Gemini 4
    const pide = t.pideHasta.bind(t);
    let p;
    t.pideHasta = async (...x) => (p ??= await pide(...x));
  }
  try {
    if (paso === "guion" && !existsSync(join(dir, "guion.json"))) cpSync(join(CASA, "videos", video, "guion.json"), join(dir, "guion.json"));
    await t[paso]();
  } catch (err) { mal = String(err.message).split("\n")[0]; }
  for (const f of mal ? [] : DEJA[paso]) if (existsSync(join(dir, f))) console.log(`\n>>>>> ${paso} · ${modelo} · ${f}\n${readFileSync(join(dir, f), "utf8")}\n<<<<<`);
  const suma = (k) => g.uso.reduce((n, x) => n + x[k], 0);
  resumen.push(`${paso}: ${mal ? `NO (${mal})` : "sí"} · ${g.uso.length} respuestas · ${Math.round((Date.now() - desde) / 1000)} s · ${suma("entrada")} de entrada, ${suma("salida")} de salida, ${suma("piensa")} pensando${t.e.notas.map((x) => `\n    nota: ${x}`).join("")}`);
  rmSync(dir, { recursive: true, force: true });
}
console.log(`\n===== ${modelo}\n${resumen.join("\n")}\npeticiones gratuitas de hoy: ${JSON.stringify(await new OpenRouter(process.env.OPENROUTER_API_KEY).quedan())}`);
