// «Day three. Some of it gets to your street. It looks like snow. The kids run outside. Stop the kids.» Calle gris; dos niños con trineo salen contentos; Teo los frena.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, BRUNO, TEOT, calle, ceniza, gente, letrero, sombra } from "../comun.js";
const f = voz.frase(6);
export const empieza = "day@6", CALLE = f.en("street"), NIEVE = f.en("snow"), CORREN = f.en("run"), PARA = f.en("stop");
export function pinta(c, t) {
  const g = t > PARA - 0.1, u = p.llega(p.rango(t, CORREN - 0.4, PARA)), w = Math.sin(t * 12), L = g ? ["STOP.", PARA - 0.1, "#ff3b4e", "#fff"] : t > NIEVE - 0.15 ? ["snow day!", NIEVE - 0.15, "#fff", "#1f1b3d"] : ["day 3", f.desde - 0.2, "#2b2a45", "#ffd23f"];
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [CALLE, 1.02], [NIEVE, 1.04], [CORREN, 1], [PARA, 1.06], [f.hasta + 0.4, 1.12]])(t) }, () => {
    calle(c, t, { gris: 1 }); if (u > 0) for (const [Q, x, q] of [[{ ...IRIS, pelo: "mono", ropa: "#ff5c8a", franja: "#fff" }, 200, 0], [{ ...BRUNO, ropa: "#ffb52e", franja: "#fff" }, 440, 1.4]]) { const X = p.mezcla(x - 760, x, u); sombra(c, X, 2030, 110); gente(c, Q, { x: X, suelo: 2024 - (g ? 0 : 20 * Math.abs(Math.sin(t * 8 + q))), alto: 560, pose: g ? "quieto" : u < 0.95 ? "corre" : "arriba", cara: g ? "triste" : "contento", mira: 0.7, giro: g ? 0 : 0.06 * w, t: t + q }); } const X = 850; sombra(c, X, 2006, 170); gente(c, TEOT, { x: X, suelo: 2000, alto: 860, pose: g ? "senala" : "piensa", cara: g ? "enfado" : t > NIEVE - 0.2 ? "duda" : "susto", mira: g ? -0.8 : 0, miraY: g ? 0.3 : -0.5, giro: g ? -0.04 : 0, t, ...(g ? { manoI: [650, 1540] } : {}) }); ceniza(c, t, { col: "#d6d2e0", n: 54, v: 0.14 }); letrero(c, 540, 870, L[0], g ? 150 : 124, { fondo: L[2], color: L[3], k: p.rebota(p.rango(t, L[1], L[1] + 0.2)), ang: -0.03 });
  });
}
