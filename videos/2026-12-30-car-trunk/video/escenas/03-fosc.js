// «Total dark. No phone. And nobody knows where you are. Which is the whole point of hide and seek.» Oscuridad total: solo se ven los ojos de Teo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, letrero, prohibido } from "../comun.js";
const f = voz.frase(3);
export const empieza = "total@3", FOSC = f.en("dark"), MOBIL = f.en("phone"), NINGU = f.en("nobody"), GRACIA = f.en("point");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#07061a"; c.fillRect(-900, -900, 2900, 3800); const pp = (t % 2.3) < 0.13, mx = 40 * Math.sin(t * 1.7), my = 16 * Math.sin(t * 2.3); c.fillStyle = "rgba(60,56,120,0.35)"; p.circulo(c, 540, 1560, 420); c.fill(); for (const q of [-1, 1]) { const X = 540 + q * 120; if (pp) { c.strokeStyle = "#fff"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(X - 60, 1540); c.lineTo(X + 60, 1540); c.stroke(); } else { c.fillStyle = "#fff"; p.circulo(c, X, 1540, 92); c.fill(); c.fillStyle = "#1f1b3d"; p.circulo(c, X + mx * 0.8, 1540 + my, 40); c.fill(); c.fillStyle = "#fff"; p.circulo(c, X + mx * 0.8 + 12, 1526 + my, 12); c.fill(); } } const i = t > GRACIA - 0.6 ? 3 : t > NINGU - 0.1 ? 2 : t > MOBIL - 0.2 ? 1 : 0; if (i === 1) { const k = entra(t, MOBIL - 0.1); c.save(); c.translate(540, 1900); c.scale(k, k); c.globalAlpha = 0.9; e.objeto(c, (c) => e.caja(c, -60, -100, 120, 200, 20, "#3a3878")); prohibido(c, 0, 0, 120, 1); c.restore(); } letrero(c, 540, 880, ["total DARK", "NO phone", "NOBODY knows", "that's the GAME"][i], [146, 150, 126, 108][i], { fondo: ["#fff", "#fff", "#ff3b4e", "#ffd23f"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [FOSC - 0.2, MOBIL - 0.1, NINGU, GRACIA - 0.5][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
