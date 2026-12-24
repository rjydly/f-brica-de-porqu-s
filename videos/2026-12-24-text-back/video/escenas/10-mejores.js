// «Same cookies. But now they looked like the best cookies in the world.» Las dos galletas suben a un pedestal con focos, corona y alfombra roja; flashes y manos que aplauden.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, SAMIR, estallido, galleta, gente } from "../comun.js";
const f = voz.frase(10);
export const empieza = "same@10", AHORA = f.en("now"), MEJORES = f.en("best");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, AHORA - 0.1, MEJORES)), L = p.rango(t, MEJORES - 0.1, MEJORES + 0.1), w = Math.sin(t * 7), y = p.mezcla(1650, 1200, u), fl = Math.max(...[0.1, 0.35, 0.55, 0.9].map((d) => p.latido(t, MEJORES + d, 0.12)));
  p.pantalla(c, { x: 540, y: 1100, zoom: p.recorrido([[f.desde, 1.24], [AHORA, 1.14], [MEJORES, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    c.fillStyle = p.mezclaColor("#5fb8d9", "#2a1a4c", p.rango(t, AHORA - 0.1, MEJORES - 0.2)); c.fillRect(-900, -900, 2900, 3700); if (u > 0) for (const q of [-1, 1]) { const a = q * (0.22 + 0.12 * w); c.save(); c.globalAlpha = 0.28 * u; c.fillStyle = "#fff6b8"; c.beginPath(); const X = 540 + q * 560; c.moveTo(X, 300); c.lineTo(540 - 260 + 160 * a, 1500); c.lineTo(540 + 260 + 160 * a, 1500); c.closePath(); c.fill(); c.restore(); } c.fillStyle = "#c9303f"; p.poligono(c, [[400, 1500], [680, 1500], [1000, 2500], [80, 2500]]); c.globalAlpha = u; c.fill(); c.globalAlpha = 1; e.objeto(c, (c) => { e.caja(c, 330, y + 90, 420, 900, 20, "#ffc93c"); e.caja(c, 290, y + 80, 500, 70, 20, "#ffd96b"); }); e.objeto(c, (c) => { for (const q of [0, 1]) { const x = 430 + q * 220, Y = y - 20 - 20 * Math.abs(Math.sin(t * 6 + q)); galleta(c, x, Y, 104, t, { i: q, cara: u > 0.6 ? "risa" : "feliz", ang: 0.1 * Math.sin(t * 6 + q), brillo: L }); if (L > 0) { c.save(); c.translate(x, Y - 100); c.scale(p.rebota(L), p.rebota(L)); e.pieza(c, (g) => p.poligonoRedondo(g, [[-64, 10], [-76, -70], [-34, -30], [0, -92], [34, -30], [76, -70], [64, 10]], 6), "#ffc93c"); c.restore(); } } });
    if (u > 0.3) [[130, BRUNO, 0], [950, IRIS, 1], [540, SAMIR, 2]].forEach(([x, q, i]) => { if (i === 2) return; gente(c, q, { x, suelo: 2190 - 40 * Math.abs(Math.sin(t * 9 + i)), alto: 900, pose: "arriba", cara: "contento", mira: i ? -1 : 1, giro: 0.08 * Math.sin(t * 8 + i), t: t + i }); }); estallido(c, 540, y, 620, p.rango(t, MEJORES - 0.05, MEJORES + 0.15), "#fff6b8"); if (fl > 0) { c.save(); c.globalAlpha = 0.22 * fl; c.fillStyle = "#fff"; c.fillRect(-900, -900, 2900, 3700); c.restore(); }
  });
}
