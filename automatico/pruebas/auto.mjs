// Prueba entera de la orden auto, sin clave ni cuota: tres ejecuciones contra gemini-falso.mjs, como tres días seguidos.
//   node automatico/pruebas/auto.mjs     (todo en una copia temporal, que borra al acabar)
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { CASA, json } from "../../nucleo/base.mjs";
import { separa, vigila } from "../archivos.mjs";
import * as P from "../prompts.mjs";
import { lee as leeReferente } from "../referente.mjs";
import { paginas as webPaginas, viral } from "../tavily.mjs";
import { toca } from "../toca.mjs";
import { aTexto, esOficial, masLeido } from "../wikipedia.mjs";

// ---- lo pequeño
const r = separa("hola\n=== ARCHIVO a.js ===\n```js\nuno\n```\n=== FIN ===\n=== ARCHIVO b.js ===\ndos", { cortado: true });
assert.deepEqual([...r.archivos], [["a.js", "uno\n"]]);
assert.equal(r.aMedias, "b.js");
const E = "video/escenas/01-a.js", cabeza = 'import * as p from "#pincel";\nimport { x } from "../comun.js";\n';
assert.deepEqual(vigila(E, cabeza + 'const s = "process"; // fetch\nconst u = "#aabbcc";'), []);
for (const malo of ['import fs from "node:fs";', 'import "net";', 'export * from "./../../x.js";', "Math.random()", "await import(x)", "process.env", "new Function('x')", "[].constructor", "p.imagen('x')", "`${globalThis}`"]) assert.ok(vigila(E, cabeza + malo).length, malo);

assert.ok(esOficial("https://www.weather.gov/safety/lightning") && ["http://weather.gov/", "https://weather.gov.evil.com/", "https://noweather.gov/", "https://weather.gov:8443/", "nada"].every((x) => !esOficial(x)));
assert.equal(aTexto("<head><style>x</style></head><p>Don&#39;t   run.</p><script>a<b</script><li>Go <b>in</b></li>"), "Don't run.\nGo in");
assert.deepEqual(leeReferente('<script>var ytInitialData = {"a":[{"shortsLockupViewModel":{"accessibilityText":"HOT, COLD? NEVER RUN, 1.3 million views - play Short"}}]};</script>'), [{ titulo: "HOT, COLD? NEVER RUN", vistas: 1300000 }]);
for (const red of Object.keys(P.REDES)) assert.ok(P.sistemaGuion({ idioma: "en", red }).includes(P.temasDe(red)));
for (const red of Object.keys(P.REDES)) assert.ok(P.sistemaGuion({ idioma: "en", red }).includes("Your short friend writes it."), "el guion aprobado llega a quien escribe");
const { todos: fs, torn } = P.formatos("instagram");
assert.ok(fs.size >= 5 && torn.length >= fs.size && torn[0] === "A" && [...fs.keys()].every((x) => torn.includes(x)), "los formatos de Instagram se leen y todos tienen turno");
assert.equal(P.formatoDe("youtube").fuentes, "amb");
assert.match(P.pideTema({ hechos: [], idioma: "en", formato: fs.get("E"), actualidad: [{ titulo: "Dune", vistas: 2e6, que: "film" }] }), /formato de hoy: E[\s\S]*2\.0 M · Dune \(film\)/);
assert.deepEqual(masLeido({ mostread: { articles: [["Dune", "2026 film"], ["Deaths in 2026", ""], ["Ana", "Actress (born 1996)"], ["Bo", "Painter (1902–1984)"], ["X", "1996 unsolved murder"], ["Y", "American politician"]].map(([t, d]) => ({ titles: { normalized: t }, views: 5, description: d })) } }), [{ titulo: "Dune", vistas: 5, que: "2026 film" }]);
const sd = P.sistemaDibujo({ estilo: "viva" });
for (const x of ["p.persona", "p.multitud", "p.movil", "nora", "cuello", "ahogo", "01-agua.js"]) assert.ok(sd.includes(x), x);

const ej = spawnSync(process.execPath, [join(CASA, "automatico", "prueba.mjs"), join(CASA, "ejemplo", "aceite"), "escenas"], { encoding: "utf8" });
assert.deepEqual(JSON.parse(ej.stdout.trim().split("\n").at(-1)).errores, [], "el ejemplo de personas se dibuja entero");

// ---- lo entero
// Todo en copias sin vídeos: los que están a medias en la carpeta de verdad no se tocan.
const copias = [];
function copia() {
  const casa = join(mkdtempSync(join(tmpdir(), "fabrica-")), "casa"), fuera = new Set(["node_modules", ".git", "videos", "salida"]);
  cpSync(CASA, casa, { recursive: true, filter: (x) => !(fuera.has(basename(x)) && join(CASA, basename(x)) === x) });
  symlinkSync(join(CASA, "node_modules"), join(casa, "node_modules"));
  json.escribe(join(casa, "produccio.json"), { activa: true, alDia: 2 }); // en la carpeta de verdad puede estar parada
  copias.push(join(casa, ".."));
  return casa;
}
const puerto = 8790 + (process.pid % 100), env = { ...process.env, GEMINI_API_KEY: "falsa", GEMINI_API_BASE: `http://127.0.0.1:${puerto}`, GEMINI_ESPERA: "0", NO_PROXY: "127.0.0.1", no_proxy: "127.0.0.1", IDEA: "", XARXA: "instagram", ESTILO: "casa", IDIOMA: "es",
  OPENROUTER_API_KEY: "falsa", OPENROUTER_API_BASE: `http://127.0.0.1:${puerto}/or`, TELEGRAM_BOT_TOKEN: "falso", TELEGRAM_CHAT_ID: "1", TELEGRAM_API_BASE: `http://127.0.0.1:${puerto}`, TAVILY_API_KEY: "falsa", TAVILY_API_BASE: `http://127.0.0.1:${puerto}` };
// Sin cuota a medio camino, en una copia sin vídeos: la cola guarda lo que falta y el intento no cuenta.
{
  const casa = copia();
  const f = spawn(process.execPath, [join(CASA, "automatico", "pruebas", "gemini-falso.mjs"), String(puerto + 100)], { stdio: ["ignore", "pipe", "inherit"], env: { ...process.env, SIN_CUOTA: "1" } });
  try {
    await new Promise((ok) => f.stdout.once("data", ok));
    const va = (...a) => spawnSync(process.execPath, [join(casa, "fabrica.mjs"), "auto", ...a], { encoding: "utf8", env: { ...env, GEMINI_API_BASE: `http://127.0.0.1:${puerto + 100}`, OPENROUTER_API_KEY: "", TELEGRAM_BOT_TOKEN: "", TELEGRAM_CHAT_ID: "" } });
    const deja = () => { const [v] = readdirSync(join(casa, "videos")).filter((x) => x !== "cola.json"); return [json.lee(join(casa, "videos", v, "auto.json")), json.lee(join(casa, "videos", "cola.json"))]; };
    const x = va("A: por qué uno | F: qué dos");
    assert.equal(x.status, 1, x.stdout + x.stderr);
    assert.match(x.stdout, /⏸[\s\S]*quota gratuïta[\s\S]*continua des d'aquí/);
    let [e, cola] = deja();
    assert.deepEqual([e.hechos, e.intentos, e.formato, cola], [["tema"], 0, "A", [{ red: "instagram", idea: "F: qué dos" }]]);
    assert.match(va("--pendientes").stdout, /Sigo con/);
    [e, cola] = deja();
    assert.deepEqual([e.intentos, cola.length], [0, 1]);
    const y = va("--diario");
    assert.equal(y.status, 0, y.stdout + y.stderr);
    assert.match(y.stdout, /hay vídeos pendientes[\s\S]*⏸/);
    assert.deepEqual(toca(join(casa, "videos")).porque, "hoy ya no queda cuota de Gemini", "no se vuelve a llamar cada hora");
    assert.match(va("Z: no existe|A").stderr, /no tiene el formato Z/);
  } finally { f.kill(); }
}

const falso = spawn(process.execPath, [join(CASA, "automatico", "pruebas", "gemini-falso.mjs"), String(puerto)], { stdio: ["ignore", "pipe", "pipe"] });
let telegram = "";
falso.stderr.on("data", (d) => { telegram += d; process.stderr.write(d); });
await new Promise((ok) => falso.stdout.once("data", ok));
const casa = copia();
const corre = (...a) => { const x = spawnSync(process.execPath, [join(casa, "fabrica.mjs"), "auto", ...a], { env, stdio: "inherit" }); assert.equal(x.status, 0, `auto ${a.join(" ")}`); };
try {
  delete process.env.TAVILY_API_KEY;
  assert.deepEqual(await viral({ log() {} }), [], "sin clave, no busca");
  Object.assign(process.env, { TAVILY_API_KEY: "mala", TAVILY_API_BASE: env.TAVILY_API_BASE, NO_PROXY: "127.0.0.1", no_proxy: "127.0.0.1" });
  let dice = "";
  assert.deepEqual(await webPaginas(["x"], (x) => x, { log: (x) => { dice += x; } }), []);
  assert.match(dice, /401 \(la clave no vale\)/);
  process.env.TAVILY_API_KEY = "falsa";
  assert.equal((await viral()).length, 6);
  corre("A: por qué explotan las palomitas", "--nuevo", "--hasta", "voz"); // un formato que no exige fuentes: Wikipedia puede no contestar
  const nombre = readdirSync(join(casa, "videos"))[0], dir = join(casa, "videos", nombre);
  assert.equal(json.lee(join(dir, "guion.json")).frases.length, 12);
  assert.deepEqual(["motor", "modelo"].map((k) => json.lee(join(dir, "voz", "toma.json"))[k]), ["gemini", "gemini-3.8-flash-tts"], "la voz espera a su modelo");
  assert.match(readFileSync(join(dir, "idea.md"), "utf8"), /https:\/\/ejemplo2\.org\//, "las páginas de la web son fuentes del guion");
  rmSync(join(dir, "voz", "voz.wav")); // lo que no se guarda en el repositorio
  corre("--hasta", "escenas");
  corre();
  const e = json.lee(join(dir, "auto.json")), escenas = readdirSync(join(dir, "video", "escenas"));
  assert.equal(e.hechos.length, 8);
  assert.ok(P.formatos("instagram").todos.has(e.formato), "el formato queda apuntado");
  assert.equal(escenas.length, 9);
  assert.ok(!escenas.some((x) => x.startsWith("08")), "la escena que no se arregla, fuera");
  assert.ok(e.notas.some((x) => x.includes("08-suena")));
  assert.equal(e.uso.filter((x) => x.etapa === "piezas").length, 1);
  assert.ok(existsSync(join(dir, "revisar", "capturas")), "el repaso mira fotogramas grandes");
  assert.ok(e.uso.some((x) => x.fin === "MAX_TOKENS"));
  const de = (m) => [...new Set(e.uso.filter((x) => m.test(x.modelo)).map((x) => x.etapa.split(" ")[0]))];
  assert.deepEqual(de(/glm/), ["tema", "guion", "plan", "efectos"], "los textos, con OpenRouter");
  assert.deepEqual(de(/^gemini-(4|helium)/), ["piezas", "escenas", "repaso"], "la cuota de los que dibujan es para dibujar");
  assert.ok(de(/helium/).length && de(/hydrogen/).length, "si a uno se le acaba la cuota, sigue el otro");
  assert.match(readFileSync(join(dir, "video", "escenas", escenas.find((x) => x.startsWith("05"))), "utf8"), /^(?![\s\S]*empieza2\))/, "el arreglo cambia solo sus líneas");
  assert.ok(e.notas.some((x) => x.includes("s'han desfet")), "un repaso que rompe se deshace");
  assert.ok(existsSync(join(dir, "efectos.js")));
  assert.deepEqual(json.lee(join(dir, "guion.json")).portada, { titular: "Por qué *explotan* las *palomitas*", segundo: 9.5 });
  assert.deepEqual(Object.keys(json.lee(join(casa, "salida", nombre, "publicar.json"))), ["red", "titulo", "texto", "dudas"]);
  const mp4 = join(casa, "salida", nombre, `${nombre}.mp4`);
  assert.ok(statSync(mp4).size > 5e6);
  const dura = Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4], { encoding: "utf8" }).stdout);
  assert.ok(Math.abs(dura - json.lee(join(dir, "voz", "linea.json")).dura) < 0.2, `dura ${dura}`);
  await new Promise((ok) => setTimeout(ok, 200));
  assert.match(telegram, /sendPhoto bien[\s\S]*sendVideo bien[\s\S]*sendMessage bien/, "el vídeo y el informe llegan por Telegram");
  if (process.env.GITHUB_ACTIONS) for (const x of ["videos", "salida"]) cpSync(join(casa, x, nombre), join(CASA, x, nombre), { recursive: true }); // para verlo en Artifacts
  console.log("\n✓ todo bien");
} finally {
  falso.kill();
  for (const x of copias) rmSync(x, { recursive: true, force: true });
}
