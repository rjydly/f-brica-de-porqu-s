// «Then you hear it. A click. The pole comes up. And your phone is back.» La pinza sube con el móvil agarrado e Iris lo recupera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, GUARDA, andana, pantalla, pinca, sombra, letrero, IRIS } from "../comun.js";
const f = voz.frase(14);
export const empieza = "then@14", CLIC = f.en("click"), PUJA = f.en("up"), TORNA = f.en("back");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.06], [PUJA, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    andana(c); const u = p.suaviza(p.rango(t, f.en("the") - 0.1, f.en("and"))), n = t > f.en("and") - 0.02, X = p.mezcla(600, 540, u), Y = p.mezcla(1500, 1190, u); sombra(c, 250, 2016, 190); if (!n) { movil(c, X + 90, Y + 20, 0.4, t, { ang: 1.35, dentro: pantalla }); pinca(c, 300, 1790, X, Y, 1); } gente(c, GUARDA, { x: 240, suelo: 2010, alto: 1000, pose: n ? "jarras" : "quieto", cara: n ? "contento" : "listo", mira: 0.9, t, manoD: n ? undefined : [440, 1666], manoI: n ? undefined : [308, 1784] }); sombra(c, 860, 2046, 170); gente(c, IRIS, { x: 860, suelo: 2040 - (n ? 14 * Math.abs(w) : 0), alto: 930, pose: "quieto", cara: n ? "contento" : "preocupado", mira: n ? 0 : -0.8, miraY: n ? 0.7 : 0.2, t: t + 0.4, manoD: n ? [920, 1690] : undefined, manoI: n ? [800, 1690] : undefined }); if (n) movil(c, 860, 1660, 0.4, t, { ang: 0.05 * w, dentro: pantalla }); letrero(c, 540, 850, n ? "it's BACK" : "click.", 146, { fondo: n ? "#8fe05c" : "#fff", k: entra(t, n ? TORNA - 0.25 : CLIC - 0.05), ang: -0.03 });
  });
}
