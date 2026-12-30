// «First, bad news. It's not China. From almost anywhere in the US, it's the Indian Ocean.» El globo atravesado por una flecha: no sale en China, sale en el océano Índico.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, espai, texto, letrero, prohibido, flecha } from "../comun.js";
const f = voz.frase(2);
export const empieza = "first@2", MAL = f.en("bad"), XINA = f.en("China"), INDIC = f.en("Indian");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    espai(c, t); const X = 540, Y = 1560, R = 420, n = t > INDIC - 0.7; e.objeto(c, (c) => e.bola(c, X, Y, R, "#4c8dff")); c.save(); p.circulo(c, X, Y, R); c.clip(); c.fillStyle = "#7fce62"; const m = 8 * Math.sin(t * 1.2); for (const [a, b, w2, h2, g] of [[-210 + m, -190, 170, 110, 0.3], [-130 + m, 60, 90, 160, -0.3], [250 + m, -160, 160, 120, 0.2], [90 + m, -40, 90, 130, 0]]) { c.beginPath(); c.ellipse(X + a, Y + b, w2, h2, g, 0, 6.284); c.fill(); } c.fillStyle = "#ffcf5c"; c.beginPath(); c.ellipse(X + 270 + m, Y - 130, 80, 56, 0.2, 0, 6.284); c.fill(); c.restore(); const u = p.llega(p.rango(t, n ? INDIC - 0.7 : MAL, n ? INDIC : XINA)); const P = n ? [230, 250] : [250, -140]; const a = Math.atan2(P[1] + 200, P[0] + 220), L = Math.hypot(P[1] + 200, P[0] + 220) * u; if (L > 40) flecha(c, X - 220, Y - 200, L, a, n ? "#ffd23f" : "#ff3b4e", { ancho: 60 }); c.fillStyle = "#ff3b4e"; p.circulo(c, X - 220, Y - 200, 26); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; c.stroke(); texto(c, X - 230, Y - 275, "YOU", 70, { color: "#fff", contorno: "#1f1b3d" }); if (!n) { texto(c, X + 262, Y + 48, "China", 74, { color: "#fff", contorno: "#1f1b3d", k: entra(t, XINA - 0.2) }); if (t > XINA) prohibido(c, X + 260, Y - 120, 120, entra(t, XINA + 0.1)); } else { const q = (t * 0.9) % 1; c.strokeStyle = "rgba(255,255,255," + (1 - q) + ")"; c.lineWidth = 12; p.circulo(c, X + 230, Y + 250, 30 + 90 * q); c.stroke(); } letrero(c, 540, 850, n ? "the INDIAN OCEAN" : "NOT China", n ? 104 : 146, { fondo: n ? "#8fc3ff" : "#ff3b4e", color: n ? undefined : "#fff", k: entra(t, n ? INDIC - 0.2 : XINA - 0.2), ang: n ? -0.03 : 0.03 });
  });
}
