// Qué toca hacer ahora: vídeos sin parar, mientras quede cuota de Gemini y produccio.json diga «activa». GitHub lanza los horarios
// con horas de retraso, o ni los lanza: por eso se mira muchas veces y aquí se decide, con lo que hay guardado en videos/.
// Sin dependencias: se mira antes de instalar nada.
//   node automatico/toca.mjs   → «si» o «no», y por qué
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { INTENTOS, REDES, lee, produccion, todos } from "./calendario.mjs";
import { existsSync } from "node:fs";

export { INTENTOS };
// De los que están a medias, primero los que tienen fecha («urgente»: true en su auto.json) y luego el más antiguo.
export const orden = (a, b) => !!b.estado.urgente - !!a.estado.urgente || (a.dir < b.dir ? -1 : 1);
// La cuota de Gemini se renueva a medianoche de California.
export const diaCuota = (d = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

// { pendiente, red, porque }: si hay algo a medias o en la cola, y para qué red es el siguiente vídeo nuevo (la que tiene menos guardados).
export function toca(videos, d = new Date()) {
  const nada = (porque) => ({ pendiente: false, red: null, porque });
  if (!produccion(videos).activa) return nada("la producción está parada (produccio.json)");
  if (lee(join(videos, "estat.json"), {}).sinCuota === diaCuota(d)) return nada("hoy ya no queda cuota de Gemini");
  const cola = lee(join(videos, "cola.json"), []), v = todos(videos).filter(({ estado }) => !estado.descartado);
  const pendiente = cola.length > 0 || v.some(({ estado: e }) => !e.aMano && !e.hechos.includes("render") && e.intentos < INTENTOS);
  const tiene = (red) => cola.filter((x) => x.red === red).length + v.filter(({ nombre, estado: e }) => (e.red || "youtube") === red && !existsSync(join(videos, nombre, "publicado.json")) && (e.hechos.includes("render") || e.intentos < INTENTOS)).length;
  const red = Object.keys(REDES).sort((a, b) => tiene(a) - tiene(b))[0];
  return { pendiente, red, porque: `${pendiente ? "hay vídeos pendientes; después, " : ""}uno nuevo de ${REDES[red]} (guardados: ${Object.keys(REDES).map((r) => `${tiene(r)} de ${REDES[r]}`).join(", ")})` };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const x = toca(join(dirname(fileURLToPath(import.meta.url)), "..", "videos"));
  console.error(x.porque);
  console.log(x.red ? "si" : "no");
}
