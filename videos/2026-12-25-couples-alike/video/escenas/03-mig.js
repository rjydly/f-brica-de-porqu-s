// «Twenty-five years together, and your faces meet in the middle.» Las dos caras se acercan por un raíl, chocan en el centro y sale una sola, mitad y mitad.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { EL, IRIS, LOLA, BRUNO, cana, estallido, gente, letrero, rayos, tiembla, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "twentyfive@3", CARAS = f.en("faces"), CENTRO = f.en("middle");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde + 0.1, CENTRO - 0.1)), n = t > CENTRO - 0.05, [dx, dy] = tiembla(t, CENTRO - 0.05, 0.4, 22), w = Math.sin(t * 5), a = Math.round(25 * p.rango(t, f.desde, CARAS));
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1], [CARAS, 1.03], [CENTRO, 1.08], [f.hasta + 0.4, 1.18]])(t) }, () => {
    rayos(c, t, "#b9a6ff", "#ad98fa", 1500); const cara = (Q, x, op, clip) => { c.save(); c.beginPath(); if (clip) c.rect(clip < 0 ? x - 700 : x, 600, 700, 1220); else c.rect(-900, 400, 2900, 1420); c.clip(); gente(c, Q, { x, suelo: 2560, alto: 1500, pose: "quieto", t, ...op }); c.restore(); }; if (!n) { cara(cana(BRUNO), p.mezcla(120, 420, u), { cara: "feliz", mira: 0.9, giro: 0.05 * w }); cara(cana(LOLA), p.mezcla(960, 660, u), { cara: "feliz", mira: -0.9, giro: -0.05 * w }); letrero(c, 540, 880, `${a} years`, 124, { fondo: "#ffd23f", k: 1 + 0.03 * w, ang: -0.03 }); } else { cara(cana(BRUNO), 540, { cara: "susto", mira: 0, giro: 0.02 * w }, -1); cara(cana(LOLA), 540, { cara: "susto", mira: 0, giro: 0.02 * w }, 1); c.strokeStyle = "#1f1b3d"; c.lineWidth = 10; c.setLineDash([34, 20]); c.beginPath(); c.moveTo(540, 1010); c.lineTo(540, 1820); c.stroke(); c.setLineDash([]); letrero(c, 540, 860, "hi, us", 130, { fondo: "#ff9ac6", k: p.rebota(p.rango(t, CENTRO, CENTRO + 0.2)), ang: 0.03 }); } e.objeto(c, (c) => e.caja(c, -200, 1810, 1500, 700, 30, "#6a55c4")); estallido(c, 540, 1420, 700, p.rango(t, CENTRO - 0.06, CENTRO + 0.24), "#ffe04a"); void EL; void IRIS; void tira;
  });
}
