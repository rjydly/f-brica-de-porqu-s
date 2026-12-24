// Los textos (tema, guion, plan y sonidos) con un modelo gratuito de OpenRouter, para que la cuota de los Gemini 4 sea solo
// para dibujar. Es opcional: sin OPENROUTER_API_KEY, o si no contesta, los hace Gemini 3.8 Flash, que tiene cuota aparte.
// El nivel gratuito da 50 peticiones al día (20 por minuto) entre todos los modelos «:free», y las que rebota por saturación no cuentan.
import { EnvHttpProxyAgent, fetch } from "undici";

const API = () => process.env.OPENROUTER_API_BASE || "https://openrouter.ai/api/v1";
// El preferido. Los gratuitos van rotando: si lo retiran, elige() busca solo otro que esté a la altura y, si no hay, escribe
// Gemini 3.8 Flash. NOTA es el mínimo en Design Arena, que viene en la misma lista de OpenRouter (Gemini 3.8 Flash: ~1290).
export const MODELOS_TEXTO = "z-ai/glm-5.3:free";
const NOTA = 1200, DIAS_AVISO = 14;
const red = new EnvHttpProxyAgent({ headersTimeout: 0, bodyTimeout: 0 });
const TOPE = 15 * 60e3, SALIDA = 65536, ESPERAS = [30, 60, 120, 120, 300, 300]; // segundos entre intentos: los gratuitos se saturan a ratos
const espera = (s) => new Promise((r) => setTimeout(r, s * 1000 * Number(process.env.GEMINI_ESPERA ?? 1)));

// Qué le falta a un valor para tener la forma del esquema: "" si está bien.
export function falta(x, e, donde = "la respuesta") {
  if (e.type === "object") {
    if (!x || typeof x !== "object" || Array.isArray(x)) return `${donde} tiene que ser un objeto`;
    for (const k of e.required || []) { const f = k in x ? falta(x[k], e.properties[k], `${donde}.${k}`) : `falta ${donde}.${k}`; if (f) return f; }
    return "";
  }
  if (e.type === "array") return Array.isArray(x) ? x.map((y, i) => falta(y, e.items, `${donde}[${i}]`)).find(Boolean) || "" : `${donde} tiene que ser una lista`;
  if (typeof x !== e.type) return `${donde} tiene que ser ${e.type}`;
  return e.enum && !e.enum.includes(x) ? `${donde} tiene que ser uno de estos: ${e.enum.join(", ")}` : "";
}

// Un sí o no que falta es un no: los modelos se saltan los «false».
function completa(x, e) {
  if (e.type === "array" && Array.isArray(x)) x.forEach((y) => completa(y, e.items));
  if (e.type === "object" && x && typeof x === "object") for (const [k, v] of Object.entries(e.properties)) { if (v.type === "boolean") x[k] ??= false; else completa(x[k], v); }
}
// El esquema como lo piden las respuestas estructuradas: ningún campo de más.
const cerrado = (e) => (e.type === "object" ? { ...e, additionalProperties: false, required: Object.keys(e.properties), properties: Object.fromEntries(Object.entries(e.properties).map(([k, v]) => [k, cerrado(v)])) } : e.type === "array" ? { ...e, items: cerrado(e.items) } : e);

// El JSON de una respuesta, aunque venga entre ``` o con una frase delante.
export function saca(texto, esquema) {
  const i = texto.indexOf("{"), j = texto.lastIndexOf("}");
  if (i < 0 || j < i) return { mal: "no hay ningún JSON" };
  let x;
  try { x = JSON.parse(texto.slice(i, j + 1)); } catch (err) { return { mal: `el JSON no es válido (${err.message})` }; }
  completa(x, esquema);
  const mal = falta(x, esquema);
  return mal ? { mal } : { json: JSON.stringify(x) };
}

// La nota media de un modelo en Design Arena (0 si no la tiene), y si sirve para escribir aquí.
const nota = (m) => { const x = (m.benchmarks?.design_arena || []).filter((y) => y.arena === "models").map((y) => y.elo); return x.length < 3 ? 0 : x.reduce((a, b) => a + b, 0) / x.length; };
const sirve = (m) => m.id.endsWith(":free") && !m.id.startsWith("~") && m.context_length >= 128e3 && (m.top_provider?.max_completion_tokens || 0) >= 32e3 && nota(m) >= NOTA;

export class OpenRouter {
  constructor(clave, { modelos } = {}) {
    this.clave = clave;
    this.modelos = modelos || String(process.env.OPENROUTER_MODELOS || MODELOS_TEXTO).split(",").map((x) => x.trim()).filter(Boolean);
    this.descansa = 0; // hasta cuándo no se le vuelve a preguntar, si estaba saturado
    this.busca = !modelos; // con una lista dada, solo esos
    this.agotado = ""; // por qué ya no se usa hoy
    this.avisos = []; // lo que el creador tiene que saber: un modelo que ya no está o que se va
  }

  async _http(ruta, cuerpo) {
    try {
      const r = await fetch(`${API()}/${ruta}`, { method: cuerpo ? "POST" : "GET", dispatcher: red, signal: AbortSignal.timeout(TOPE), headers: { authorization: `Bearer ${this.clave}`, "content-type": "application/json" }, body: cuerpo && JSON.stringify(cuerpo) });
      const texto = await r.text();
      let j = {};
      try { j = JSON.parse(texto); } catch { /* una página de error */ }
      const e = j.error || j.choices?.[0]?.error; // un fallo del proveedor puede llegar con un 200
      return { status: e && r.ok ? Number(e.code) || 502 : r.status, j, que: e ? String([e.message, e.metadata?.raw].filter(Boolean).join(" · ")).slice(0, 300) : r.ok ? "" : texto.slice(0, 200) };
    } catch (err) { return { status: 0, j: {}, que: `sin conexión: ${err.cause?.code || err.message}` }; }
  }

  // Cuántas peticiones gratuitas quedan hoy (se renuevan a las 00:00 UTC), o null.
  async quedan() { return (await this._http("key")).j.data?.free_model_daily_requests ?? null; }

  // Los que se pueden usar hoy: los de la lista que siguen siendo gratis y, detrás, los demás que dan la talla, del mejor al
  // peor. No gasta cuota.
  async elige() {
    if (!this._hay) {
      const r = await this._http("models");
      if (r.status !== 200) throw new Error(`HTTP ${r.status} ${r.que}`);
      const todos = r.j.data || [], de = (id) => todos.find((m) => m.id === id), suyos = this.modelos.filter(de);
      const otros = this.busca ? todos.filter((m) => !suyos.includes(m.id) && sirve(m)).sort((a, b) => nota(b) - nota(a)).slice(0, 2).map((m) => m.id) : [];
      this._hay = [...suyos, ...otros].map((id) => ({ id, json: (de(id).supported_parameters || []).includes("structured_outputs"), salida: Math.min(SALIDA, de(id).top_provider?.max_completion_tokens || SALIDA) }));
      const ahora = this._hay[0]?.id || "Gemini 3.8 Flash";
      for (const id of this.modelos) {
        const dias = de(id)?.expiration_date ? (new Date(de(id).expiration_date) - Date.now()) / 864e5 : Infinity;
        if (!de(id)) this.avisos.push(`${id} ja no és gratis a OpenRouter: ara els textos els fa ${ahora}.`);
        else if (dias < DIAS_AVISO) this.avisos.push(`${id} deixarà de ser gratis a OpenRouter el ${de(id).expiration_date}. Després es triarà sol el millor que hi hagi.`);
      }
      if (!this._hay.length) throw new Error(`no hay ningún modelo gratuito a la altura (${this.modelos.join(", ")} ya no está)`);
    }
    return this._hay;
  }

  // Lo mismo que Gemini.genera, o null si no puede: entonces sigue Gemini con la misma conversación.
  async genera(etapa, { sistema, contents, esquema }, uso) {
    if (this.agotado || Date.now() < this.descansa) return null;
    const avisa = (x) => console.log(`[openrouter] ${etapa}: ${x}`);
    const mensajes = [{ role: "system", content: sistema }, ...contents.map((c) => ({ role: c.role === "model" ? "assistant" : "user", content: c.parts.filter((p) => !p.thought).map((p) => (p.inlineData ? "(una imagen que no puedes ver)" : p.text || "")).join("\n\n") }))];
    if (esquema) mensajes.at(-1).content += `\n\nContesta solo con un JSON válido, sin nada antes ni después, con todos los campos de este esquema:\n${JSON.stringify(esquema)}`;
    let modelos;
    try { modelos = await this.elige(); } catch (err) { avisa(err.message); this.agotado = err.message; return null; }
    for (const m of modelos) {
      let repite = 0, conJson = esquema && m.json;
      for (let i = 0; i <= ESPERAS.length;) {
        const r = await this._http("chat/completions", { model: m.id, messages: mensajes, max_tokens: m.salida, reasoning: { effort: "high" }, ...(conJson ? { response_format: { type: "json_schema", json_schema: { name: "respuesta", strict: true, schema: cerrado(esquema) } } } : {}) });
        if (r.status === 200) {
          const c = r.j.choices?.[0], texto = String(c?.message?.content || "").trim(), u = r.j.usage || {}, piensa = u.completion_tokens_details?.reasoning_tokens || 0, fin = c?.finish_reason || "SIN RESPUESTA";
          const linea = { etapa, modelo: m.id.split("/").pop(), entrada: u.prompt_tokens || 0, salida: Math.max(0, (u.completion_tokens || 0) - piensa), piensa, fin: fin === "stop" ? "STOP" : fin === "length" ? "MAX_TOKENS" : fin };
          uso.push(linea);
          console.log(`[openrouter] ${etapa} · ${linea.modelo} · ${linea.entrada} de entrada, ${linea.salida} de salida, ${piensa} pensando · ${linea.fin}`);
          const s = esquema ? saca(texto, esquema) : texto && ["stop", "length"].includes(fin) ? {} : { mal: "respuesta vacía" };
          if (!s.mal) { const sale = s.json || texto; return { texto: sale, partes: [{ text: sale }], modelo: linea.modelo, cortado: !esquema && fin === "length" }; }
          avisa(s.mal);
          if (repite++) break;
          if (esquema && texto) mensajes.push({ role: "assistant", content: texto }, { role: "user", content: `Eso no vale: ${s.mal}. Mándalo otra vez entero, solo el JSON.` });
          continue;
        }
        avisa(`${m.id}: HTTP ${r.status} ${r.que}`);
        if ([401, 402, 403].includes(r.status) || (r.status === 429 && /per-day|daily|per day/i.test(r.que))) { this.agotado = r.que || `HTTP ${r.status}`; return null; }
        if (conJson && [400, 404, 422].includes(r.status)) { conJson = false; continue; } // sin respuesta estructurada: el esquema ya va en el mensaje
        if (![0, 408, 429].includes(r.status) && r.status < 500) break; // este modelo no lo quiere: el siguiente
        if (i < ESPERAS.length) await espera(ESPERAS[i]);
        i++;
      }
      if (repite && esquema) mensajes.splice(1 + contents.length); // el siguiente modelo empieza limpio
    }
    this.descansa = Date.now() + 60 * 60e3;
    avisa("no contesta; sigue Gemini 3.8 Flash");
    return null;
  }
}
