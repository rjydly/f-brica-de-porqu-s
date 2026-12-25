// «Nobody’s looking. And if they are, they’re crawling too.» Samir mira a los lados; de frente llega Lola a gatas, con rulos; se saludan con la cabeza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, bocadillo, gatea, humo, pasillo } from "../comun.js";
const f = voz.frase(7);
export const empieza = "nobody's@7", MIRA = f.en("looking"), ELLOS = f.en("they're");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.en("and") - 0.1, ELLOS + 0.2)), k = p.rebota(p.rango(t, ELLOS + 0.1, ELLOS + 0.3));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [MIRA, 1.06], [ELLOS, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    pasillo(c, t, { vx: t * 120, luz: 0 }); humo(c, 1330, t, { mira: Math.sin(t * 2) }); gatea(c, p.mezcla(460, 190, u), 1960, 0.8, t, { cara: u > 0.6 ? "feliz" : "duda" }); if (u > 0) gatea(c, p.mezcla(1700, 900, u), 2010, 0.8, t + 0.4, { cara: "feliz", quien: LOLA, piel: "#7d4b32", ropa: "#ffd0e0", cinta: "#ff5c8a", rulos: 1, gira: -1 }); if (k > 0 && t > ELLOS + 0.1) bocadillo(c, 640, 880, "nice robe", 112, k, { ang: -0.03, lado: 1 });
  });
}
