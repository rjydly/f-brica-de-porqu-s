// «And the moment it slows down, hands in front of your face. Make a little cave.» La nieve frena; Iris, bajo la superficie, se pone las manos delante y se abre una cuevecita con luz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRI, gente, gorro, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "and@7", FRENA = f.en("slows"), MANOS = f.en("hands"), CUEVA = f.en("cave");
export function pinta(c, t) {
  const v = 1 - p.suaviza(p.rango(t, FRENA - 0.1, MANOS + 0.4)), k = p.rebota(p.rango(t, MANOS - 0.1, MANOS + 0.3)), q = p.llega(p.rango(t, f.en("make") - 0.1, CUEVA + 0.1)), w = Math.sin(t * 4), X = p.recorrido([[f.desde, 0], [FRENA, 900], [MANOS + 0.4, 1300], [f.hasta + 1, 1310]])(t);
  p.pantalla(c, { x: 540 + 9 * v * Math.sin(t * 41), y: 1200, zoom: p.recorrido([[f.desde, 1.02], [MANOS, 1.06], [CUEVA, 1.1], [f.hasta + 0.4, 1.18]])(t) }, () => {
    c.fillStyle = "#d3e5fb"; c.fillRect(-900, -900, 2900, 3700); for (let i = 0; i < 46; i++) { const x = ((i * 211 + X) % 1500) - 210, y = 620 + (i * 173) % 1500; c.fillStyle = i % 3 ? "#e6f1ff" : "#bfd7f5"; p.circulo(c, x, y, 40 + (i % 4) * 20); c.fill(); } c.fillStyle = "#8fb0dc"; p.ovalo(c, 540, 1470, 230 + 150 * q + 6 * w, 250 + 120 * q + 6 * w); c.fill(); c.fillStyle = "#b9d2f2"; p.ovalo(c, 540, 1460, 200 + 140 * q, 210 + 120 * q); c.fill(); const r = gente(c, IRI, { x: 540, suelo: 2180, alto: 980, pose: k > 0.1 ? "boca" : "tiembla", cara: q > 0.7 ? "listo" : "susto", mira: 0.4 * w, giro: 0.12 * v * Math.sin(t * 9) + 0.01 * w, t, ...(k > 0.1 ? { manoI: [430, 1700 - 40 * k], manoD: [650, 1700 - 40 * k] } : {}) }); gorro(c, r); if (t > MANOS - 0.1) letrero(c, 540, 880, q > 0 ? "cave: built" : "HANDS UP FRONT", q > 0 ? 116 : 92, { fondo: "#ffd23f", k: p.rebota(p.rango(t, q > 0 ? f.en("make") - 0.1 : MANOS - 0.1, (q > 0 ? f.en("make") - 0.1 : MANOS - 0.1) + 0.2)), ang: -0.03 });
  });
}
