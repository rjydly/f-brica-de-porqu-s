// «Send this to the friend who stops to tie their shoes every five minutes.» Teo, agachado, con unos cordones larguísimos; detrás, en el matorral, se encienden dos ojos verdes con servilleta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, gente, monte, sombra, tira } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", CORDON = f.en("shoes"), CINCO = f.en("five");
export function pinta(c, t) {
  const w = Math.sin(t * 5), o = p.rebota(p.rango(t, CORDON - 0.1, CORDON + 0.15)), b = Math.sin(t * 2.3) > 0.93 ? 0.1 : 1;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [CORDON, 1.05], [CINCO, 1.02], [f.hasta + 0.6, 1.14]])(t) }, () => {
    monte(c, t); const X = 775, Y = 1500 + (o > 0 ? 6 * w : 0); e.objeto(c, (c) => { for (const [a, d, r] of [[-190, 170, 170], [0, 60, 220], [190, 170, 170], [-90, 270, 190], [110, 280, 190]]) e.bola(c, X + a, Y + d + 30, r, "#5c9a4c"); }); if (o > 0.03) { c.fillStyle = "#1c2f1c"; p.ovalo(c, X, Y + 60, 190, 100 * o); c.fill(); for (const q of [-1, 1]) { c.fillStyle = "#c8f05c"; p.ovalo(c, X + q * 78, Y + 56, 48, 44 * o * b); c.fill(); c.fillStyle = "#1f1b3d"; p.ovalo(c, X + q * 78 - 14, Y + 58, 12, 34 * o * b); c.fill(); } } sombra(c, 340, 1996, 210); const r = gente(c, TEO, { x: 340, suelo: 1990, alto: 960, pose: "agachado", cara: t > CINCO + 0.2 ? "duda" : "listo", mira: 0.3, miraY: t > CINCO + 0.2 ? 0 : 0.8, giro: 0.02 * w, t, manoI: [300, 1930 + 10 * w], manoD: [390, 1930 - 10 * w] }); for (const [m, q] of [[r.manoI, -1], [r.manoD, 1]]) tira(c, [m[0], m[1], m[0] + q * 70, m[1] - 60 + 20 * w * q, m[0] + q * 110, m[1] + 50], 14, "#ffd23f");
  });
}
