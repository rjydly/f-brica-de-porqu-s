// «A snake just bit you. Never suck out the venom.» La serpiente salta y muerde a Teo; Bruno llega de rodillas con los morros fuera: cruz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, TEO, campo, estallido, gente, prohibido, serpiente, sombra, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, MUERDE = f.en("bit"), NUNCA = f.en("never"), CHUPA = f.en("suck");
export function pinta(c, t) {
  const m = t > MUERDE - 0.05, u = p.suaviza(p.rango(t, NUNCA - 0.1, CHUPA)), b = Math.abs(Math.sin(t * 8)), w = Math.sin(t * 7), [a, d] = tiembla(t, MUERDE, 0.4, 24), sx = m ? p.mezcla(270, 60, u) : 190 + 20 * w;
  p.pantalla(c, { x: 540 + a, y: 1140 + d, zoom: p.recorrido([[0, 1.12], [MUERDE, 1.04], [NUNCA, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    campo(c, t); sombra(c, 610, 1906, 180); gente(c, TEO, { x: 610, suelo: 1900 - (m ? 70 * b : 0), alto: 980, pose: m ? "salta" : "quieto", cara: m ? "grito" : "contento", mira: m ? (u > 0.5 ? 1 : -1) : 0.8, giro: 0.05 * w, t }); serpiente(c, sx, 1960, 0.8, t, { mira: 1, abre: m && t < NUNCA + 0.2 ? 1 : 0, boca: "feliz", alto: m && t < NUNCA + 0.2 ? 90 : 330 }); if (u > 0) { const x = p.mezcla(1400, 850, u); sombra(c, x, 1976, 170); gente(c, BRUNO, { x: x + 40, suelo: 1990, alto: 900, pose: "agachado", cara: "contento", mira: -1, giro: -0.1 - 0.05 * b, t }); } estallido(c, 500, 1800, 460, p.rango(t, MUERDE, MUERDE + 0.2), "#ffe04a"); prohibido(c, 850, 1830, 190, t > CHUPA ? p.rebota(p.rango(t, CHUPA, CHUPA + 0.15)) : 0);
  });
}
