// La búsqueda en la web: Tavily, gratis hasta 1.000 búsquedas al mes y sin tarjeta (https://app.tavily.com). Sin
// TAVILY_API_KEY no se busca nada y todo sigue con Wikipedia y las páginas oficiales.
// La búsqueda de Google de Gemini no sirve para esto: sus condiciones no dejan leer ni guardar los resultados con un programa.
import { EnvHttpProxyAgent, fetch } from "undici";

const red = new EnvHttpProxyAgent();
// Lo que escribe cualquiera, y lo que no se puede leer sin entrar: no son fuentes.
const FUERA = ["reddit.com", "quora.com", "facebook.com", "instagram.com", "tiktok.com", "youtube.com", "x.com", "twitter.com", "pinterest.com", "linkedin.com", "fandom.com"];
export const hayWeb = () => !!process.env.TAVILY_API_KEY;

// Una búsqueda (un crédito). tiempo (day, week, month, year): solo lo publicado en ese tiempo. Devuelve [{ titulo, url, resumen, texto, fecha }], o nada si falla.
async function busca(query, { noticias = false, tiempo, max = 5, entero = false, letras = 200, log = console.log } = {}) {
  if (!hayWeb()) return [];
  try {
    const r = await fetch(`${process.env.TAVILY_API_BASE || "https://api.tavily.com"}/search`, {
      method: "POST", dispatcher: red, signal: AbortSignal.timeout(40e3),
      headers: { authorization: `Bearer ${process.env.TAVILY_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ query: String(query).slice(0, 380), topic: noticias ? "news" : "general", search_depth: "basic", max_results: max, safe_search: true, include_published_date: true, ...(tiempo ? { time_range: tiempo, filter_by_published_date: true } : {}), include_raw_content: entero ? "text" : false, exclude_domains: FUERA }),
    });
    if (!r.ok) { log(`[web] «${query}»: HTTP ${r.status}${{ 401: " (la clave no vale)", 429: " (demasiadas seguidas)", 432: " (créditos del mes agotados)", 433: " (límite de gasto)", 434: " (sin sitio ahora mismo)" }[r.status] || ""}`); return []; }
    return ((await r.json()).results || []).filter((x) => /^https:\/\//.test(x.url)).map((x) => ({ titulo: linea(x.title, 140), url: x.url, resumen: linea(x.content, letras), texto: x.raw_content || x.content || "", fecha: linea(x.published_date, 30) }));
  } catch (err) { log(`[web] «${query}»: ${err.cause?.code || err.message}`); return []; }
}
const linea = (s, n) => String(s || "").replace(/\s+/g, " ").trim().slice(0, n);

// De qué habla la gente esta semana, en titulares. Dos créditos.
export async function viral(op = {}) {
  const l = [
    ...await busca("viral trends and memes this week explained: what everyone is talking about", { ...op, tiempo: "week", max: 8, letras: 900 }),
    ...await busca("everyone is watching: record-breaking new movie, series finale or trailer this week", { ...op, noticias: true, tiempo: "week", max: 12 }),
  ];
  return l.filter((x, i) => l.findIndex((y) => y.url === x.url) === i);
}

// Páginas enteras para contar el tema con datos: hasta dos por búsqueda, con su texto recortado a lo que se busca.
export async function paginas(busquedas, recorta, { letras = 5000, ...op } = {}) {
  const fuera = [];
  for (const b of busquedas.slice(0, 3)) {
    let n = 0;
    for (const x of await busca(b, { ...op, entero: true })) {
      const texto = recorta(x.texto, b, letras, 40);
      if (n >= 2 || texto.length < 400 || fuera.some((f) => new URL(f.url).hostname === new URL(x.url).hostname)) continue;
      fuera.push({ titulo: x.titulo, url: x.url, texto });
      n++;
    }
  }
  return fuera;
}
