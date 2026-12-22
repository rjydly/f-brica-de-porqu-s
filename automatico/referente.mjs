// Lo que mejor le va ahora al canal de referencia en YouTube (variable REFERENT, por defecto @thewhysfactory): los títulos de
// sus últimos shorts con sus vistas. Es una página pública y se lee una vez por vídeo; si no se puede, quedan los de temas/youtube.md.
import { EnvHttpProxyAgent, fetch } from "undici";

const numero = (s) => { const m = /([\d.,]+)\s*(thousand|million|billion|K|M|B)?/i.exec(s) || []; return Math.round(parseFloat((m[1] || "0").replace(/,/g, "")) * ({ thousand: 1e3, k: 1e3, million: 1e6, m: 1e6, billion: 1e9, b: 1e9 }[(m[2] || "").toLowerCase()] || 1)); };

export function lee(html) {
  const m = /var ytInitialData = (\{.*?\});<\/script>/s.exec(html);
  if (!m) return [];
  const fuera = [], mira = (o) => {
    if (!o || typeof o !== "object") return;
    const s = o.shortsLockupViewModel?.accessibilityText, x = s && /^(.*), ([\d.,]+\s*\w*) views?\b/s.exec(s);
    if (x && !/^\d+ \w+ \d{4}$/.test(x[1])) fuera.push({ titulo: x[1].replace(/\s+/g, " ").trim().slice(0, 110), vistas: numero(x[2]) });
    for (const k in o) mira(o[k]);
  };
  mira(JSON.parse(m[1]));
  return fuera;
}

export async function referente(canal = "thewhysfactory", { log = console.log } = {}) {
  if (!/^[\w.-]{3,40}$/.test(canal)) return [];
  try {
    const r = await fetch(`https://www.youtube.com/@${canal}/shorts?hl=en&gl=US`, { dispatcher: new EnvHttpProxyAgent(), signal: AbortSignal.timeout(20e3),
      headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36", "accept-language": "en-US,en;q=0.9" } });
    const lista = r.ok ? lee(await r.text()) : [];
    log(`  referente @${canal}: ${lista.length ? `${lista.length} shorts` : `no se ha podido leer (${r.status})`}`);
    return lista;
  } catch (err) { log(`  referente @${canal}: ${err.message}`); return []; }
}
