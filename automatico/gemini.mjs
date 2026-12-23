// El cliente de la API gratuita de Gemini (Google AI Studio): modelos, cuota, conversaciones y voz.
//
// La API no recuerda nada entre llamadas: una conversación es mandar cada vez todo lo anterior. Eso hace Chat. Por eso cada
// paso del vídeo abre la suya, solo con lo que necesita. Cada respuesta tiene su propio límite de salida (65.536 tokens).
//
// Cuota del nivel gratuito: Google la cuenta por proyecto y modelo (peticiones por minuto, tokens de entrada por minuto
// y peticiones por día). Aquí se espacian las llamadas para no pasarse por minuto y, si a un modelo se le acaba el día o
// no responde, sigue el siguiente de la lista con la misma conversación.
import { EnvHttpProxyAgent, fetch } from "undici";
import { Parada, para } from "../nucleo/base.mjs";
import { OpenRouter } from "./openrouter.mjs";

const API = () => process.env.GEMINI_API_BASE || "https://generativelanguage.googleapis.com/v1beta";
// "a|b": dos nombres del mismo modelo (Google llama a Helium de las dos formas); vale el primero que exista
// Los textos: primero OpenRouter, si hay clave (openrouter.mjs); si no, este, que no gasta la cuota de los que dibujan.
export const MODELOS = "gemini-3.8-flash";
// Dibujar, solo con los Gemini 4: con los de antes el vídeo sale, pero feo. Si no pueden, se espera a mañana. Primero Helium:
// Hydrogen está saturado casi siempre, y cada intento gasta cuota aunque falle.
export const MODELOS_DIBUJO = "gemini-4-helium|gemini-helium,gemini-4-hydrogen";
export const MODELO_VOZ = "gemini-3.8-flash-tts"; // la voz de todos los vídeos es esta: no hay otra de reserva
const NIVELES = ["XHIGH", "HIGH", "MEDIUM", "LOW"];
// una respuesta larga tarda minutos en empezar a llegar: sin los 5 minutos de tope que trae fetch
const red = new EnvHttpProxyAgent({ headersTimeout: 0, bodyTimeout: 0 });
const TOPE = 25 * 60e3;

export const lista = (texto, porDefecto) => String(texto || porDefecto).split(",").map((x) => x.trim()).filter(Boolean);
const corto = (m) => m.name.split("/").pop();
const llano = (s) => String(s).toLowerCase().replace(/^models\//, "").replace(/[^a-z0-9.]/g, "");
const espera = (ms) => new Promise((r) => setTimeout(r, ms * Number(process.env.GEMINI_ESPERA ?? 1)));

// Un fallo que se arregla cambiando de modelo.
class Falla extends Error { constructor(m, saturado = false, cuota = false) { super(m); this.saturado = saturado; this.cuota = cuota; } }
// Si todos los modelos están saturados (5xx o sin conexión), cuánto se espera antes de volver a empezar por el primero.
// Cada vuelta gasta una petición, y solo hay 20 al día por modelo: pocas vueltas y largas.
const ESPERAS = [120, 300, 900, 1800];
// Un 503 también gasta una petición del día: el modelo saturado se deja descansar este rato y contesta el siguiente.
const DESCANSO = 60 * 60e3;

export class Gemini {
  constructor(clave, op = {}) {
    if (!clave) para("Falta GEMINI_API_KEY (gratis en https://aistudio.google.com/apikey).");
    this.clave = clave;
    this.modelos = op.modelos || lista(process.env.GEMINI_MODELOS, MODELOS);
    this.modelosDibujo = lista(process.env.GEMINI_MODELOS_DIBUJO, MODELOS_DIBUJO);
    this.nivel = String(op.pensamiento || process.env.GEMINI_PENSAMIENTO || "XHIGH").toUpperCase();
    if (!NIVELES.includes(this.nivel)) para(`GEMINI_PENSAMIENTO «${this.nivel}» no existe: ${NIVELES.join(", ")}.`);
    this.rpm = Number(process.env.GEMINI_RPM) || 5;
    this.tpm = Number(process.env.GEMINI_TPM) || 250000;
    this.tope = Number(process.env.GEMINI_LLAMADAS) || 24;   // respuestas de texto por vídeo
    this.llamadas = 0;
    this.fuera = process.env.OPENROUTER_API_KEY ? new OpenRouter(process.env.OPENROUTER_API_KEY) : null;
    this.uso = [];                                            // una línea por respuesta, para el informe
    this.agotados = new Set();                                // modelos sin cuota hoy
    this.saturados = new Map();                               // modelo → hasta cuándo descansa
    this.niveles = new Map();                                 // modelo → el nivel de pensamiento más alto que acepta
    this.historia = new Map();                                // modelo → [{ hora, tokens }] del último minuto
  }

  // Otro vídeo con la misma clave: la cuenta de respuestas empieza de cero; lo que se sabe de los modelos, no.
  otro() {
    const g = new Gemini(this.clave, { modelos: this.modelos, pensamiento: this.nivel });
    for (const k of ["fuera", "agotados", "saturados", "niveles", "historia", "_modelos"]) g[k] = this[k];
    return g;
  }

  quedan() { return this.tope - this.llamadas; }

  async disponibles() {
    if (!this._modelos) {
      const todos = [];
      let pagina = "";
      do {
        const r = await this._http(`${API()}/models?pageSize=1000${pagina ? `&pageToken=${pagina}` : ""}`);
        if (!r.ok) para(`Gemini no acepta la clave o no responde (ListModels, ${r.status}): ${r.texto.slice(0, 300)}`);
        const j = JSON.parse(r.texto);
        todos.push(...(j.models || []));
        pagina = j.nextPageToken;
      } while (pagina);
      this._modelos = todos.filter((m) => (m.supportedGenerationMethods || []).includes("generateContent"));
    }
    return this._modelos;
  }

  // Los modelos pedidos que esta clave tiene, en orden. Vale el id o el nombre («Gemini 4 Hydrogen»).
  async elige(pedidos) {
    const hay = await this.disponibles(), fuera = [];
    for (const p of pedidos) {
      for (const nombre of p.split("|")) {
        const m = hay.find((x) => llano(corto(x)) === llano(nombre) || llano(x.displayName || "") === llano(nombre));
        if (m) { if (!fuera.includes(m)) fuera.push(m); break; }
      }
    }
    if (!fuera.length) para(`Tu clave no tiene ninguno de estos modelos: ${pedidos.join(", ")}.\nTiene: ${hay.map(corto).join(", ")}`);
    return fuera;
  }

  async _http(url, cuerpo) {
    try {
      const r = await fetch(url, {
        method: cuerpo ? "POST" : "GET", dispatcher: red, signal: AbortSignal.timeout(TOPE),
        headers: { "x-goog-api-key": this.clave, "content-type": "application/json" }, body: cuerpo && JSON.stringify(cuerpo),
      });
      return { ok: r.ok, status: r.status, texto: await r.text() };
    } catch (err) {
      return { ok: false, status: 0, texto: `sin conexión: ${err.cause?.code || err.message}` };
    }
  }

  // Espera lo justo para no pasar de las peticiones ni de los tokens de entrada por minuto de este modelo.
  async _turno(nombre, tokens) {
    const h = this.historia.get(nombre) || [];
    this.historia.set(nombre, h);
    for (;;) {
      const ahora = Date.now();
      while (h.length && ahora - h[0].hora > 61e3) h.shift();
      const gastados = h.reduce((s, x) => s + x.tokens, 0);
      if (!h.length || (h.length < this.rpm && gastados + tokens <= this.tpm)) break;
      if (process.env.GEMINI_ESPERA === "0") break; // en las pruebas
      await espera(Math.max(500, h[0].hora + 61e3 - ahora));
    }
    const marca = { hora: Date.now(), tokens };
    h.push(marca);
    return marca;
  }

  // Una petición a un modelo, con sus reintentos. Lanza Falla si hay que probar con otro.
  async _pide(m, cuerpo, { voz = false } = {}) {
    const nombre = corto(m);
    for (let intento = 0; ; intento++) {
      const marca = await this._turno(nombre, calcula(cuerpo));
      const r = await this._http(`${API()}/${m.name}:generateContent`, cuerpo);
      if (r.ok) {
        if (!voz) this.llamadas++;
        const j = JSON.parse(r.texto);
        marca.tokens = j.usageMetadata?.promptTokenCount || marca.tokens;
        return j;
      }
      const que = `${nombre}: HTTP ${r.status} ${mensaje(r.texto)}`;
      if (r.status === 429) {
        if (/PerDay|"?limit"?:\s*0\b/i.test(r.texto)) { this.agotados.add(nombre); throw new Falla(`${que} (cuota de hoy agotada${tope(r.texto)})`, false, true); }
        const seg = Number(/"retryDelay":\s*"([\d.]+)s"/.exec(r.texto)?.[1]) || 60;
        if (intento >= 2 || seg > 300) throw new Falla(que + tope(r.texto), true);
        console.log(`[gemini] ${que}; espero ${Math.ceil(seg)} s`);
        await espera((seg + 1) * 1000);
      } else if (r.status === 503) {
        this.saturados.set(nombre, Date.now() + DESCANSO);
        throw new Falla(que, true);
      } else if ([0, 408, 500, 502, 503, 504].includes(r.status)) {
        if (intento >= 1) throw new Falla(que, true);
        console.log(`[gemini] ${que}; lo intento otra vez`);
        await espera(25e3);
      } else if (r.status === 404) { this.agotados.add(nombre); throw new Falla(que); }
      else if (r.status === 400 && /thinking/i.test(r.texto) && baja(cuerpo)) {
        this.niveles.set(nombre, nivelDe(cuerpo));
        console.log(`[gemini] ${nombre} no acepta ese nivel de pensamiento; bajo a ${nivelDe(cuerpo)}`);
      }
      else if (r.status === 400 && !/API.key/i.test(r.texto)) throw new Falla(que);
      else para(`Gemini rechaza la petición: ${que}`);
    }
  }

  // Manda `contents` (la conversación entera) y devuelve { texto, partes, modelo, cortado }.
  // esquema: si se da, la respuesta es JSON con esa forma. cortado: se acabó el límite de salida a media respuesta.
  // opcional: si los modelos están saturados, espera poco y falla.
  // textos: lo intenta antes OpenRouter, si hay clave.
  async genera(etapa, op) {
    const suyo = op.textos && this.fuera ? await this.fuera.genera(etapa, op, this.uso) : null;
    if (suyo) { this.llamadas++; return suyo; }
    for (const seg of [...(op.opcional ? ESPERAS.slice(0, 2) : ESPERAS), null]) {
      const fallos = [], r = await this._ronda(etapa, op, fallos);
      if (r) return r;
      // la cuota agotada no se arregla esperando unos minutos; la saturación, sí
      const quedan = (await this.elige(op.modelos || this.modelos)).map(corto).filter((m) => !this.agotados.has(m)), cuota = !quedan.length;
      // también cuenta el que esta vuelta ni se ha probado porque está descansando
      const saturado = fallos.some((x) => x.saturado) || quedan.some((m) => this.saturados.get(m) > Date.now());
      if (seg === null || cuota || !saturado) {
        // ajeno: no es culpa del vídeo; se sigue otro día, tantas veces como haga falta
        throw Object.assign(new Parada(cuota ? "S'ha acabat la quota gratuïta de Gemini d'avui. Es renova a les 9 del matí (hora de Barcelona)." : `${etapa}: ningún modelo ha respondido.\n${fallos.map((x) => x.message).join("\n")}`), { cuota, ajeno: cuota || (saturado && fallos.every((x) => x.saturado || x.cuota)) });
      }
      console.log(`[gemini] ${etapa}: los modelos que quedan están saturados; espero ${seg} s y vuelvo a empezar`);
      await espera(seg * 1000);
    }
  }

  // Una vuelta por los modelos, en orden, hasta que uno contesta. Los fallos se apuntan en `fallos`.
  async _ronda(etapa, { sistema, contents, esquema, modelos }, fallos) {
    const quedan = (await this.elige(modelos || this.modelos)).filter((x) => !this.agotados.has(corto(x)));
    const libres = quedan.filter((x) => !(this.saturados.get(corto(x)) > Date.now()));
    // si descansan todos, se prueba solo el que lleva más rato descansando: cada intento cuenta
    const turno = libres.length ? libres : [...quedan].sort((a, b) => this.saturados.get(corto(a)) - this.saturados.get(corto(b))).slice(0, 1);
    for (const m of turno) {
      const cuerpo = {
        systemInstruction: { parts: [{ text: sistema }] }, contents,
        generationConfig: { maxOutputTokens: Math.min(Number(m.outputTokenLimit) || 65536, 65536) },
      };
      if (!/^gemini-[12]\b/.test(corto(m))) cuerpo.generationConfig.thinkingConfig = { thinkingLevel: this.niveles.get(corto(m)) || this.nivel };
      if (esquema) Object.assign(cuerpo.generationConfig, { responseMimeType: "application/json", responseJsonSchema: esquema });
      try {
        for (;;) {
          const j = await this._pide(m, cuerpo), c = j.candidates?.[0], u = j.usageMetadata || {};
          const partes = c?.content?.parts || [], texto = partes.filter((p) => !p.thought).map((p) => p.text || "").join("");
          const fin = c?.finishReason || j.promptFeedback?.blockReason || "SIN RESPUESTA";
          const linea = { etapa, modelo: corto(m), entrada: u.promptTokenCount || 0, salida: u.candidatesTokenCount || 0, piensa: u.thoughtsTokenCount || 0, fin };
          this.uso.push(linea);
          console.log(`[gemini] ${etapa} · ${linea.modelo} · ${linea.entrada} de entrada, ${linea.salida} de salida, ${linea.piensa} pensando · ${fin}`);
          if (fin === "MAX_TOKENS" && (!texto.trim() || esquema)) { // se le fue el límite pensando, o el JSON quedó a medias
            if (baja(cuerpo)) { console.log(`[gemini] sin sitio para responder: pienso menos (${nivelDe(cuerpo)})`); continue; }
            throw new Falla(`${corto(m)}: el límite de salida no alcanza`);
          }
          if (!["STOP", "MAX_TOKENS"].includes(fin) || !texto.trim()) throw new Falla(`${corto(m)}: respuesta vacía o cortada (${fin})`);
          return { texto, partes, modelo: corto(m), cortado: fin === "MAX_TOKENS" };
        }
      } catch (err) {
        if (!(err instanceof Falla)) throw err;
        console.log(`[gemini] ${etapa}: ${err.message}`);
        fallos.push(err);
      }
    }
    return null;
  }

  // De textos (OpenRouter y, si no, Gemini 3.8 Flash) o, con dibujo, solo de los Gemini 4.
  chat(sistema, { dibujo = false } = {}) { return new Chat(this, sistema, dibujo); }

  // La voz: el texto tal cual y, aparte, cómo se dice (así no lo lee en voz alta). Devuelve { audio, mime, modelo }.
  // Siempre el mismo modelo, pase lo que pase: si está saturado se espera, y si se acaba su cuota se sigue otro día.
  async habla(texto, { voz = "Puck", tono = "" } = {}) {
    const [m] = await this.elige([MODELO_VOZ]);
    const cuerpo = {
      contents: [{ role: "user", parts: [{ text: texto, ...(tono ? { speechMetadata: { style: tono } } : {}) }] }],
      generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voz } } } },
    };
    for (const seg of [...ESPERAS, null]) {
      try {
        const j = await this._pide(m, cuerpo, { voz: true }), u = j.usageMetadata || {};
        const trozo = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
        if (!trozo) throw new Falla(`${corto(m)}: respondió sin audio (${j.candidates?.[0]?.finishReason})`, true);
        this.uso.push({ etapa: "voz", modelo: corto(m), entrada: u.promptTokenCount || 0, salida: u.candidatesTokenCount || 0, piensa: 0, fin: "STOP" });
        return { audio: Buffer.from(trozo.data, "base64"), mime: trozo.mimeType || "", modelo: corto(m) };
      } catch (err) {
        if (!(err instanceof Falla)) throw err;
        console.log(`[gemini] voz: ${err.message}`);
        const cuota = this.agotados.has(corto(m));
        if (cuota || !err.saturado || seg === null) throw Object.assign(new Parada(cuota ? "S'ha acabat la quota gratuïta d'avui de la veu (Gemini 3.8 Flash TTS). Es renova a les 9 del matí (hora de Barcelona)." : `La veu (Gemini 3.8 Flash TTS) no respon.\n${err.message}`), { cuota, ajeno: cuota || err.saturado });
        console.log(`[gemini] voz: espero ${seg} s y vuelvo a probar con el mismo modelo`);
        await espera(seg * 1000);
      }
    }
  }
}

// Una conversación: cada mensaje lleva detrás todos los anteriores, con las respuestas tal y como llegaron (con sus
// firmas de pensamiento). Las imágenes solo van en su mensaje: después se quitan, para que el chat no engorde. Si un modelo se queda sin cuota, el siguiente la continúa.
export class Chat {
  constructor(gemini, sistema, dibujo) { this.g = gemini; this.sistema = sistema; this.dibujo = dibujo; this.contents = []; }

  // partes: texto o lista de textos e imágenes ({ jpg: Buffer }).
  async di(etapa, partes, { esquema, opcional } = {}) {
    const mias = [].concat(partes).map((p) => (typeof p === "string" ? { text: p } : { inlineData: { mimeType: "image/jpeg", data: p.jpg.toString("base64") } }));
    const contents = [...this.contents, { role: "user", parts: mias }];
    const r = await this.g.genera(etapa, { sistema: this.sistema, contents, esquema, opcional, textos: !this.dibujo, modelos: this.dibujo ? this.g.modelosDibujo : this.g.modelos });
    this.contents = [...this.contents, { role: "user", parts: mias.map((p) => (p.inlineData ? { text: "(una imagen que ya has visto)" } : p)) }, { role: "model", parts: r.partes }];
    return r;
  }
}

const nivelDe = (cuerpo) => cuerpo.generationConfig.thinkingConfig?.thinkingLevel;
function baja(cuerpo) {
  const i = NIVELES.indexOf(nivelDe(cuerpo));
  if (i < 0 || i + 1 >= NIVELES.length) return false;
  cuerpo.generationConfig.thinkingConfig = { thinkingLevel: NIVELES[i + 1] };
  return true;
}
// Qué tope se ha pasado, como lo llama Google: «GenerateRequestsPerDay…: 20».
const tope = (texto) => { const q = /"quotaId":\s*"([^"]+)"/.exec(texto)?.[1], n = /"quotaValue":\s*"?(\d+)/.exec(texto)?.[1]; return q ? ` · ${q}${n ? `: ${n}` : ""}` : ""; };
const mensaje = (texto) => { try { return String(JSON.parse(texto).error.message).split("\n")[0].slice(0, 220); } catch { return texto.slice(0, 220); } };

// Tokens de entrada, por lo alto: unas 3,2 letras por token y unos 1.200 por imagen.
function calcula(cuerpo) {
  let n = (cuerpo.systemInstruction?.parts[0].text.length || 0) / 3.2;
  for (const x of cuerpo.contents) for (const p of x.parts) n += p.inlineData ? 1200 : (p.text?.length || 0) / 3.2;
  return Math.ceil(n);
}
