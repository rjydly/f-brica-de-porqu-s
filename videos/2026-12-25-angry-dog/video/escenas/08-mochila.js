// «But what if he bites? Give him something else. Your jacket. Your backpack.» El perro salta con la boca abierta; Bruno pone la mochila delante; ñam: se queda con la mochila.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, calle, estallido, gente, letrero, mochila, perro, sombra, tiembla } from "../comun.js";
const f = voz.frase(8);
export const empieza = "but@8", MUERDE = f.en("bites"), DALE = f.en("something"), CHAQ = f.en("jacket"), MOCH = f.en("backpack");
export function pinta(c, t) {
  const n = t > DALE - 0.2, k = p.rebota(p.rango(t, DALE - 0.2, DALE + 0.05)), m = t > MOCH, w = Math.sin(t * 6), z = m ? 26 * Math.sin(t * 26) : 0, [a, b] = tiembla(t, MOCH, 0.4, 24);
  p.pantalla(c, { x: 540 + a, y: 1150 + b, zoom: p.recorrido([[f.desde, 1.08], [MUERDE, 1.16], [DALE, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    calle(c, t); sombra(c, 830, 1976, 170); gente(c, BRUNO, { x: 830 + z * 0.4, suelo: 1970, alto: 960, pose: n ? "empuja" : "arriba", cara: "grito", mira: -1, giro: n ? -0.06 : 0.03 * w, t }); const can = () => perro(c, m ? 150 + z : p.recorrido([[f.desde, 60], [MUERDE, 150], [DALE, 60], [MOCH - 0.1, 60], [MOCH, 150]])(t), 2050, 0.95, t, { abre: m ? 0.45 : 0.8 + 0.2 * Math.sin(t * 12) }); if (!m) can(); if (n) mochila(c, 660 + z, 1640, 0.92 * k, t, { boca: m ? "o" : "mal", ang: 0.1 * Math.sin(t * 26) * (m ? 1 : 0.2) }); if (m) can(); estallido(c, 560, 1620, 360, p.rango(t, MOCH, MOCH + 0.2), "#ffe04a"); [["JACKET", CHAQ, MOCH - 0.35, "#ffb52e"], ["BACKPACK", MOCH - 0.3, 99, "#4c8dff"]].forEach(([d, T, F, col]) => { if (t > T - 0.05 && t < F) letrero(c, 540, 840, d, 150, { fondo: col, color: "#fff", k: p.rebota(p.rango(t, T - 0.05, T + 0.12)), ang: -0.04 + 0.02 * w }); });
  });
}
