// Un Gemini de mentira para probar la orden auto sin clave ni cuota: contesta con las piezas del vídeo de ejemplo y se
// equivoca a propósito (sobrecarga, cuota agotada, respuesta cortada, código roto, una escena que no se arregla).
// También hace de OpenRouter (/or), que la primera vez contesta con un JSON a medias. Con SIN_CUOTA=n, después de n peticiones no queda cuota en ningún modelo.
//   node automatico/pruebas/gemini-falso.mjs [puerto]      (lo lanza automatico/pruebas/auto.mjs)
import { TONO } from "../../nucleo/voz-gemini.mjs";
import { readFileSync, readdirSync } from "node:fs";
import { createServer } from "node:http";
import { join } from "node:path";
import { CASA, json } from "../../nucleo/base.mjs";

const EJ = join(CASA, "ejemplo", "palomitas"), lee = (r) => readFileSync(join(EJ, r), "utf8");
const g = json.lee(join(EJ, "guion.json")), md = lee("guion.md");
const se_ve = [...md.matchAll(/^\| \d+ \|.*\| (.*) \|$/gm)].map((m) => m[1]);
const archivos = readdirSync(join(EJ, "video", "escenas")).sort();
const empieza = (f) => { const x = /export const empieza = (.+);/.exec(lee(`video/escenas/${f}`))[1]; return JSON.parse(x); };
const pone = (r, x) => `=== ARCHIVO ${r} ===\n${x.trim()}\n=== FIN ===\n`;
const escena = (f) => pone(`video/escenas/${f}`, lee(`video/escenas/${f}`));
const veces = {}, vez = (k) => (veces[k] = (veces[k] || 0) + 1);
const SIN = { error: { message: "Quota exceeded", details: [{ quotaId: "GenerateRequestsPerDayPerProjectPerModel-FreeTier", quotaValue: "20" }] } };
const ROTA = process.env.ROTA || "08"; // la escena que nunca se arregla

function guion(todo, bien) {
  const fuentes = [...todo.matchAll(/^### (.+)\n(https:\S+)\n(.+)/gm)];
  const datos = fuentes.length ? fuentes.map((f) => ({ dato: "un dato", fuente: f[2], cita: f[3].split(/\s+/).slice(0, 8).join(" ") })) : [{ dato: "un dato", fuente: "sin fuente", cita: "sin fuente" }];
  const frases = g.frases.map((x, i) => ({ dice: x.dice, resalta: x.resalta, se_ve: se_ve[i], gancho: !!x.gancho }));
  if (!bien) frases[6].dice = frases[6].dice.replace("ciento ochenta", "180");
  const gancho = { frases: g.frases.slice(0, 2).map((x) => x.dice), primer_segundo: "un grano revienta", pega: "ninguna" };
  return JSON.stringify({ datos, en_una_frase: "La cáscara dura aguanta el vapor.", ganchos: [gancho, gancho], elegido: "A", titulo: "Las palomitas", portada: "Por qué *explotan* las *palomitas*", frases, sitios: ["La sartén: 1-2"], pie: lee("pie.txt").trim().split("\n") });
}

// Unas escenas, tres de ellas con su fallo.
const escribe = (pide) => pide.map((f) => {
  const x = escena(f);
  if (f.startsWith("05")) return x.replace("export function pinta(c, t) {", "export function pinta(c, t) {\n  if (t > empieza2) c.moveTo(0, 0);");
  if (f.startsWith("07")) return x.replace("export function pinta(c, t) {", "export function pinta(c, t) {\n  Math.random();");
  if (f.startsWith(ROTA)) return x.replace("export function pinta(c, t) {", "export function pinta(c, t) {\n  e.noExiste(c);");
  return x;
}).join("\n");

let siguen = []; // las que faltaban cuando se cortó
function contesta(texto, todo) {
  if (texto.includes("### video/escenas/02")) return "NADA"; // no lo arregla: se deshace
  if (texto.includes("Cinco candidatos") || texto.includes("El vídeo es sobre esto")) return JSON.stringify({ candidatos: [], elegido: g.frases[0].dice, nombre: "palomitas", titulo: "LAS PALOMITAS", paginas: ["https://example.com/no-es-oficial"], busquedas: [{ idioma: "en", texto: "Popcorn" }], web: ["popcorn hull pressure"] });
  if (texto.includes("Escribe el guion entero")) return guion(todo, false);
  if (texto.includes("Ahora repásalo")) return guion(todo, true);
  if (texto.includes("Escribe dos archivos")) return pone("plan.md", lee("plan.md")) + pone("escenas.json", JSON.stringify(archivos.map((archivo, i) => ({ archivo, empieza: i === 3 ? "nada@99" : empieza(archivo), frases: [i + 1], que: "algo" }))));
  if (texto.includes("solo `video/comun.js`")) return pone("comun.js", "```js\n" + lee("video/comun.js") + "```");
  if (texto.includes("### escenas.json")) return pone("escenas.json", JSON.stringify(archivos.map((archivo) => ({ archivo, empieza: empieza(archivo), frases: [], que: "algo" }))));
  if (texto.includes("Escribe estas escenas")) {
    const pide = [...texto.matchAll(/^- `video\/escenas\/(\S+)`/gm)].map((m) => m[1]);
    if (pide[0].startsWith("01")) { siguen = pide.slice(2); return { corta: escena(pide[0]) + escena(pide[1]) + escena(pide[2]).slice(0, 500) }; }
    return escribe(pide);
  }
  if (texto.includes("Se ha llegado al límite")) { const f = /otra vez «video\/escenas\/(.+?)»/.exec(texto)[1]; return escribe(siguen[0] === f ? siguen : [f]); }
  if (texto.includes("fotogramas de verdad")) return "PORTADA: 9.5\n" + (vez("repaso") === 1 ? pone("video/escenas/02-agua.js", lee("video/escenas/02-agua.js").replace("const F3", "const F3 = 1; const F3")) : "NADA");
  if (texto.includes("Falta `efectos.js`")) return pone("efectos.js", lee("efectos.js"));
  if (texto.includes("### efectos.js")) return pone("efectos.js", lee("efectos.js").replace(/^import .*08-suena.*$/m, 'const CHORRO = voz.frase(10).en("vapor");'));
  if (texto.includes("Eso no funciona")) {
    const hoy = "  if (t > empieza2) c.moveTo(0, 0);";
    if (texto.includes("### video/escenas/05")) return [...texto.matchAll(/^### video\/escenas\/(\S+)/gm)].map((m) => (m[1].startsWith("05") ? `=== CAMBIO video/escenas/${m[1]} ===\n<<<<<<< ANTES\n${hoy}\n=======\n>>>>>>> DESPUES\n=== FIN ===\n` : m[1].startsWith(ROTA) ? "" : escena(m[1]))).join("");
    return [...texto.matchAll(/^### video\/escenas\/(\S+)/gm)].map((m) => (m[1].startsWith(ROTA) ? escena(m[1]).replace("export function pinta(c, t) {", "export function pinta(c, t) {\n  e.noExiste(c);") : escena(m[1]))).join("");
  }
  throw new Error("No sé contestar a: " + texto.slice(0, 200));
}

createServer((req, res) => {
  const trozos = [];
  req.on("data", (d) => trozos.push(d));
  req.on("end", () => {
    const b = Buffer.concat(trozos).toString();
    const manda = (x, status = 200) => { res.writeHead(status, { "content-type": "application/json" }); res.end(JSON.stringify(x)); };
    const tg = /^\/botfalso\/(\w+)$/.exec(req.url)?.[1]; // y un Telegram, que falla la primera vez
    if (tg) {
      if (tg === "sendVideo" && vez(tg) === 1) return manda({ ok: false, description: "Bad Gateway" }, 502);
      const bien = b.includes('name="chat_id"') && (tg === "sendMessage" ? b.includes("Vídeo fet") : tg === "sendPhoto" ? b.includes("JFIF") : b.includes("ftyp") && b.includes(lee("pie.txt").trim().split("\n")[0]));
      console.error(`TELEGRAM ${tg} ${bien ? "bien" : "mal"}`);
      return manda({ ok: bien }, bien ? 200 : 400);
    }
    if (req.url === "/search") { // y un Tavily
      if (req.headers.authorization !== "Bearer falsa") return manda({ detail: { error: "Unauthorized" } }, 401);
      const q = JSON.parse(b);
      console.error(`TAVILY ${q.topic} ${q.query}`);
      return manda({ results: [1, 2, 3].map((i) => ({ title: `Página ${i}`, url: `https://ejemplo${i}.org/${encodeURIComponent(q.query)}`, content: "un resumen", raw_content: q.include_raw_content ? `La cáscara del maíz de palomitas aguanta el vapor hasta que revienta, dice la página ${i}. `.repeat(8) : null })) });
    }
    if (req.url === "/or/models") return manda({ data: [{ id: "z-ai/glm-5.3:free", top_provider: { max_completion_tokens: 65536 } }] });
    if (req.url === "/or/chat/completions") {
      if (req.headers.authorization !== "Bearer falsa") return manda({ error: { code: 401, message: "No auth" } }, 401);
      const j = JSON.parse(b), u = j.messages.at(-1).content, k = vez("or");
      if (k === 1) return manda({ error: { code: 429, message: "Provider returned error" } }, 429);
      let sale;
      try { sale = contesta(u.startsWith("Eso no vale") ? j.messages.at(-3).content : u, j.messages.map((x) => x.content).join("\n")); } catch (err) { console.error(err.message); return manda({ error: { code: 400, message: err.message } }, 400); }
      if (k === 2) sale = sale.slice(0, 40);
      console.log(`or ${k} ${j.messages.length} mensajes → ${sale.length} letras`);
      return manda({ choices: [{ finish_reason: "stop", message: { content: k === 3 ? `\`\`\`json\n${sale}\n\`\`\`` : sale } }], usage: { prompt_tokens: 1000, completion_tokens: 300, completion_tokens_details: { reasoning_tokens: 100 } } });
    }
    if (req.headers["x-goog-api-key"] !== "falsa") return manda({ error: { message: "API key not valid" } }, 400);
    if (req.url.startsWith("/models?")) return manda({ models: ["gemini-4-hydrogen", "gemini-helium", "gemini-3.8-flash", "gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts"].map((x) => ({ name: `models/${x}`, outputTokenLimit: 65536, supportedGenerationMethods: ["generateContent"] })) });
    const modelo = /models\/(.+):/.exec(req.url)[1], j = JSON.parse(b);
    if (modelo.endsWith("tts") && (JSON.stringify(j.contents[0].parts) !== JSON.stringify([{ text: g.frases.map((x) => x.dice).join(" "), speechMetadata: { style: TONO } }]) || !b.includes('"voiceName":"Puck"'))) return manda({ error: { message: "la voz solo lleva el texto, con Puck" } }, 400);
    if (modelo.endsWith("tts") && vez("voz") <= 2) return manda({ error: { message: "The model is overloaded." } }, 503); // hay que esperarla
    if (modelo.endsWith("tts")) return manda({ candidates: [{ content: { parts: [{ inlineData: { mimeType: "audio/wav", data: readFileSync(join(EJ, "voz", "voz.wav")).toString("base64") } }] }, finishReason: "STOP" }], usageMetadata: { promptTokenCount: 200, candidatesTokenCount: 1500 } });
    for (const [i, x] of j.contents.entries()) if (x.role !== (i % 2 ? "model" : "user")) return manda({ error: { message: "turnos mal puestos" } }, 400);
    const n = vez("llamadas");
    if (n >= 2 && n <= 3) return manda({ error: { message: "The model is overloaded." } }, 503); // los dos modelos: hay que esperar y volver a empezar
    if (process.env.SIN_CUOTA && n > process.env.SIN_CUOTA) return manda(SIN, 429);
    if (modelo === "gemini-helium" && n > 5) return manda(SIN, 429);
    const textoDe = (c) => c.parts.map((p) => p.text || "").join("\n"), texto = textoDe(j.contents.at(-1)), todo = j.contents.map(textoDe).join("\n");
    let r;
    try { r = contesta(texto, todo); } catch (err) { console.error(err.message); return manda({ error: { message: err.message } }, 400); }
    const sale = r.corta || r, fin = r.corta ? "MAX_TOKENS" : "STOP";
    console.log(`${n} ${modelo} ${j.contents.length} mensajes · ${texto.split("\n").find((l) => l.trim())?.slice(0, 80)} → ${sale.length} letras ${fin}`);
    manda({ candidates: [{ content: { role: "model", parts: [{ text: "pensando", thought: true }, { text: sale, thoughtSignature: "abc" }] }, finishReason: fin }],
      usageMetadata: { promptTokenCount: Math.round((JSON.stringify(j.systemInstruction).length + todo.length) / 3.2), candidatesTokenCount: Math.round(sale.length / 3.2), thoughtsTokenCount: 100 } });
  });
}).listen(Number(process.argv[2] || 8788), "127.0.0.1", () => console.log("listo"));
