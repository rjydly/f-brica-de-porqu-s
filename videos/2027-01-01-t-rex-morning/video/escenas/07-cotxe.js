// «So you get in the car. It bites with eight thousand pounds. The car is now a convertible.» El T. rex arranca el techo del coche; ahora es un descapotable.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, NO, trex, carrer, cotxe, tiembla, estallido, rayas, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", COTXE = f.en("car"), MOS = f.en("bites"), VUIT = f.en("eight"), DESC = f.en("convertible");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [MOS, 1.05], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const m = t > f.en("the", 2) - 0.1, d = t > MOS - 0.05; const v = m ? (t - f.desde) * 560 : 0; carrer(c, t, { x: v }); const NR = (c) => gente(c, NO, { x: -30, suelo: 10, alto: 460, pose: m ? "arriba" : "quieto", cara: m ? "feliz" : d ? "grito" : "susto", mira: 0.5, t }); if (!m) { const u = p.llega(p.rango(t, MOS - 0.4, MOS)); if (t > MOS - 0.4) trex(c, p.mezcla(-500, 130, u), 2060, 1.05, t, { boca: d ? 0.15 + 0.1 * Math.sin(t * 20) : 0.9, ulls: "enfado", ang: 0.16 * u }); const [sx, sy] = d ? tiembla(t, MOS, 0.6, 18) : [0, 0]; cotxe(c, 660 + sx, 2130 + sy, 1.15, t, { sostre: d ? 0 : 1, gira: d ? 0 : 1 }, NR); if (d) { const q = t - MOS; c.save(); c.translate(560, 1330 - 30 * Math.sin(q * 10)); c.rotate(-0.25 + 0.08 * Math.sin(t * 16)); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-180, 60); g.lineTo(-120, -50); g.lineTo(130, -50); g.lineTo(200, 60); g.closePath(); }, "#ff5c5c")); c.restore(); estallido(c, 560, 1440, 300, p.rango(t, MOS, MOS + 0.4)); } } else { rayas(c, t, { y0: 1300, y1: 2000, n: 8, dir: -1, color: "rgba(255,255,255,0.6)" }); cotxe(c, 540, 2130 - 6 * Math.abs(Math.sin(t * 12)), 1.3, t, { sostre: 0 }, NR); } const i = m ? 2 : t > VUIT - 0.15 ? 1 : 0; letrero(c, 540, 850, [d ? "CRUNCH!" : "get in the CAR", "8,000 POUNDS", "a CONVERTIBLE"][i], [d ? 180 : 112, 126, 124][i], { fondo: ["#fff", "#ff3b4e", "#8fe05c"][i], color: i === 1 ? "#fff" : undefined, k: entra(t, [d ? MOS : COTXE - 0.15, VUIT - 0.1, f.en("the", 2) + 0.3][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
