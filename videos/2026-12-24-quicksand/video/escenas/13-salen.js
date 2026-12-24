// «One leg. Then the other.» ¡Pop!, sale una pierna sin zapato, con los dedos al aire; ¡pop!, sale la otra. La bota se queda dentro y saluda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bota, charco, chof, estallido, playa } from "../comun.js";
const f = voz.frase(13);
export const empieza = "one@13", UNA = f.en("leg"), OTRA = f.en("other");
export function pinta(c, t) {
  const a = t > UNA - 0.1 ? p.rebota(p.rango(t, UNA - 0.1, UNA + 0.2)) : 0, b = t > OTRA - 0.1 ? p.rebota(p.rango(t, OTRA - 0.1, OTRA + 0.2)) : 0, w = Math.sin(t * 9);
  p.pantalla(c, { x: 540, y: 1140, zoom: p.recorrido([[f.desde, 1.05], [UNA, 1.12], [OTRA, 1.06], [f.hasta + 0.5, 1.16]])(t) }, () => {
    playa(c, t); charco(c, 540, 1740, 540, t, (c) => { for (const [x, k, q] of [[340, a, -1], [740, b, 1]]) if (k > 0) { c.save(); c.translate(x, 1740); c.rotate(q * (0.1 + 0.08 * w)); c.scale(q, 1); c.save(); c.translate(0, 640 - 640 * k); c.scale(1, -1); bota(c, 0, 520, 1.15, t, { pierna: 900, desnudo: 1, ang: 0.05 * w }); c.restore(); c.restore(); } if (b > 0.4) bota(c, 540, 1700 + 30 * Math.sin(t * 6), 0.7, t, { pierna: 0, cara: "feliz", ang: -0.2 + 0.1 * w }); }); chof(c, 340, 1720, 330, p.rango(t, UNA - 0.1, UNA + 0.5)); chof(c, 740, 1720, 330, p.rango(t, OTRA - 0.1, OTRA + 0.5)); estallido(c, 340, 1300, 380, p.rango(t, UNA - 0.05, UNA + 0.15), "#fff"); estallido(c, 740, 1300, 380, p.rango(t, OTRA - 0.05, OTRA + 0.15), "#fff");
  });
}
