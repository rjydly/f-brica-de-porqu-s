// Los textos (tema, guion, plan y sonidos) con un modelo gratuito de OpenRouter, para que la cuota de los Gemini 4 sea solo
// para dibujar. Es opcional: sin OPENROUTER_API_KEY, o si no contesta, los hace Gemini 3.8 Flash, que tiene cuota aparte.
// El nivel gratuito da 50 peticiones al día (20 por minuto) entre todos los modelos «:free», y las fallidas también pueden contar.
import { EnvHttpProxyAgent, fetch } from "undici";

const API = () => process.env.OPENROUTER_API_BASE || "https://openrouter.ai/api/v1";
// Los de detrás, por si el primero no contesta. El que OpenRouter retire se salta solo.
export const MODELOS_TEXTO = "nvidia/nemotron-3-ultra-550b-a55b:free,z-ai/glm-5.3:free,prime-intellect/intellect-4:free";
const red = new EnvHttpProxyAgent({ headersTimeout: 0, bodyTimeout: 0 });
const TOPE = 15 * 60e3, SALIDA = 65536, ESPERAS = [20, 60]; // segundos entre intentos con el mismo modelo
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

// El JSON de una respuesta, aunque venga entre ``` o con una frase delante.
function saca(texto, esquema) {
  const i = texto.indexOf("{"), j = texto.lastIndexOf("}");
  if (i < 0 || j < i) return { mal: "no hay ningún JSON" };
  let x;
  try { x = JSON.parse(texto.slice(i, j + 1)); } catch (err) { return { mal: `el JSON no es válido (${err.message})` }; }
  const mal = falta(x, esquema);
  return mal ? { mal } : { json: JSON.stringify(x) };
}

export class OpenRouter {
  constructor(clave, { modelos } = {}) {
    this.clave = clave;
    this.modelos = modelos || String(process.env.OPENROUTER_MODELOS || MODELOS_TEXTO).split(",").map((x) => x.trim()).filter(Boolean);
    this.agotado = ""; // por qué ya no se usa hoy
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

  // Los que existen, con su límite de salida. No gasta cuota.
  async elige() {
    if (!this._hay) {
      const r = await this._http("models");
      if (r.status !== 200) throw new Error(`HTTP ${r.status} ${r.que}`);
      const hay = new Map((r.j.data || []).map((m) => [m.id, m]));
      this._hay = this.modelos.filter((m) => hay.has(m)).map((id) => ({ id, salida: Math.min(SALIDA, hay.get(id).top_provider?.max_completion_tokens || SALIDA) }));
      if (!this._hay.length) throw new Error(`no existe ${this.modelos.join(", ")} (openrouter.ai/models?max_price=0)`);
    }
    return this._hay;
  }

  // Lo mismo que Gemini.genera, o null si no puede: entonces sigue Gemini con la misma conversación.
  async genera(etapa, { sistema, contents, esquema }, uso) {
    if (this.agotado) return null;
    const avisa = (x) => console.log(`[openrouter] ${etapa}: ${x}`);
    const mensajes = [{ role: "system", content: sistema }, ...contents.map((c) => ({ role: c.role === "model" ? "assistant" : "user", content: c.parts.filter((p) => !p.thought).map((p) => (p.inlineData ? "(una imagen que no puedes ver)" : p.text || "")).join("\n\n") }))];
    if (esquema) mensajes.at(-1).content += `\n\nContesta solo con un JSON válido, sin nada antes ni después, con todos los campos de este esquema:\n${JSON.stringify(esquema)}`;
    let modelos;
    try { modelos = await this.elige(); } catch (err) { avisa(err.message); this.agotado = err.message; return null; }
    for (const m of modelos) {
      let repite = 0;
      for (let i = 0; i <= ESPERAS.length; i++) {
        const r = await this._http("chat/completions", { model: m.id, messages: mensajes, max_tokens: m.salida, reasoning: { effort: "high" } });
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
        if (![0, 408, 429].includes(r.status) && r.status < 500) break; // este modelo no lo quiere: el siguiente
        if (i < ESPERAS.length) await espera(ESPERAS[i]);
      }
      if (repite && esquema) mensajes.splice(1 + contents.length); // el siguiente modelo empieza limpio
    }
    avisa("no contesta; sigue Gemini 3.8 Flash");
    return null;
  }
}
