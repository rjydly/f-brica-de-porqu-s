// «Toothpaste? Your hand doesn’t have teeth.» El tubo se acerca con el cepillo; la mano sonríe… con dentadura postiza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, letrero, mano, pasta, tira } from "../comun.js";
const f = voz.frase(5);
export const empieza = "toothpaste@5", MANO = f.en("hand"), DIENTES = f.en("teeth");
export function pinta(c, t) {
  const g = t > DIENTES - 0.15, w = Math.sin(t * 5), u = p.llega(p.rango(t, f.desde - 0.2, f.desde + 0.4));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [MANO, 1], [DIENTES, 1.1], [f.hasta + 0.4, 1.16]])(t) }, () => {
    fondo(c, "#bfeedd", "#b3e6d3", 1990, "#6ab89c"); mano(c, 370, 1950, 1.25, t, { boca: "raya", dientes: g ? 1 : 0, cejas: g ? 0 : 0.5, mira: g ? 0 : 0.8, ang: g ? 0.03 * Math.sin(t * 16) : 0 }); pasta(c, p.mezcla(1400, 830, u), 1960, 1.1, t, { boca: g ? "o" : "risa", mira: -0.8, cejas: g ? -0.7 : 0, ang: g ? 0.08 : 0.05 * w }); e.objeto(c, (c) => { c.save(); c.translate(p.mezcla(1240, 640, u), 1590 + 20 * w); c.rotate(-0.5 + 0.15 * w); e.caja(c, -18, -40, 36, 340, 16, "#ff5c8a"); e.caja(c, -40, -120, 80, 90, 10, "#fff"); c.restore(); }); if (g) letrero(c, 540, 870, "wait. what?", 118, { fondo: "#fff", k: p.rebota(p.rango(t, DIENTES - 0.15, DIENTES + 0.05)), ang: -0.03 }); void tira;
  });
}
