// Prueba entera de la orden auto, sin clave ni cuota: tres ejecuciones contra gemini-falso.mjs, como tres días seguidos.
//   node automatico/pruebas/auto.mjs     (borra al acabar lo que ha hecho, salvo en GitHub Actions)
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
import { CASA, json } from "../../nucleo/base.mjs";
import { separa, vigila } from "../archivos.mjs";

// ---- lo pequeño
const r = separa("hola\n=== ARCHIVO a.js ===\n```js\nuno\n```\n=== FIN ===\n=== ARCHIVO b.js ===\ndos", { cortado: true });
assert.deepEqual([...r.archivos], [["a.js", "uno\n"]]);
assert.equal(r.aMedias, "b.js");
const E = "video/escenas/01-a.js", cabeza = 'import * as p from "#pincel";\nimport { x } from "../comun.js";\n';
assert.deepEqual(vigila(E, cabeza + 'const s = "process"; // fetch\nconst u = "#aabbcc";'), []);
for (const malo of ['import fs from "node:fs";', 'import "net";', 'export * from "./../../x.js";', "Math.random()", "await import(x)", "process.env", "new Function('x')", "[].constructor", "p.imagen('x')", "`${globalThis}`"]) assert.ok(vigila(E, cabeza + malo).length, malo);

// ---- lo entero
const antes = existsSync(join(CASA, "videos")) ? readdirSync(join(CASA, "videos")) : [];
const puerto = 8790 + (process.pid % 100), env = { ...process.env, GEMINI_API_KEY: "falsa", GEMINI_API_BASE: `http://127.0.0.1:${puerto}`, GEMINI_ESPERA: "0", NO_PROXY: "127.0.0.1", no_proxy: "127.0.0.1", IDEA: "", ESTILO: "casa", IDIOMA: "es",
  TELEGRAM_BOT_TOKEN: "falso", TELEGRAM_CHAT_ID: "1", TELEGRAM_API_BASE: `http://127.0.0.1:${puerto}` };
const falso = spawn(process.execPath, [join(CASA, "automatico", "pruebas", "gemini-falso.mjs"), String(puerto)], { stdio: ["ignore", "pipe", "pipe"] });
let telegram = "";
falso.stderr.on("data", (d) => { telegram += d; process.stderr.write(d); });
await new Promise((ok) => falso.stdout.once("data", ok));
const corre = (...a) => { const x = spawnSync(process.execPath, [join(CASA, "fabrica.mjs"), "auto", ...a], { env, stdio: "inherit" }); assert.equal(x.status, 0, `auto ${a.join(" ")}`); };
try {
  corre("--nuevo", "--hasta", "voz");
  const nombre = readdirSync(join(CASA, "videos")).find((x) => !antes.includes(x)), dir = join(CASA, "videos", nombre);
  assert.equal(json.lee(join(dir, "guion.json")).frases.length, 12);
  assert.equal(json.lee(join(dir, "voz", "toma.json")).motor, "gemini");
  rmSync(join(dir, "voz", "voz.wav")); // lo que no se guarda en el repositorio
  corre("--hasta", "escenas");
  corre();
  const e = json.lee(join(dir, "auto.json")), escenas = readdirSync(join(dir, "video", "escenas"));
  assert.equal(e.hechos.length, 8);
  assert.equal(escenas.length, 9);
  assert.ok(!escenas.some((x) => x.startsWith("08")), "la escena que no se arregla, fuera");
  assert.ok(e.notas.some((x) => x.includes("08-suena")));
  assert.equal(e.uso.filter((x) => x.etapa === "piezas").length, 1);
  assert.ok(existsSync(join(dir, "revisar", "capturas")), "el repaso mira fotogramas grandes");
  assert.ok(e.uso.some((x) => x.fin === "MAX_TOKENS") && e.uso.some((x) => x.modelo === "gemini-helium"));
  assert.ok(e.notas.some((x) => x.includes("s'han desfet")), "un repaso que rompe se deshace");
  assert.ok(existsSync(join(dir, "efectos.js")));
  const mp4 = join(CASA, "salida", nombre, `${nombre}.mp4`);
  assert.ok(statSync(mp4).size > 5e6);
  const dura = Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4], { encoding: "utf8" }).stdout);
  assert.ok(Math.abs(dura - json.lee(join(dir, "voz", "linea.json")).dura) < 0.2, `dura ${dura}`);
  await new Promise((ok) => setTimeout(ok, 200));
  assert.match(telegram, /sendVideo bien[\s\S]*sendMessage bien/, "el vídeo y el informe llegan por Telegram");
  if (!process.env.GITHUB_ACTIONS) for (const x of [dir, join(CASA, "salida", nombre)]) rmSync(x, { recursive: true });
  console.log("\n✓ todo bien");
} finally { falso.kill(); }
