// Las fuentes del guion: artículos de Wikipedia (gratis y sin clave) y, para emergencias, páginas oficiales. La búsqueda de Google de Gemini no entra en el
// nivel gratuito, así que los datos salen de aquí y el modelo no puede poner otros.
import { EnvHttpProxyAgent, fetch } from "undici";

const red = new EnvHttpProxyAgent();
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(idioma, params) {
  const url = `https://${idioma}.wikipedia.org/w/api.php?${new URLSearchParams({ format: "json", formatversion: "2", maxlag: "5", ...params })}`;
  for (let i = 0; ; i++) {
    const r = await fetch(url, { dispatcher: red, headers: { "user-agent": "fabrica-de-porques/1.0" }, signal: AbortSignal.timeout(30e3) });
    if (r.ok) return r.json();
    if (i >= 4 || ![429, 500, 502, 503].includes(r.status)) throw new Error(`Wikipedia respondió ${r.status}`);
    await espera(1000 * Math.min(90, Number(r.headers.get("retry-after")) || 10));
  }
}

// busquedas: [{ idioma: "es", texto: "palomitas de maíz" }]. Devuelve [{ titulo, url, texto }], una por búsqueda.
export async function fuentes(busquedas, { letras = 9000, log = console.log } = {}) {
  const fuera = [];
  for (const b of busquedas.slice(0, 5)) {
    const idioma = /^[a-z]{2}$/.test(b.idioma) ? b.idioma : "en";
    try {
      const j = await api(idioma, { action: "query", generator: "search", gsrsearch: b.texto, gsrlimit: "1", prop: "extracts|info", explaintext: "1", exsectionformat: "plain", inprop: "url" });
      const p = j.query?.pages?.[0];
      if (!p?.extract || fuera.some((f) => f.url === p.fullurl)) continue;
      fuera.push({ titulo: p.title, url: p.fullurl, texto: recorta(p.extract, b.texto, letras) });
    } catch (err) { log(`[fuentes] «${b.texto}» (${idioma}): ${err.message}`); }
    await espera(1000);
  }
  return fuera;
}

// Lo más leído ayer en la Wikipedia en inglés: de qué se habla. Fuera, las listas, las personas y lo que tiene que ver con muertes o crímenes.
export function masLeido(j) {
  return (j.mostread?.articles || []).filter((a) => a.type !== "disambiguation").map((a) => ({ titulo: String(a.titles?.normalized || a.title || "").slice(0, 90), vistas: a.views || 0, que: String(a.description || "").replace(/\s+/g, " ").slice(0, 90) }))
    .filter((a) => a.titulo && !/^(Deaths|List|Main Page|Special|Portal|Wikipedia)\b|\b(killing|murder|shooting|massacre|assassination|war|attack|rape|suicide|killer|terroris\w+|election|president|politic\w*)\b/i.test(`${a.titulo} ${a.que}`) && !/\bborn\b|\(\d{4}\s?[–-]\s?\d{4}\)$/.test(a.que)); // ni personas: de lo que se habla, su obra
}
export async function actualidad({ log = console.log, ahora = Date.now() } = {}) {
  for (const dias of [1, 2]) {
    const d = new Date(ahora - dias * 864e5).toISOString().slice(0, 10).replace(/-/g, "/");
    try {
      const r = await fetch(`https://en.wikipedia.org/api/rest_v1/feed/featured/${d}`, { dispatcher: red, headers: { "user-agent": "fabrica-de-porques/1.0" }, signal: AbortSignal.timeout(20e3) });
      const l = r.ok ? masLeido(await r.json()) : [];
      if (l.length) { log(`  actualidad: ${l.length} artículos del ${d}`); return l.slice(0, 30); }
    } catch (err) { log(`  actualidad: ${err.message}`); }
  }
  return [];
}

// Páginas oficiales de emergencias: solo de estos sitios. El modelo propone la dirección; la que no existe, no entra.
const OFICIALES = ["ready.gov", "weather.gov", "noaa.gov", "cdc.gov", "nih.gov", "usgs.gov", "nps.gov", "fema.gov", "nhtsa.gov", "faa.gov", "medlineplus.gov", "nhs.uk", "redcross.org", "redcross.org.uk", "metoffice.gov.uk", "rnli.org", "nfpa.org"];
export const esOficial = (url) => { try { const u = new URL(url); return u.protocol === "https:" && !u.port && !u.username && OFICIALES.some((d) => u.hostname === d || u.hostname.endsWith(`.${d}`)); } catch { return false; } };
export const aTexto = (html) => html.replace(/<(script|style|nav|header|footer|noscript|svg|form)\b[\s\S]*?<\/\1>/gi, " ").replace(/<!--[\s\S]*?-->/g, " ")
  .replace(/<\/?(p|li|h\d|div|br|tr|ul|ol|section|article)\b[^>]*>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/&(rsquo|lsquo|apos|#39|#x27|#8217);/g, "'").replace(/&(quot|ldquo|rdquo);/g, '"').replace(/&(ndash|mdash);/g, "-").replace(/&[#\w]+;/g, " ")
  .split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n");

export async function oficiales(urls, busqueda, { letras = 6000, log = console.log } = {}) {
  const fuera = [];
  for (const url of [...new Set(urls)].filter(esOficial).slice(0, 6)) {
    try {
      const r = await fetch(url, { dispatcher: red, headers: { "user-agent": "fabrica-de-porques/1.0", accept: "text/html" }, signal: AbortSignal.timeout(20e3) });
      if (!r.ok || !esOficial(r.url) || !/html/.test(r.headers.get("content-type") || "")) { log(`[fuentes] ${url}: ${r.status}`); continue; }
      const html = (await r.text()).slice(0, 2e6), texto = recorta(aTexto(html), busqueda, letras, 25);
      if (texto.length > 300 && !fuera.some((f) => f.url === r.url)) fuera.push({ titulo: aTexto(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] || new URL(url).hostname), url: r.url, texto });
    } catch (err) { log(`[fuentes] ${url}: ${err.cause?.code || err.message}`); }
    if (fuera.length >= 3) break;
  }
  return fuera;
}

// De un artículo largo, el principio y los párrafos que más hablan de lo que se busca.
function recorta(texto, busqueda, letras, minimo = 60) {
  const parrafos = texto.split(/\n+/).filter((x) => x.length > minimo);
  const claves = busqueda.toLowerCase().split(/\W+/u).filter((x) => x.length > 3);
  const nota = (s, i) => (i < 4 ? 100 - i : 0) + claves.reduce((n, k) => n + Math.min(3, s.toLowerCase().split(k).length - 1), 0) + (/\d/.test(s) ? 1 : 0);
  const orden = parrafos.map((s, i) => ({ s, i, n: nota(s, i) })).sort((a, b) => b.n - a.n || a.i - b.i), dentro = [];
  let total = 0;
  for (const x of orden) { if (total + x.s.length > letras) continue; dentro.push(x); total += x.s.length; }
  return dentro.sort((a, b) => a.i - b.i).map((x) => x.s).join("\n");
}
