// «You're home alone. Glass breaks downstairs. Never go look.» Teo se incorpora en la cama; abajo se rompe un cristal; luego, en lo alto de la escalera, el prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, TEOP, habitacio, llit, silueta, feix, escala, letrero, prohibido } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, VIDRE = f.en("breaks"), MAI = f.en("never"), MIRAR = f.en("look");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [VIDRE, 1.0], [MAI - 0.1, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < MAI - 0.12) { habitacio(c); const n = t > VIDRE - 0.25, s = p.latido(t, VIDRE - 0.1, 0.35), k = p.rebota(p.rango(t, 0.02, 0.3)); c.save(); c.translate(10 * s * Math.sin(t * 60), 0); llit(c, 420, 2020, () => gente(c, TEOP, { x: 0, suelo: 60, giro: 0.05 * (1 - k), alto: 940, pose: "quieto", cara: n ? "susto" : "preocupado", mira: n ? 0.9 : 0.7 * w, miraY: n ? 0.6 : 0, t })); c.restore(); if (n) for (let i = 0; i < 3; i++) { const q = p.rango(t, VIDRE - 0.2 + i * 0.12, VIDRE + 0.7 + i * 0.12); c.strokeStyle = "rgba(180,220,255," + (1 - q) * (q > 0 ? 1 : 0) + ")"; c.lineWidth = 16; c.beginPath(); c.arc(980, 2060, 120 + 420 * q, 3.3, 4.6); c.stroke(); } letrero(c, 540, 850, n ? "CRASH" : "2:00 AM", n ? 170 : 126, { fondo: n ? "#9fdcff" : "#fff", k: entra(t, n ? VIDRE - 0.2 : 0.15), ang: n ? 0.04 : -0.03 }); return; } escala(c); feix(c, 90, 1860, -0.35 + 0.12 * Math.sin(t * 2.4), 700, 0.35); silueta(c, 40, 2130, 620); const x = p.mezcla(1010, 880, p.rango(t, MAI - 0.1, MIRAR)); gente(c, TEOP, { x, suelo: 1364, alto: 640, pose: "camina", cara: "preocupado", mira: -0.9, miraY: 0.5, t, ritmo: 0.6 }); prohibido(c, 470, 1620, 210, entra(t, MIRAR - 0.1)); letrero(c, 400, 850, "NEVER", 160, { fondo: "#ff3b4e", color: "#fff", k: entra(t, MAI - 0.1), ang: -0.03 });
  });
}
