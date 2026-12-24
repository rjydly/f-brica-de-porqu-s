// «The real number? About a quarter.» Tic, tic, tic: se van apagando; quedan tres de doce. Teo respira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, carota, estallido, gente, texto } from "../comun.js";
import { ORDEN, caras } from "./06-mitad.js";
const f = voz.frase(7);
export const empieza = "the@7", REAL = f.en("real"), CUARTO = f.en("quarter");
export function pinta(c, t) {
  const w = Math.sin(t * 6), fin = ORDEN.slice(3), T = (i) => p.mezcla(REAL + 0.3, CUARTO, fin.indexOf(i) / 3 + 0.15), n = Math.round(p.mezcla(50, 25, p.rango(t, REAL + 0.3, CUARTO)));
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.04], [CUARTO, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    c.fillStyle = "#2f3f7c"; c.fillRect(-900, -900, 2900, 3700); caras(c, t, (i) => (!ORDEN.includes(i) ? 0 : fin.includes(i) ? 1 - p.rango(t, T(i), T(i) + 0.15) : 1)); const r = gente(c, { ...TEO, ropa: "#ffffff", franja: "#ffffff" }, { x: 330, suelo: 2210 - (t > CUARTO ? 40 * Math.abs(Math.sin((t - CUARTO) * 8)) : 0), alto: 900, pose: t > CUARTO ? "arriba" : "quieto", cara: t > CUARTO ? "feliz" : "duda", mira: 0.6, miraY: t > CUARTO ? 0 : -1, giro: 0.05 * w, t }); carota(c, r.pecho[0], r.pecho[1] + 34, 0.76, t, { boca: t > CUARTO ? "mal" : "o", mira: w }); texto(c, 790, 1640, `${n}%`, 230 + 50 * p.rango(t, CUARTO, CUARTO + 0.2), { color: "#7dffb0", contorno: "#1f1b3d", k: 1 + 0.18 * p.latido(t, CUARTO, 0.25), ang: -0.05 }); estallido(c, 790, 1640, 420, p.rango(t, CUARTO, CUARTO + 0.2), "#fff");
  });
}
