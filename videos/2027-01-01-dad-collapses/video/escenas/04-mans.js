// «Two hands.» Dos manos enormes, abiertas, sobre un fondo limpio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, fondo, entra, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "two@4", DUES = f.en("Two");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffd23f", "#ffcb2b"); const k = p.rebota(p.rango(t, f.desde - 0.05, f.desde + 0.25)); for (const q of [-1, 1]) { c.save(); c.translate(540 + q * 250, 1640 + 8 * Math.sin(t * 6)); c.rotate(q * (0.1 + 0.05 * Math.sin(t * 5))); c.scale(q * k * 1.15, k * 1.15); e.objeto(c, (c) => { e.caja(c, -80, 120, 160, 700, 50, "#f2559a"); tira(c, [-96, 60, -190, -10, -214, -90], 62, "#eeb083"); for (let i = 0; i < 4; i++) { const H = [200, 236, 226, 176][i]; e.caja(c, -106 + i * 54, -60 - H, 50, H + 80, 25, "#eeb083"); } e.caja(c, -116, -50, 226, 210, 74, "#eeb083"); }); c.restore(); } letrero(c, 540, 850, "TWO HANDS", 158, { fondo: "#ff3b4e", color: "#fff", k: entra(t, f.desde + 0.05), ang: -0.03 });
  });
}
