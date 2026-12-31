// «Why did it start for everybody, at the same time?» Tres relojes sobre tres cabezas, la misma hora.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, JO, PETIT, PARE, sombra, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "why@4", TOTS = f.en("everybody"), ALHORA = f.en("same");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#4a43a0", "#453e98", 2060, "#38327f"); const n = t > ALHORA - 0.2; [[PARE, 200, 820], [PETIT, 540, 660], [JO, 880, 800]].forEach(([Q, x, H], i) => { sombra(c, x, 2106, 140); gente(c, Q, { x, suelo: 2100, alto: H, pose: "cabeza", cara: "dolor", mira: i === 2 ? -0.6 : 0, giro: 0.03 * Math.sin(t * 2 + i), t: t + i }); const k = entra(t, TOTS - 0.3 + i * 0.12); if (k <= 0) return; const Y = 1140 + 8 * Math.sin(t * 3 + i); c.save(); c.translate(x, Y); c.scale(k, k); e.objeto(c, (c) => e.bola(c, 0, 0, 118, n ? "#ffd23f" : "#fff")); c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; c.lineCap = "round"; const a = n ? -0.8 : -0.8 + (3 - i) * 5 * (ALHORA - 0.2 - t); c.beginPath(); c.moveTo(0, 0); c.lineTo(76 * Math.cos(a), 76 * Math.sin(a)); c.moveTo(0, 0); c.lineTo(50 * Math.cos(a * 0.4 + 2), 50 * Math.sin(a * 0.4 + 2)); c.stroke(); c.restore(); }); letrero(c, 540, 850, n ? "the SAME time" : "WHY?", n ? 124 : 190, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? ALHORA - 0.15 : f.desde + 0.05), ang: -0.03 });
  });
}
