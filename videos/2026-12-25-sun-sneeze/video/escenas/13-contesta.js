// «Day two. The lines are back. You dial. And grandpa picks up.» A un lado, Teo marca en un teléfono de cable; el cable cruza la pantalla y al otro lado el abuelo descuelga, en bata y antifaz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, TEO, fondo, gente, letrero, telefono, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "day@13", VUELVE = f.en("back"), MARCA = f.en("dial"), COGE = f.en("picks");
export const ANTIFAZ = (c, r) => e.objeto(c, (c) => { const [x, y] = r.cabeza, k = r.radio / 100; e.caja(c, x - 90 * k, y - 106 * k, 180 * k, 62 * k, 28 * k, "#7a5ac0"); });
export function pinta(c, t) {
  const n = t > COGE - 0.1, w = Math.sin(t * 6), s = p.rango(t, MARCA, COGE - 0.1) > 0 && !n ? 1 : 0, u = p.rango(t, MARCA, COGE - 0.1);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [MARCA, 1], [f.hasta + 0.4, 1.07]])(t) }, () => {
    c.save(); c.beginPath(); c.rect(-900, -900, 2900, 2170); c.clip(); fondo(c, "#ffd9a8", "#ffd09a", 1180, "#d99a5c"); gente(c, TEO, { x: 330, suelo: 1560, alto: 860, pose: "quieto", cara: n ? "contento" : t > MARCA ? "preocupado" : "feliz", mira: 1, miraY: 0.3, giro: 0.04 * w, t, ...(t > VUELVE ? { manoD: [470, 1090] } : {}) }); if (t > VUELVE - 0.1) telefono(c, 790, 1100, 1.05 * p.rebota(p.rango(t, VUELVE - 0.1, VUELVE + 0.15)), t, { colgado: t < MARCA ? 1 : 0, boca: "risa" }); if (t > MARCA) e.objeto(c, (c) => tira(c, [462, 1000, 476, 1120], 54, "#e0404f")); c.restore(); c.save(); c.beginPath(); c.rect(-900, 1270, 2900, 2000); c.clip(); fondo(c, "#5a4a9a", "#544490", 1990, "#3a2f70"); const r = gente(c, ABUELO, { x: 700, suelo: 2330, alto: 860, pose: n ? "quieto" : "quieto", cara: n ? "contento" : s ? "ahogo" : "dormido", mira: -1, giro: n ? 0.05 * w : 0.1 + 0.02 * w, t, ...(n ? { manoI: [600, 1780] } : {}) }); ANTIFAZ(c, r); telefono(c, 250, 1960, 1.0, t, { suena: s, colgado: n ? 0 : 1, boca: s ? "o" : "feliz" }); if (n) e.objeto(c, (c) => tira(c, [590, 1700, 600, 1820], 54, "#e0404f")); c.restore(); c.fillStyle = "#1f1b3d"; c.fillRect(-900, 1262, 2900, 16); if (t > MARCA) { for (const [q, W] of [["#1f1b3d", 26], ["#ffe04a", 14]]) { c.strokeStyle = q; c.lineWidth = W; c.beginPath(); c.moveTo(1010, 1150); for (let i = 0; i <= 14; i++) c.lineTo(1010 - 30 * Math.abs(Math.sin(i * 1.3)) + 8 * Math.sin(t * 9 + i), 1150 + i * 34); c.stroke(); } e.bola(c, 1000, 1150 + 480 * ((u * 3) % 1), 26, "#fff"); } if (t < MARCA) letrero(c, 780, 800, "DAY 2", 130, { fondo: "#1f1b3d", color: "#ffe04a", k: p.rebota(p.rango(t, f.desde, f.desde + 0.2)), ang: 0.04 });
  });
}
