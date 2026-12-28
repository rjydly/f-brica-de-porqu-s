// «So if you see a little purple glow, it's not a ghost.» Un fantasma, ofendido, junto al punto violeta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, entra, rellotge, lluor, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "so@9", VIOLETA = f.en("purple"), FANTASMA = f.en("ghost");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FANTASMA, 1.06], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#211f50"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#1a183f"; c.fillRect(-900, 1880, 2900, 1200); e.objeto(c, (c) => e.caja(c, 130, 1700, 330, 330, 16, "#6d5a86")); rellotge(c, 295, 1700, 0.95, t, 0); lluor(c, 407, 1620, 0.8 * entra(t, VIOLETA - 0.2) + 0.05, t, "214,130,255"); const k = entra(t, FANTASMA - 0.35, 0.3); if (k > 0) { c.save(); c.translate(760 + 14 * Math.sin(t * 2), 1540 + 24 * Math.sin(t * 3)); c.scale(k, k); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-190, 240); g.lineTo(-190, -80); g.quadraticCurveTo(-180, -290, 0, -290); g.quadraticCurveTo(180, -290, 190, -80); g.lineTo(190, 240); for (let i = 0; i < 4; i++) g.quadraticCurveTo(190 - i * 95 - 47, 160 + 24 * Math.sin(t * 5 + i), 190 - (i + 1) * 95, 240); g.closePath(); }, "#f4f2ff")); ojos(c, 0, -100, 1.6, t, { boca: "mal", cejas: 0.7, mira: -1 }); c.restore(); } letrero(c, 540, 850, t > FANTASMA - 0.35 ? "not a ghost" : "purple glow?", 124, { fondo: t > FANTASMA - 0.35 ? "#fff" : "#d9a6ff", k: entra(t, t > FANTASMA - 0.35 ? FANTASMA - 0.1 : VIOLETA - 0.2), ang: 0.03 });
  });
}
