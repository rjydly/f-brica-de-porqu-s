// portada: la miniatura del vídeo, con su titular y su mejor momento.
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { carpetaVideo, json, para } from "../nucleo/base.mjs";
import { portada, rotulo } from "../nucleo/portada.mjs";
import { abre } from "../nucleo/video.mjs";

export const ayuda = `
node fabrica.mjs portada <video> [--titular "Why the ugly guy wins"] [--segundo 12.4]

Hace la miniatura en <video>/revisar/portada.jpg. El fotograma sale desenfocado y oscuro, con el titular en
mayúsculas y la marca en el centro. El titular y el segundo se quedan en guion.json, y «render» la vuelve a hacer con ellos en salida/<video>/portada.jpg.
`;

export async function corre({ libres, marcas }) {
  const dir = carpetaVideo(libres[0]), ruta = join(dir, "guion.json"), g = json.lee(ruta), p = { ...g.portada };
  if (marcas.titular) p.titular = String(marcas.titular);
  if (marcas.segundo !== undefined) p.segundo = Number(marcas.segundo);
  if (!rotulo(p.titular)) para('Falta el titular: --titular "Why the ugly guy wins"');
  if (p.segundo !== undefined && !(p.segundo >= 0)) para("--segundo es un número de segundos.");
  json.escribe(ruta, { ...g, portada: p });
  mkdirSync(join(dir, "revisar"), { recursive: true });
  console.log(portada(await abre(dir), p, join(dir, "revisar", "portada.jpg")));
}
