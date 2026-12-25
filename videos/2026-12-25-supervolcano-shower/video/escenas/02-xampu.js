// «Minute one. You hear nothing. You’re a thousand miles away, and you have shampoo in your eyes.» Primer plano: espuma en los ojos; detrás, por la ventana, una nube que crece.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bano, ducha, letrero, ventana, tira } from "../comun.js";
const f = voz.frase(2);
export const empieza = "minute@2", NADA = f.en("nothing"), MIL = f.en("thousand"), CHAMPU = f.en("shampoo");
export function pinta(c, t) {
  const s = t > CHAMPU - 0.15, w = Math.sin(t * 9), k = p.rango(t, f.desde, f.hasta), L = [[CHAMPU - 0.1, "my eyes!!"], [MIL - 0.1, "1,000 miles"], [f.desde - 0.2, "minute 1"]].find(([a]) => t > a) || [f.desde, "minute 1"];
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [NADA, 1], [CHAMPU, 1.06], [f.hasta + 0.4, 1.12]])(t) }, () => {
    bano(c, t); ventana(c, 250, 1160, 360, 400, (c) => { c.fillStyle = "#9adcf5"; c.fillRect(-300, -300, 600, 600); c.fillStyle = "#6a5a72"; for (let i = 0; i < 6; i++) { p.circulo(c, -120 + i * 50, 170 - 140 * k * (1 - Math.abs(i - 2.5) * 0.2), 40 + 46 * k); c.fill(); } c.fillStyle = "#8fc46a"; c.fillRect(-300, 150, 600, 100); }); const r = ducha(c, 600, 1820, t, { cara: s ? "dolor" : "contento", canta: s ? 0 : 1, mira: 0, pose: s ? "cabeza" : "quieto" }); if (s) { const [X, Y] = r.cabeza, R = r.radio; e.objeto(c, (c) => { for (const q of [-1, 1]) { e.bola(c, X + q * R * 0.38, Y - R * 0.05 + 4 * w, R * 0.27, "#fff"); tira(c, [X + q * R * 0.4, Y + R * 0.1, X + q * R * 0.42, Y + R * 0.5], R * 0.12, "#fff"); } }); } letrero(c, 640, 915, L[1], 100, { fondo: L[1] === "minute 1" ? "#2b2a45" : "#ffd23f", color: L[1] === "minute 1" ? "#ffd23f" : "#1f1b3d", k: p.rebota(p.rango(t, L[0], L[0] + 0.2)), ang: -0.03 });
  });
}
