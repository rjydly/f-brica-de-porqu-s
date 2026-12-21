// Las fuentes del guion: artículos de Wikipedia (gratis y sin clave). La búsqueda de Google de Gemini no entra en el
// nivel gratuito, así que los datos salen de aquí y el modelo no puede poner otros.
import { EnvHttpProxyAgent, fetch } from "undici";

const red = new EnvHttpProxyAgent();
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(idioma, params) {
  const url = `https://${idioma}.wikipedia.org/w/api.php?${new URLSearchParams({ format: "json", formatversion: "2", maxlag: "5", ...params })}`;
  for (let i = 0; ; i++) {
    const r = await fetch(url, { dispatcher: red, headers: { "user-agent": "fabrica-de-porques/1.0" }, signal: AbortSignal.timeout(30e3) });
    if (r.ok) return r.json();
    if (i >= 2 || ![429, 500, 502, 503].includes(r.status)) throw new Error(`Wikipedia respondió ${r.status}`);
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

// De un artículo largo, el principio y los párrafos que más hablan de lo que se busca.
function recorta(texto, busqueda, letras) {
  const parrafos = texto.split(/\n+/).filter((x) => x.length > 60);
  const claves = busqueda.toLowerCase().split(/\W+/u).filter((x) => x.length > 3);
  const nota = (s, i) => (i < 4 ? 100 - i : 0) + claves.reduce((n, k) => n + Math.min(3, s.toLowerCase().split(k).length - 1), 0) + (/\d/.test(s) ? 1 : 0);
  const orden = parrafos.map((s, i) => ({ s, i, n: nota(s, i) })).sort((a, b) => b.n - a.n || a.i - b.i), dentro = [];
  let total = 0;
  for (const x of orden) { if (total + x.s.length > letras) continue; dentro.push(x); total += x.s.length; }
  return dentro.sort((a, b) => a.i - b.i).map((x) => x.s).join("\n");
}
