// «Don’t. You’re not an expert. You’re a person with tape.» Bruno, muy decidido, estira un trozo de cinta; se le pega en las manos y en la cara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, fondo, gente, letrero, rayos, tira } from "../comun.js";
const f = voz.frase(11);
export const empieza = "don't@11", EXPERTO = f.en("expert"), PERSONA = f.en("person"), CINTA = f.en("tape");
export function pinta(c, t) {
  const g = t > PERSONA - 0.2, w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [EXPERTO, 1], [PERSONA, 1.05], [f.hasta + 0.4, 1.16]])(t) }, () => {
    rayos(c, t, "#b9d2ff", "#adc8fa", 1500); const r = gente(c, BRU, { x: 540, suelo: 2440, alto: 1240, pose: "quieto", cara: g ? "duda" : "listo", mira: g ? 0.6 * w : 0, miraY: g ? 0.5 : 0, giro: 0.03 * w, t, manoI: [330, 1790 + 12 * w], manoD: [750, 1790 - 12 * w] }), [a, b] = [r.manoI, r.manoD]; e.objeto(c, (c) => { tira(c, [a[0], a[1], (a[0] + b[0]) / 2, a[1] + (g ? 110 + 14 * w : 6), b[0], b[1]], 44, "#c9cfe0"); e.bola(c, b[0] + 60, b[1] + 20, 80, "#c9cfe0"); e.bola(c, b[0] + 60, b[1] + 20, 40, "#8a5a34"); if (g) { c.save(); c.translate(r.cabeza[0], r.cabeza[1] - r.radio * 0.52); c.rotate(-0.14); e.caja(c, -120, -24, 240, 50, 6, "#c9cfe0"); c.restore(); } }); if (!g) { if (t > EXPERTO - 0.4) letrero(c, 540, 870, "not an expert", 106, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, EXPERTO - 0.4, EXPERTO - 0.2)), ang: -0.03 }); else letrero(c, 540, 870, "DON'T.", 146, { fondo: "#ffd23f", ang: 0.03 }); } else letrero(c, 540, 870, "person + tape", 108, { k: p.rebota(p.rango(t, PERSONA - 0.2, PERSONA)), ang: 0.03 }); void fondo; void CINTA;
  });
}
