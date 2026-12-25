// «By about nineteen thousand miles. Which sounds like a lot.» Cinta métrica larguísima entre la Tierra y Apofis; la Tierra, en tumbona y con gafas de sol.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { apofis, espacio, letrero, tierra, tira } from "../comun.js";
const f = voz.frase(9);
export const empieza = "by@9", MILLAS = f.en("miles"), MUCHO = f.en("lot");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.desde + 0.1, MILLAS)), w = Math.sin(t * 4), g = p.rebota(p.rango(t, MUCHO - 0.4, MUCHO - 0.1));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [MILLAS, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    espacio(c, t); const x = p.mezcla(480, 830, u), y = p.mezcla(1560, 1130, u); e.objeto(c, (c) => { c.save(); c.translate(400, 1560); c.rotate(Math.atan2(y - 1560, x - 400)); const L = Math.hypot(x - 400, y - 1560); e.caja(c, 0, -30, L, 60, 4, "#ffd23f"); c.fillStyle = "#1f1b3d"; for (let i = 1; i < L / 26; i++) c.fillRect(i * 26, -28, 5, i % 4 ? 18 : 32); c.restore(); }); apofis(c, 830 + 6 * w, 1130 + 8 * w, 130, t, { mira: -0.7, miraY: 0.5, boca: "feliz", ang: 0.1 * w }); tierra(c, 330, 1650, 270, t, { ang: -0.08 + 0.03 * w, boca: "feliz", mira: 0.4 }); if (g > 0) e.objeto(c, (c) => { c.save(); c.translate(330, 1620 - 260 * (1 - Math.min(1, g))); c.rotate(-0.08); for (const q of [-1, 1]) e.caja(c, q * 104 - 88, -60, 176, 118, 40, "#1f1b3d"); e.caja(c, -30, -34, 60, 22, 6, "#1f1b3d"); c.restore(); }); if (g > 0) { tira(c, [590, 1690, 690, 1680, 700, 1590 + 6 * w], 36, "#3fa0f0"); e.objeto(c, (c) => { e.pieza(c, (h) => p.poligono(h, [[640, 1470 + 6 * w], [780, 1470 + 6 * w], [752, 1600 + 6 * w], [668, 1600 + 6 * w]]), "#ff9a3d"); tira(c, [730, 1470 + 6 * w, 790, 1390 + 6 * w], 12, "#ff5c8a"); }); } if (t > MILLAS - 0.35) letrero(c, 540, 870, "19,000 miles", 122, { fondo: "#ffd23f", k: p.rebota(p.rango(t, MILLAS - 0.35, MILLAS - 0.1)), ang: -0.03 });
  });
}
