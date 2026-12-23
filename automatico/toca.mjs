// Qué toca hacer ahora. GitHub lanza los horarios con horas de retraso, o ni los lanza: por eso se mira cada hora y aquí se
// decide, con lo que hay guardado en videos/. Sin dependencias: se mira antes de instalar nada.
//   node automatico/toca.mjs   → «si» o «no», y por qué
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const INTENTOS = 4;
// De los que están a medias, primero los que tienen fecha («urgente»: true en su auto.json) y luego el más antiguo.
export const orden = (a, b) => !!b.estado.urgente - !!a.estado.urgente || (a.dir < b.dir ? -1 : 1);
// Un vídeo nuevo al día de cada red, desde esta hora de California (la cuota de Gemini se renueva allí a medianoche).
const HORAS = { youtube: 2, instagram: 6 }; // las 11 y las 15 en Barcelona
const enCalifornia = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).format(d).split(", ");
export const diaCuota = (d = new Date()) => enCalifornia(d)[0];

const lee = (r, nada) => (existsSync(r) ? JSON.parse(readFileSync(r, "utf8")) : nada);

// { pendiente, nuevas, porque }: si hay algo a medias o en la cola, y las redes a las que hoy les falta su vídeo.
export function toca(videos, d = new Date()) {
  const [dia, hora] = enCalifornia(d), estado = lee(join(videos, "estat.json"), {});
  if (estado.sinCuota === dia) return { pendiente: false, nuevas: [], porque: "hoy ya no queda cuota de Gemini" };
  const todos = existsSync(videos) ? readdirSync(videos).map((x) => lee(join(videos, x, "auto.json"))).filter(Boolean) : [];
  const pendiente = lee(join(videos, "cola.json"), []).length > 0 || todos.some((e) => !e.hechos.includes("render") && e.intentos < INTENTOS);
  const nuevas = Object.keys(HORAS).filter((red) => Number(hora) >= HORAS[red] && !todos.some((e) => (e.red || "youtube") === red && !e.deCola && (e.dia || e.creado) === dia));
  return { pendiente, nuevas, porque: [pendiente && "hay vídeos pendientes", nuevas.length && `falta el de hoy: ${nuevas.join(", ")}`].filter(Boolean).join(" · ") || "hoy ya está todo hecho" };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const x = toca(join(dirname(fileURLToPath(import.meta.url)), "..", "videos"));
  console.error(x.porque);
  console.log(x.pendiente || x.nuevas.length ? "si" : "no");
}
