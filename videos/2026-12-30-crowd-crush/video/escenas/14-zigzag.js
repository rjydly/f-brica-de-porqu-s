// «Another wave. You ride it. Another pause. Another step.» El rastro en zigzag: ola, pausa, paso; ola, pausa, paso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, capet, dalt, letrero } from "../comun.js";
const f = voz.frase(14);
export const empieza = "another@14", ONA = f.en("wave"), PAUSA = f.en("pause"), PAS = f.en("step");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const pau = t > PAUSA - 0.25, u = p.suaviza(p.rango(t, PAS - 0.15, FIN + 0.1)), P = [[180, 1960], [360, 1780], [540, 1600], [720, 1420]], X = p.mezcla(P[2][0], P[3][0], u) + (pau ? 0 : 40 * Math.sin(t * 5.5)), Y = p.mezcla(P[2][1], P[3][1], u); dalt(c, t, { d: pau ? 172 : 150, ona: pau ? 0 : 1.4, buit: 880, forat: [[540, 1600, 190], [630, 1510, 160], [720, 1420, 190]] }); c.strokeStyle = "#ffd23f"; c.lineWidth = 20; c.lineCap = "round"; c.setLineDash([4, 40]); c.beginPath(); c.moveTo(180, 1960); c.lineTo(X, Y); c.stroke(); c.setLineDash([]); for (const [a, b] of P.slice(0, 3)) { c.fillStyle = "#ffd23f"; p.circulo(c, a, b, 24); c.fill(); } c.fillStyle = "rgba(143,224,92,0.28)"; c.fillRect(950, 900, 1100, 2000); capet(c, X - 105, Y + 105, 1.65, "#ffd23f", "#1f1b3d", { a: 0.7 }); capet(c, X, Y, 1.75, "#ff5c9a", "#5a3056", { monyo: 1, a: 0.7 }); const i = t > PAS - 0.2 ? 2 : pau ? 1 : 0; letrero(c, 540, 850, ["WAVE", "pause", "STEP"][i], 176, { fondo: ["#8fc3ff", "#fff", "#8fe05c"][i], k: entra(t, [ONA - 0.1, PAUSA - 0.1, PAS - 0.1][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
