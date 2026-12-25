// publica: sube a las redes los vídeos que hay en salida/ listos para publicar. Solo cuando se pide.
import { appendFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { CASA, carpetaVideo, json, para } from "../nucleo/base.mjs";
import { conecta, publica } from "../automatico/publica.mjs";
import * as telegram from "../automatico/telegram.mjs";

export const ayuda = `
node fabrica.mjs publica [<video>] [--comprueba]

Publica en las redes, con su miniatura, el vídeo de salida/<video>/ (o todos los que haya allí con publicar.json).
Lo que ya está publicado (videos/<video>/publicado.json) no se repite.
--comprueba: no publica nada; dice qué cuentas hay conectadas en Zernio, bundle.social y Buffer.
`;

export async function corre({ libres, marcas }) {
  const lineas = [], servicios = await conecta((x) => { lineas.push(x); console.log(x); });
  if (marcas.comprueba) {
    if (!lineas.length) lineas.push("Encara no hi ha cap clau per publicar (ZERNIO_API_KEY, BUNDLE_SOCIAL_API_KEY, BUFFER_ACCESS_TOKEN).");
    return dice(`Comptes per publicar:\n${lineas.join("\n")}`);
  }
  const salida = join(CASA, "salida");
  const cuales = libres.length ? libres : existsSync(salida) ? readdirSync(salida).filter((x) => existsSync(join(salida, x, "publicar.json"))) : [];
  if (!cuales.length) { console.log("No hay nada que publicar."); return; }
  if (!lineas.length && !libres.length) { console.log("Encara no hi ha cap clau per publicar (README.md): el vídeo només s'ha enviat per Telegram."); return; }
  if (!servicios.length) { await dice(`No s'ha publicat res: cap servei respon.\n${lineas.join("\n")}`); para("No hay ninguna clave para publicar que funcione."); }
  let mal = false;
  for (const x of cuales) {
    const dir = carpetaVideo(x), nombre = dir.split(/[\\/]/).pop(), carpeta = join(salida, nombre);
    if (!existsSync(join(carpeta, "publicar.json"))) para(`Falta salida/${nombre}/publicar.json: node fabrica.mjs auto --publicable ${nombre}`);
    const d = json.lee(join(carpeta, "publicar.json"));
    if (d.dudas && !libres.length) { await dice(`«${d.titulo}» no s'ha publicat sol perquè té dades per comprovar. Si ho veus bé, publica'l amb Run workflow (mode «publica», vídeo ${nombre}).`); continue; }
    const r = await publica(carpeta, join(dir, "publicado.json"), { servicios });
    if (r.some((l) => !l.startsWith("✓"))) mal = true;
    await dice(`Publicació de «${d.titulo}»\n${r.join("\n")}`);
  }
  if (mal) process.exitCode = 1;
}

async function dice(texto) {
  console.log(`\n${texto}`);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, texto.replace(/\n/g, "  \n") + "\n\n");
  await telegram.mensaje(texto);
}
