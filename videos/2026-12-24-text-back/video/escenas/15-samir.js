// «Somebody who really likes you doesn’t need an empty jar.» Samir llega con el bote lleno hasta arriba, coge una galleta y se la da a Iris; las galletas celebran.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, SAMIR, bote, corazones, galleta, gente, sala, sombra } from "../comun.js";
import { SITIOS } from "./08-galletas.js";
const f = voz.frase(15);
export const empieza = "somebody@15", TI = f.en("likes"), VACIO = f.en("empty");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde - 0.1, TI + 0.1)), x = p.mezcla(1300, 800, u), g = p.suaviza(p.rango(t, TI + 0.3, VACIO)), w = Math.sin(t * 7);
  p.pantalla(c, { x: 540, y: 1110, zoom: p.recorrido([[f.desde, 1.04], [TI, 1], [VACIO, 1.12], [f.hasta + 0.5, 1.24]])(t) }, () => {
    sala(c, t, { pared: "#ffe6b0", raya: "#ffdc9a", suelo: "#d99a5c" }); sombra(c, 270, 1906, 170); gente(c, IRIS, { x: 270, suelo: 1900 - 24 * Math.abs(Math.sin(t * 7)) * g, alto: 900, pose: "quieto", cara: g > 0.6 ? "contento" : "duda", mira: 1, giro: 0.05 * w, t, ...(g > 0.6 ? { manoD: [450, 1420] } : {}) }); sombra(c, x, 1906, 190); gente(c, SAMIR, { x, suelo: 1900, alto: 920, pose: u < 1 ? "camina" : "quieto", cara: "contento", mira: -1, t, giro: 0.03 * w, ...(u < 1 ? {} : { manoI: [p.mezcla(x - 80, 560, g), p.mezcla(1560, 1400, g)] }) }); bote(c, x + 70, 1880, 0.62, (c) => e.objeto(c, (c) => SITIOS.forEach(([a, b], i) => galleta(c, a, b - 20 * Math.abs(Math.sin(t * 8 + i)), 72, t, { i, cara: "risa", ang: 0.14 * Math.sin(t * 7 + i) }))), { tapa: 0 }); if (g > 0) e.objeto(c, (c) => galleta(c, p.mezcla(x + 20, 500, g), p.mezcla(1430, 1330, g) - 130 * Math.sin(Math.PI * g), 86, t, { cara: "risa", ang: 0.12 * w, brillo: g > 0.9 ? 1 : 0 })); if (g > 0.9) corazones(c, 500, 1200, t, { n: 5, ancho: 360, alto: 420, desde: VACIO });
  });
}
