// «Because if you get stuck down there, they jump in too. Now there are two of you.» Una silueta en la vía; salta la segunda; al fondo, los faros.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, tunel, sombra, letrero, IRIS, SAMIR } from "../comun.js";
const f = voz.frase(11);
export const empieza = "because@11", ATRAPAT = f.en("stuck"), SALTEN = f.en("jump"), DOS = f.en("two");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [SALTEN, 1.05], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    tunel(c, t, 0.12 + 0.3 * p.rango(t, f.desde, FIN + 0.2), 540, 1250); const j = p.rango(t, SALTEN - 0.1, SALTEN + 0.4); sombra(c, 330, 2050, 150); gente(c, IRIS, { x: 330, suelo: 2040, alto: 760, pose: "agachado", cara: "susto", mira: 0.8, t }); if (j > 0) { const X = p.mezcla(1180, 740, j), Y = 2040 - 420 * Math.sin(j * 3.14) * (1 - j * 0.3); sombra(c, X, 2050, 150); gente(c, SAMIR, { x: X, suelo: Y, alto: 860, pose: j < 1 ? "salta" : "agachado", cara: "susto", mira: -0.8, t }); } const n = t > f.en("now") - 0.05; letrero(c, 540, 850, n ? "now there are 2" : "stuck", n ? 112 : 140, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? DOS - 0.35 : ATRAPAT - 0.15), ang: -0.03 });
  });
}
