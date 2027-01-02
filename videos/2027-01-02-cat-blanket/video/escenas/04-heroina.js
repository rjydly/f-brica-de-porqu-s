// «So you bring out your softest blanket. It curls up. You feel like a hero.» Nora deja la manta, el gato se enrosca; capa de heroína.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, rayos, gatet, gatJau, neu, entrada, mantaMans, manta, sombra, corazones, rot, NORA } from "../comun.js";
const f = voz.frase(4);
export const empieza = "so@4", TREU = f.en("bring"), ENROSCA = f.en("curls"), HEROI = f.en("hero");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [HEROI - 0.3, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const a = t > ENROSCA - 0.15, n = t > HEROI - 0.45; if (n) rayos(c, t, "#ffd23f", "#ffdf70", 1500); else entrada(c, t, { porta: 830 });
    if (n) { c.fillStyle = "#cdd8fb"; c.fillRect(-900, 2010, 2900, 1200); const k = p.rebota(p.rango(t, HEROI - 0.45, HEROI - 0.15)); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(600, 1560); g.lineTo(780, 1560); g.bezierCurveTo(880 + 60 * k, 1700, 890 + 70 * k + 16 * Math.sin(t * 7), 1860, 870 + 60 * k + 22 * Math.sin(t * 7), 1985); g.quadraticCurveTo(690, 2030, 510 - 60 * k + 22 * Math.sin(t * 7 + 1), 1985); g.bezierCurveTo(490 - 70 * k, 1860, 500 - 60 * k, 1700, 600, 1560); g.closePath(); }, "#e8303e")); }
    const X = n ? 690 : p.mezcla(950, 690, p.rango(t, f.desde - 0.05, TREU + 0.3)), m = !a && !n; sombra(c, X, 2066, 170); gente(c, NORA, { x: X, suelo: 2060 - 16 * Math.abs(Math.sin(t * 9)) * (t < TREU + 0.3 ? 1 : 0), alto: 1010, pose: n ? "jarras" : "quieto", cara: n ? "contento" : "feliz", mira: n ? 0 : -0.7, miraY: n ? 0 : 0.5, t, ...(m ? { manoI: [X - 130, 1680], manoD: [X + 90, 1680], delante: (c, h) => mantaMans(c, h, t) } : {}) });
    if (a) { const k = p.rebota(p.rango(t, ENROSCA - 0.15, ENROSCA + 0.12)); c.save(); c.translate(310, 2090); c.scale(1, k); c.translate(-310, -2090); manta(c, 310, 2090, 0.78, t); gatJau(c, 310, 2044, 0.95, t); c.restore(); corazones(c, 290, 1820, t, { n: 4, ancho: 330, alto: 260, desde: ENROSCA }); } else { sombra(c, 230, 2096, 180); gatet(c, 230, 2090, 1.15, t, { tremola: 0.6, mira: 0.8, miraY: -0.5, boca: "raya" }); }
    if (!n) neu(c, t, { n: 40 }); rot(c, t, [[TREU - 0.05, "softest BLANKET", "#ffb3c8"], [ENROSCA - 0.1, "aww."], [HEROI - 0.4, "you HERO", "#ff3b4e", "#fff"]]);
  });
}
