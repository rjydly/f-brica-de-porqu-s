// «At Yale, they tried this on people. Do you know how a zipper works? Of course. Great. Explain it.» Una cremallera gigante con cara; Teo dice que claro; la cremallera se cruza de brazos y espera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, bocadillo, cremallera, fondo, gente, letrero, sombra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "at@7", YALE = f.en("yale"), CREMA = f.en("zipper"), CLARO = f.en("course"), EXPLICA = f.en("explain");
export function pinta(c, t) {
  const k = p.llega(p.rango(t, CREMA - 0.6, CREMA)), s = t > CLARO - 0.3, x = t > EXPLICA - 0.1, w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [CREMA, 1], [EXPLICA, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#8fc7b5", "#83bdaa", 1850, "#5d9483"); if (t < CREMA - 0.4) letrero(c, 540, 810, "YALE", 170, { fondo: "#1f3f8f", color: "#fff", k: p.rebota(p.rango(t, YALE - 0.15, YALE + 0.05)), ang: -0.03 }); if (k > 0) cremallera(c, 770, p.mezcla(400, 1420, k), 1.12, t, { boca: x ? "raya" : "listo", mira: -0.8, cejas: x ? 0.9 : 0.2, ang: 0.03 * w, abre: 0.06 + 0.05 * w }); sombra(c, 280, 2036, 180); gente(c, TEO, { x: p.mezcla(540, 280, k), suelo: 2030, alto: 980, pose: x ? "cabeza" : s ? "jarras" : k > 0.5 ? "piensa" : "quieto", cara: x ? "susto" : s ? "listo" : "normal", mira: 1, giro: 0.03 * w, t }); if (s && !x) bocadillo(c, 330, 860, "Of course!", 110, p.rebota(p.rango(t, CLARO - 0.3, CLARO - 0.1)), { lado: -1, ang: -0.03 }); if (x) bocadillo(c, 600, 830, "Go on.", 130, p.rebota(p.rango(t, EXPLICA - 0.1, EXPLICA + 0.1)), { lado: 1, col: "#ffe04a", ang: 0.03 });
  });
}
