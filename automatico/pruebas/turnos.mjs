// node automatico/pruebas/turnos.mjs   Qué toca a cada hora, y las esperas cuando un modelo no tiene cuota y el otro está saturado.
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { json } from "../../nucleo/base.mjs";
import { aplica, separa } from "../archivos.mjs";
import { Gemini } from "../gemini.mjs";
import { OpenRouter } from "../openrouter.mjs";
import { diaCuota, orden, toca } from "../toca.mjs";

const v = mkdtempSync(join(tmpdir(), "turnos-")), a = (x) => new Date(`2026-12-${x}Z`), pon = (n, e) => { mkdirSync(join(v, n), { recursive: true }); json.escribe(join(v, n, "auto.json"), { hechos: ["render"], intentos: 1, red: "youtube", ...e }); };
const nuevas = (d) => toca(v, a(d)).nuevas.join();
try {
  assert.equal(diaCuota(a("24T03:00")), "2026-12-23", "el día es el de California");
  assert.deepEqual([nuevas("23T08:13"), nuevas("23T10:13"), nuevas("23T14:13"), nuevas("24T03:00")], ["", "youtube", "youtube,instagram", "youtube,instagram"]);
  pon("a", { dia: "2026-12-23" });
  assert.deepEqual([nuevas("23T10:13"), nuevas("24T03:00"), nuevas("24T10:13")], ["", "instagram", "youtube"]);
  pon("b", { dia: "2026-12-23", red: "instagram", deCola: true });
  assert.equal(nuevas("23T14:13"), "instagram", "uno de la cola no es el del día");
  assert.equal(toca(v, a("23T10:13")).pendiente, false);
  pon("c", { hechos: ["tema"], dia: "2026-12-22" });
  assert.equal(toca(v, a("23T08:13")).pendiente, true);
  pon("c", { hechos: ["tema"], dia: "2026-12-22", intentos: 4 });
  assert.equal(toca(v, a("23T08:13")).pendiente, false);
  json.escribe(join(v, "cola.json"), [{ red: "instagram", idea: "x" }]);
  assert.equal(toca(v, a("23T08:13")).pendiente, true);
  json.escribe(join(v, "estat.json"), { sinCuota: "2026-12-23" });
  assert.deepEqual([toca(v, a("24T03:00")).pendiente, toca(v, a("24T08:13")).pendiente], [false, true]);
} finally { rmSync(v, { recursive: true, force: true }); }

assert.deepEqual([{ dir: "b", estado: {} }, { dir: "c", estado: { urgente: true } }, { dir: "a", estado: {} }].sort(orden).map((x) => x.dir), ["c", "a", "b"], "primero el que tiene fecha");

// Los cambios de unas líneas
const c = separa("REPASO: 1 s, a → b\n=== CAMBIO video/comun.js ===\n<<<<<<< ANTES\n  uno\n=======\n  UNO\n  más\n>>>>>>> DESPUES\n<<<<<<< ANTES\ntres\n=======\n>>>>>>> DESPUES\n=== FIN ===\n").cambios.get("video/comun.js");
assert.equal(aplica("uno\ndos\ntres\nfin", c).texto, "  UNO\n  más\ndos\nfin");
assert.match(aplica("uno\nuno\ntres", c).mal, /2 veces/);
assert.match(aplica("nada", c).mal, /no están/);
assert.match(aplica("nada", []).mal, /ningún bloque/);

// Uno sin cuota y el otro saturado (hasta descansando de antes): se espera al que queda
const pedidos = [];
let vuelve = 3, otros = 0;
const s = createServer((req, res) => {
  req.resume(); req.on("end", () => {
    const manda = (x, n = 200) => { res.writeHead(n, { "content-type": "application/json" }); res.end(JSON.stringify(x)); };
    if (req.url === "/or/models") return manda({ data: [{ id: "a/b:free" }] });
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
  vuelve = 99;
  await assert.rejects(new Gemini("falsa", { modelos: ["uno", "dos"] }).chat("s").di("plan", "x"), (e) => e.ajeno === true && !e.cuota);
  await assert.rejects(new Gemini("falsa", { modelos: ["dos"] }).chat("s").di("plan", "x"), (e) => e.ajeno === true && e.cuota === true);
  console.log("✓ los turnos y las esperas van bien");
} finally { s.close(); }
