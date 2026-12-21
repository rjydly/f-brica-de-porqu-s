// Manda el vídeo y el informe por Telegram (gratis). Sin TELEGRAM_BOT_TOKEN y TELEGRAM_CHAT_ID no hace nada.
import { readFileSync, statSync } from "node:fs";
import { EnvHttpProxyAgent, FormData, fetch } from "undici";
import { ff } from "../nucleo/base.mjs";

const red = new EnvHttpProxyAgent();
const hay = () => process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID;

async function manda(metodo, campos) {
  const f = new FormData();
  f.set("chat_id", process.env.TELEGRAM_CHAT_ID);
  for (const [k, v] of Object.entries(campos)) v instanceof Blob ? f.set(k, v, "video.mp4") : f.set(k, String(v));
  const r = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/${metodo}`, { method: "POST", body: f, dispatcher: red, signal: AbortSignal.timeout(600e3) })
    .catch((err) => { throw new Error(`no se pudo conectar (${err.cause?.code || err.name})`); }); // sin la dirección: lleva el token
  if (!r.ok) throw new Error(`${metodo} ${r.status}: ${(await r.text()).slice(0, 200)}`);
}

export async function mensaje(texto) {
  if (!hay()) return;
  try { await manda("sendMessage", { text: texto.slice(0, 4000), disable_web_page_preview: true }); } catch (err) { console.log(`[telegram] ${err.message}`); }
}

export async function video(mp4, texto) {
  if (!hay()) { console.log("[telegram] sin configurar: el vídeo queda en salida/ y en los artefactos de Actions"); return; }
  let ruta = mp4;
  if (statSync(mp4).size > 49e6) { // los bots no pueden subir más de 50 MB
    ruta = mp4.replace(/\.mp4$/, "-telegram.mp4");
    ff(["-i", mp4, "-c:v", "libx264", "-crf", "25", "-preset", "medium", "-maxrate", "5M", "-bufsize", "10M", "-c:a", "copy", "-movflags", "+faststart", ruta]);
  }
  await manda("sendVideo", { video: new Blob([readFileSync(ruta)], { type: "video/mp4" }), caption: texto.slice(0, 1024), width: 1080, height: 1920, supports_streaming: true });
  console.log("[telegram] vídeo enviado");
}
