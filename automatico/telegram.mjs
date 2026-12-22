// Manda el vídeo y el informe por Telegram (gratis). Sin TELEGRAM_BOT_TOKEN y TELEGRAM_CHAT_ID no hace nada.
import { readFileSync, statSync } from "node:fs";
import { EnvHttpProxyAgent, FormData, fetch } from "undici";
import { ff } from "../nucleo/base.mjs";

const red = new EnvHttpProxyAgent();
const hay = () => process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID;

async function manda(metodo, campos) {
  const f = new FormData();
  f.set("chat_id", process.env.TELEGRAM_CHAT_ID);
  for (const [k, v] of Object.entries(campos)) v instanceof Blob ? f.set(k, v, v.type === "image/jpeg" ? "portada.jpg" : "video.mp4") : f.set(k, String(v));
  const base = process.env.TELEGRAM_API_BASE || "https://api.telegram.org";
  for (let i = 0; ; i++) {
    let mal, repite = true, seg = 10 * (i + 1);
    try {
      const r = await fetch(`${base}/bot${process.env.TELEGRAM_BOT_TOKEN}/${metodo}`, { method: "POST", body: f, dispatcher: red, signal: AbortSignal.timeout(600e3) });
      if (r.ok) return;
      const texto = await r.text();
      mal = `${metodo} ${r.status}: ${texto.slice(0, 200)}`;
      repite = r.status === 429 || r.status >= 500;
      seg = Number(/"retry_after":\s*(\d+)/.exec(texto)?.[1]) || seg;
    } catch (err) { mal = `no se pudo conectar (${err.cause?.code || err.name})`; } // sin la dirección: lleva el token
    if (!repite || i >= 3) throw new Error(mal);
    console.log(`[telegram] ${mal}; lo intento otra vez`);
    await new Promise((ok) => setTimeout(ok, seg * 1000 * Number(process.env.GEMINI_ESPERA ?? 1)));
  }
}

// Que se vea en la página de la ejecución, no solo en el registro.
const avisa = (texto) => console.log(process.env.GITHUB_ACTIONS ? `::warning title=Telegram::${texto.replace(/\s+/g, " ")}` : `[telegram] ${texto}`);

export async function mensaje(texto) {
  if (!hay()) return;
  try { await manda("sendMessage", { text: texto.slice(0, 4000), disable_web_page_preview: true }); } catch (err) { avisa(`L'informe no s'ha enviat: ${err.message}`); }
}

export async function foto(jpg) {
  if (!hay()) return;
  try { await manda("sendPhoto", { photo: new Blob([readFileSync(jpg)], { type: "image/jpeg" }) }); } catch (err) { avisa(`La miniatura no s'ha enviat: ${err.message}`); }
}

export async function video(mp4, texto) {
  if (!hay()) { avisa("El vídeo no s'ha enviat: falten els secrets TELEGRAM_BOT_TOKEN i TELEGRAM_CHAT_ID. És a Artifacts."); return; }
  let ruta = mp4;
  if (statSync(mp4).size > 49e6) { // los bots no pueden subir más de 50 MB
    ruta = mp4.replace(/\.mp4$/, "-telegram.mp4");
    ff(["-i", mp4, "-c:v", "libx264", "-crf", "25", "-preset", "medium", "-maxrate", "5M", "-bufsize", "10M", "-c:a", "copy", "-movflags", "+faststart", ruta]);
  }
  try {
    await manda("sendVideo", { video: new Blob([readFileSync(ruta)], { type: "video/mp4" }), caption: texto.slice(0, 1024), width: 1080, height: 1920, supports_streaming: true });
    console.log("[telegram] vídeo enviado");
  } catch (err) { avisa(`El vídeo no s'ha enviat (és a Artifacts): ${err.message}`); }
}
