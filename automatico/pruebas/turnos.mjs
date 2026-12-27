// node automatico/pruebas/turnos.mjs   Qué toca hacer, el calendario y las esperas cuando un modelo no tiene cuota y el otro está saturado.
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { json } from "../../nucleo/base.mjs";
import { aplica, separa } from "../archivos.mjs";
import { Gemini } from "../gemini.mjs";
import { MODELOS_TEXTO, OpenRouter, saca } from "../openrouter.mjs";
import { calendario, escribeCalendario } from "../calendario.mjs";
import { diaCuota, orden, toca } from "../toca.mjs";

const tmp = mkdtempSync(join(tmpdir(), "turnos-")), v = join(tmp, "videos"), a = (x) => new Date(`2026-12-${x}Z`), hoy = a("23T10:13");
const pon = (n, e) => { mkdirSync(join(v, n), { recursive: true }); json.escribe(join(v, n, "auto.json"), { hechos: ["render"], intentos: 1, red: "youtube", creado: "2026-12-20", ...e }); };
try {
  assert.equal(diaCuota(a("24T03:00")), "2026-12-23", "el día es el de California");
  // Vídeos sin parar: para la red que tenga menos guardados
  assert.deepEqual([toca(v, hoy).red, toca(v, hoy).pendiente], ["youtube", false]);
  pon("a");
  assert.equal(toca(v, hoy).red, "instagram");
  pon("b", { red: "instagram", hechos: ["tema"] });
  assert.deepEqual([toca(v, hoy).red, toca(v, hoy).pendiente], ["youtube", true], "uno a medias también cuenta");
  pon("b", { red: "instagram", hechos: ["tema"], intentos: 4 });
  assert.deepEqual([toca(v, hoy).red, toca(v, hoy).pendiente], ["instagram", false], "uno que ha fallado cuatro veces, no");
  json.escribe(join(v, "cola.json"), [{ red: "instagram", idea: "x" }]);
  assert.equal(toca(v, hoy).pendiente, true);
  json.escribe(join(v, "estat.json"), { sinCuota: "2026-12-23" });
  assert.deepEqual([toca(v, a("24T03:00")).red, toca(v, a("24T08:13")).red], [null, "youtube"], "sin cuota, hasta el día siguiente");
  json.escribe(join(tmp, "produccio.json"), { activa: false });
  assert.deepEqual([toca(v, a("24T08:13")).red, toca(v, a("24T08:13")).pendiente], [null, false], "parada, ni lo que está a medias");
  // El calendario: dos al día por red desde mañana; lo que caduca, delante, y si no llega, aparte
  json.escribe(join(tmp, "produccio.json"), { activa: true, alDia: 2 });
  pon("c", { creado: "2026-12-21" }); pon("d", { creado: "2026-12-22" }); pon("e", { creado: "2026-12-22", caduca: "2026-12-24" }); pon("f", { caduca: "2026-12-23" }); pon("g", { descartado: "x" }); pon("h"); json.escribe(join(v, "h", "publicado.json"), {});
  const k = calendario(v, hoy);
  assert.deepEqual(k.listos.map((x) => `${x.nombre} ${x.dia} ${x.turno}`), ["e 2026-12-24 1", "a 2026-12-24 2", "c 2026-12-25 1", "d 2026-12-25 2"]);
  assert.deepEqual([k.tarde.map((x) => x.nombre), k.libre], [["f"], { youtube: "2026-12-26", instagram: "2026-12-24" }]);
  pon("i", { creado: "2026-12-20", desde: "2026-12-26" }); // no sale antes de su día, y los demás le pasan
  const l = calendario(v, hoy);
  assert.deepEqual([l.listos.map((x) => `${x.nombre} ${x.dia} ${x.turno}`).slice(2), l.libre.youtube], [["c 2026-12-25 1", "d 2026-12-25 2", "i 2026-12-26 1"], "2026-12-26"]);
  rmSync(join(v, "i"), { recursive: true });
  json.escribe(join(v, "h", "publicado.json"), { youtube: { programado: "2026-12-24T09:14:00.000Z" } }); // un hueco ya dado: no se ofrece otra vez
  assert.deepEqual(calendario(v, hoy).listos.map((x) => `${x.nombre} ${x.dia} ${x.turno}`), ["e 2026-12-24 2", "a 2026-12-25 1", "c 2026-12-25 2", "d 2026-12-26 1"]);
  escribeCalendario(v, hoy);
  assert.match(readFileSync(join(v, "CALENDARI.md"), "utf8"), /dijous, 24 de desembre, 10:14 · YouTube: \[h\]/);
  json.escribe(join(v, "h", "publicado.json"), {});
  escribeCalendario(v, hoy);
  assert.match(readFileSync(join(v, "CALENDARI.md"), "utf8"), /\| dijous, 24 de desembre \| \[e\]\(e\/\) \| \[a\]\(a\/\) \| — \| — \|[\s\S]*Ja no hi arriben a temps[\s\S]*\[f\]/);
} finally { rmSync(tmp, { recursive: true, force: true }); }

assert.deepEqual([{ dir: "b", estado: {} }, { dir: "c", estado: { urgente: true } }, { dir: "a", estado: {} }].sort(orden).map((x) => x.dir), ["c", "a", "b"], "primero el que tiene fecha");

// Los cambios de unas líneas
const c = separa("REPASO: 1 s, a → b\n=== CAMBIO video/comun.js ===\n<<<<<<< ANTES\n  uno\n=======\n  UNO\n  más\n>>>>>>> DESPUES\n<<<<<<< ANTES\ntres\n=======\n>>>>>>> DESPUES\n=== FIN ===\n").cambios.get("video/comun.js");
assert.equal(aplica("uno\ndos\ntres\nfin", c).texto, "  UNO\n  más\ndos\nfin");
assert.match(aplica("uno\nuno\ntres", c).mal, /2 veces/);
assert.match(aplica("nada", c).mal, /no están/);
assert.match(aplica("nada", []).mal, /ningún bloque/);

// Un JSON sin los «false» vale
assert.equal(saca('Aquí va: {"l":[{"a":"x"}]}', { type: "object", required: ["l"], properties: { l: { type: "array", items: { type: "object", required: ["a", "b"], properties: { a: { type: "string" }, b: { type: "boolean" } } } } } }).json, '{"l":[{"a":"x","b":false}]}');

// Uno sin cuota y el otro saturado (hasta descansando de antes): se espera al que queda
const pedidos = [];
let vuelve = 3, otros = 0, catalogo = [];
const gratis = (id, elo, mas) => ({ id, context_length: 1e6, top_provider: { max_completion_tokens: 65536 }, benchmarks: { design_arena: [1, 2, 3].map(() => ({ arena: "models", elo })) }, ...mas });
const s = createServer((req, res) => {
  req.resume(); req.on("end", () => {
    const manda = (x, n = 200) => { res.writeHead(n, { "content-type": "application/json" }); res.end(JSON.stringify(x)); };
    if (req.url === "/or/models") return manda({ data: [{ id: "a/b:free" }, ...catalogo] });
    if (req.url === "/or/chat/completions") { otros++; return manda({ error: { code: 429, message: "Rate limit exceeded: free-models-per-day" } }, 429); }
    if (req.url.startsWith("/models?")) return manda({ models: ["uno", "dos"].map((x) => ({ name: `models/${x}`, supportedGenerationMethods: ["generateContent"] })) });
    const m = /models\/(\w+):/.exec(req.url)[1];
    pedidos.push(m);
    if (m === "dos") return manda({ error: { message: "quota", details: [{ quotaId: "GenerateRequestsPerDayPerProjectPerModel-FreeTier" }] } }, 429);
    if (pedidos.filter((x) => x === "uno").length < vuelve) return manda({ error: { message: "high demand" } }, 503);
    manda({ candidates: [{ content: { parts: [{ text: "hola" }] }, finishReason: "STOP" }] });
  });
});
await new Promise((ok) => s.listen(0, "127.0.0.1", ok));
Object.assign(process.env, { GEMINI_API_BASE: `http://127.0.0.1:${s.address().port}`, GEMINI_ESPERA: "0", OPENROUTER_API_BASE: `http://127.0.0.1:${s.address().port}/or`, NO_PROXY: "127.0.0.1", no_proxy: "127.0.0.1" });
delete process.env.OPENROUTER_API_KEY;
try {
  const g = new Gemini("falsa", { modelos: ["uno", "dos"] }), chat = g.chat("sistema");
  g.saturados.set("uno", Date.now() + 6e5);
  assert.equal((await chat.di("plan", "di hola")).texto, "hola");
  assert.deepEqual(pedidos, ["dos", "uno", "uno", "uno"]);
  // OpenRouter sin peticiones hoy: contesta Gemini, y no se le vuelve a llamar; dibujar ni lo intenta
  const h = new Gemini("falsa", { modelos: ["uno"] });
  h.modelosDibujo = ["uno"]; h.fuera = new OpenRouter("x", { modelos: ["a/b:free"] });
  for (const dibujo of [true, false, false]) assert.equal((await h.chat("s", { dibujo }).di("x", "x")).modelo, "uno");
  assert.equal(otros, 1);
  // Los modelos gratuitos van rotando: si se va el preferido, el mejor de los que dan la talla; si no hay, Gemini
  delete process.env.OPENROUTER_MODELOS;
  const elige = async (...x) => { catalogo = x; const o = new OpenRouter("x"); return { ids: await o.elige().then((y) => y.map((m) => m.id), () => []), avisos: o.avisos.join(" ") }; };
  const flojo = gratis("x/flojo:free", 1118), bueno = gratis("x/bueno:free", 1260), mejor = gratis("x/mejor:free", 1300);
  assert.deepEqual(await elige(flojo, bueno, gratis(MODELOS_TEXTO, 1270)), { ids: [MODELOS_TEXTO, "x/bueno:free"], avisos: "" });
  const sin = await elige(flojo, bueno, mejor, gratis("x/de-pago", 1400), gratis("x/corto:free", 1400, { context_length: 32e3 }));
  assert.deepEqual(sin.ids, ["x/mejor:free", "x/bueno:free"]);
  assert.match(sin.avisos, /ja no és gratis.*x\/mejor/);
  assert.deepEqual((await elige(flojo)).ids, []);
  assert.match((await elige(gratis(MODELOS_TEXTO, 1270, { expiration_date: new Date(Date.now() + 5 * 864e5).toISOString().slice(0, 10) }))).avisos, /deixarà de ser gratis/);
  vuelve = 99;
  await assert.rejects(new Gemini("falsa", { modelos: ["uno", "dos"] }).chat("s").di("plan", "x"), (e) => e.ajeno === true && !e.cuota);
  await assert.rejects(new Gemini("falsa", { modelos: ["dos"] }).chat("s").di("plan", "x"), (e) => e.ajeno === true && e.cuota === true);
  console.log("✓ los turnos y las esperas van bien");
} finally { s.close(); }
