// «There’s an avalanche behind you. Never try to outrun it.» Iris esquía hacia nosotros; detrás crece una ola de nieve encantada de conocerla; prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRI, alud, copos, esquis, gente, gorro, nevada, prohibido, sombra, tira } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, DETRAS = f.en("behind"), NUNCA = f.en("never"), CORRE = f.en("outrun");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, -0.3, f.hasta)), w = Math.sin(t * 5), x = 540 + 40 * w, dx = 6 * Math.sin(t * 43);
  p.pantalla(c, { x: 540 + dx, y: 1200, zoom: p.recorrido([[0, 1.1], [DETRAS, 1.02], [NUNCA, 1.04], [f.hasta + 0.4, 1.1]])(t) }, () => {
    nevada(c, t, { y: 1640 }); alud(c, 540, 1640, p.mezcla(0.84, 1.1, u), t, { mira: 0.3 * w, miraY: 0.7, boca: "risa" }); copos(c, t, 30); sombra(c, x, 2005, 200); esquis(c, x - 14, 1992, 0.78, 0.06 * w); const r = gente(c, IRI, { x, suelo: 1980, alto: 560, pose: "agachado", cara: t > DETRAS - 0.1 ? "grito" : "contento", mira: 0, giro: 0.09 * w, t, manoI: [x - 145, 1800 + 12 * w], manoD: [x + 145, 1800 - 12 * w] }); gorro(c, r); for (const [m, q] of [[r.manoI, -1], [r.manoD, 1]]) tira(c, [m[0], m[1] - 30, m[0] + q * 40, m[1] + 180], 12, "#2b2a45"); prohibido(c, 540, 1790, 250, t > CORRE - 0.12 ? p.rebota(p.rango(t, CORRE - 0.12, CORRE + 0.06)) : 0);
  });
}
