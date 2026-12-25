// «So no sucking. No knife. No ice. And no belt around your leg.» La ventosa, el cuchillo, el cubito y el cinturón se presentan voluntarios; a cada uno, su cruz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, prohibido, rayos, tira } from "../comun.js";
const f = voz.frase(4);
export const empieza = "so@4", T = [f.en("sucking"), f.en("knife"), f.en("ice"), f.en("belt")];
export function pinta(c, t) {
  const P = [[290, 1030], [790, 1030], [290, 1600], [790, 1600]], w = Math.sin(t * 7);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.06], [f.hasta + 0.4, 1]])(t) }, () => {
    rayos(c, t, "#6a4fc0", "#7559ca", 1300); P.forEach(([x, y], i) => { const k = p.rebota(p.rango(t, f.desde - 0.1 + i * 0.09, f.desde + 0.1 + i * 0.09)), no = t > T[i], o = { boca: no ? "mal" : "risa", cejas: no ? -0.9 : 0, mira: 0.6 * w }; if (k <= 0.02) return; c.save(); c.translate(x, y - (no ? 0 : 26 * Math.abs(Math.sin(t * 6 + i)))); c.scale(k, k); e.objeto(c, (c) => { c.save(); if (i === 0) { e.caja(c, -26, -200, 52, 220, 14, "#c98a52"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-60, 0); g.quadraticCurveTo(-70, 90, -170, 170); g.lineTo(170, 170); g.quadraticCurveTo(70, 90, 60, 0); g.closePath(); }, "#ff5c6c"); ojos(c, 0, 90, 0.95, t, o); } else if (i === 1) { c.rotate(0.12 * w); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-70, 60); g.lineTo(-70, -170); g.quadraticCurveTo(-60, -230, 0, -240); g.quadraticCurveTo(100, -140, 80, 60); g.closePath(); }, "#dfe6f5"); e.caja(c, -80, 50, 170, 160, 30, "#8a5a34"); ojos(c, 6, -60, 0.95, t, o); } else if (i === 2) { e.caja(c, -160, -150, 320, 320, 50, "#a8e4ff"); c.fillStyle = "rgba(255,255,255,0.7)"; c.fillRect(-120, -118, 90, 26); ojos(c, 0, 10, 1.3, t, o); } else { for (const [q, W] of [["#1f1b3d", 74], ["#8a5a34", 52]]) { c.strokeStyle = q; c.lineWidth = W; p.ovalo(c, 0, 40, 175, 120); c.stroke(); }; e.caja(c, -70, -140, 140, 110, 20, "#ffd23c"); ojos(c, 0, 50, 0.95, t, o); } c.restore(); }); c.restore(); prohibido(c, x, y, 215, no ? p.rebota(p.rango(t, T[i], T[i] + 0.14)) : 0); });
  });
}
