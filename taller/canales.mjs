// Lo más visto, sin claves:
//   node taller/canales.mjs canal thewhysfactory AfterMindClips …   los Shorts más vistos de los últimos 48 de cada canal (#0 es el último)
//   node taller/canales.mjs semana | mes   los Shorts más vistos de la semana o del mes en los temas de siempre, con su canal
const H = { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36", "Accept-Language": "en-US", Cookie: "SOCS=CAI" } };
const num = (s) => { const m = /([\d.,]+)\s*(thousand|million|billion|K|M|B)?\s*views/i.exec(s || ""); return m ? parseFloat(m[1].replace(/,/g, "")) * ({ t: 1e3, k: 1e3, m: 1e6, b: 1e9 }[(m[2] || "")[0]?.toLowerCase()] || 1) : 0; };
async function pagina(u) {
  const h = await (await fetch(u, { ...H, signal: AbortSignal.timeout(12000) })).text(), m = /var ytInitialData = (\{.*?\});<\/script>/s.exec(h), s = [];
  if (m) (function w(o) { if (!o || typeof o !== "object") return; const x = o.shortsLockupViewModel; if (x) { const a = x.accessibilityText || ""; s.push({ a: a.replace(/ - play Short$/, ""), vistas: num(a), id: x.onTap?.innertubeCommand?.reelWatchEndpoint?.videoId }); } for (const k in o) w(o[k]); })(JSON.parse(m[1]));
  return s;
}
const [modo, ...A] = process.argv.slice(2), M = (v) => `${(v / 1e6).toFixed(2)}M`;
if (modo === "canal") for (const [c, s] of await Promise.all(A.map(async (c) => [c, await pagina(`https://www.youtube.com/@${c}/shorts?hl=en&gl=US`).catch(() => [])]))) {
  console.log(`\n## @${c} (${s.length})`);
  s.slice(0, 48).map((x, i) => ({ ...x, i })).sort((a, b) => b.vistas - a.vistas).slice(0, 12).forEach((x) => console.log(`#${x.i} ${M(x.vistas)} ${x.a.slice(0, 120)}`));
} else {
  const T = ["animated survival tips never do this", "how to survive animation", "what to do if", "what if animation science", "why does your body do this", "body trick try this now", "type this challenge keyboard", "comment what your phone", "secret phone feature", "psychology animated cartoon", "moms who vs moms who", "which friend are you", "plane emergency", "someone follows you at night", "animal attack what to do", "nuclear flash what to do", "winter storm what to do", "scam call", "why airplane", "why school", "why do cats", "why do dogs", "funny tutorial animated", "emergency alert phone", "2027 space", "hidden purpose everyday object"];
  const todos = new Map();
  (await Promise.all(T.map((t) => pagina(`https://www.youtube.com/results?search_query=${encodeURIComponent(t)}&sp=${modo === "mes" ? "EgQIBBAJ" : "EgQIAxAJ"}&hl=en&gl=US`).catch(() => [])))).forEach((r, i) => r.forEach((x) => todos.has(x.id) || todos.set(x.id, { ...x, q: T[i] })));
  const L = [...todos.values()].sort((a, b) => b.vistas - a.vistas).slice(0, 60);
  await Promise.all(L.map(async (x) => { x.canal = await fetch(`https://www.youtube.com/oembed?format=json&url=https://youtu.be/${x.id}`, { headers: { "User-Agent": "fabrica-de-porques/1.0" }, signal: AbortSignal.timeout(12000) }).then((r) => r.json()).then((j) => j.author_url.split("/").pop()).catch(() => "?"); }));
  L.forEach((x) => console.log(`${M(x.vistas)} ${x.canal} | ${x.a.slice(0, 120)} | ${x.id} [${x.q}]`));
}
