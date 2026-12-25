// «So the face you hate is the one your friends like best.» Iris se tapa la cara; pasan los amigos con la foto en pancartas, globos y camisetas, de fiesta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, TEO, confeti, foto, gente, rayos, sombra, tira } from "../comun.js";
import { RETRATO } from "./07-prueba.js";
const f = voz.frase(9);
export const empieza = "so@9", ODIAS = f.en("hate"), MEJOR = f.en("best");
export function pinta(c, t) {
  const w = Math.sin(t * 6), n = t > ODIAS + 0.25;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [ODIAS, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    rayos(c, t, "#f0648c", "#f77499", 1300); [[TEO, 150, 0], [BRUNO, 540, 1], [LOLA, 930, 2]].forEach(([q, x, i]) => { const k = p.suaviza(p.rango(t, ODIAS + 0.1 + i * 0.08, ODIAS + 0.5 + i * 0.08)); if (k <= 0) return; const y = p.mezcla(2700, 1900, k) - 40 * Math.abs(Math.sin(t * 7 + i)), a = 0.08 * Math.sin(t * 5 + i); e.objeto(c, (c) => e.caja(c, x - 12, y - 900, 24, 560, 8, "#c98a52")); foto(c, x, y - 960, 0.62, a, (c) => RETRATO(c, t, 0)); gente(c, q, { x, suelo: y, alto: 700, pose: "arriba", cara: "feliz", mira: 0, giro: a, t: t + i }); }); sombra(c, 540, 2186, 200); gente(c, IRIS, { x: 540, suelo: n ? 2260 : 2050, alto: n ? 760 : 1040, pose: n ? "cabeza" : "boca", cara: n ? "susto" : "triste", mira: n ? w : 0, miraY: n ? -0.7 : 0.3, giro: 0.04 * w, t }); if (t > MEJOR - 0.1) confeti(c, 540, 900, t, MEJOR - 0.1);
  });
}
