// «With friends? Spread out. Yes, even from your best friend.» Lola e Iris, abrazadas bajo la lluvia; se separan a cámara lenta con la mano estirada, como en una película.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, LOLA, corazones, gente, sombra, texto, tormenta } from "../comun.js";
const f = voz.frase(10);
export const empieza = "with@10", SEPARA = f.en("spread"), MEJOR = f.en("best");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, SEPARA - 0.1, MEJOR + 0.2)), w = Math.sin(t * 5), a = p.mezcla(420, 190, u), b = p.mezcla(660, 890, u), j = u < 0.1;
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.24], [SEPARA, 1.16], [MEJOR, 1], [f.hasta + 0.5, 1.06]])(t) }, () => {
    tormenta(c, t); if (!j) { c.save(); c.globalAlpha = 0.24 * u; c.fillStyle = "#ffd0e8"; c.fillRect(-900, -900, 2900, 3700); c.restore(); } sombra(c, a, 1906, 160); sombra(c, b, 1906, 160); gente(c, LOLA, { x: a, suelo: 1900, alto: 860, pose: u > 0 && u < 1 ? "camina" : "quieto", ritmo: 0.6, cara: j ? "contento" : "triste", mira: 1, giro: j ? 0.1 + 0.03 * w : 0.05, t, manoD: j ? [600, 1500] : [a + 225, 1420 + 10 * w] }); gente(c, IRIS, { x: b, suelo: 1900, alto: 840, pose: u > 0 && u < 1 ? "camina" : "quieto", ritmo: 0.6, cara: j ? "contento" : "triste", mira: -1, giro: j ? -0.1 + 0.03 * w : -0.05, t: t + 0.5, manoI: j ? [480, 1530] : [b - 220, 1420 - 10 * w] }); if (j) corazones(c, 540, 1120, t, { n: 4, ancho: 300, alto: 300 }); else for (let i = 0; i < 2; i++) { const q = (t * 0.8 + i / 2) % 1; c.fillStyle = "#4cc9f0"; for (const X of [a + 70, b - 70]) { p.ovalo(c, X, 1290 + 170 * q, 13, 20); c.globalAlpha = 1 - q; c.fill(); c.globalAlpha = 1; } } if (t > MEJOR) e.objeto(c, (c) => e.pieza(c, (g) => p.corazon(g, 540, 1130, (170 + 18 * w) * Math.max(0.05, p.rebota(p.rango(t, MEJOR, MEJOR + 0.2)))), "#ff5c9c"));
  });
}
