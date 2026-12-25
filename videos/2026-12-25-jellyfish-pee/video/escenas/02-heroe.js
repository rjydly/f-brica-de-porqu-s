// «And there’s always that one friend. He’s been waiting for this his whole life.» Bruno, con capa, foco y coro de ángeles, levanta un vaso de agua del tamaño de un cubo: lleva toda la vida bebiendo para esto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HEROE, capa, confeti, estallido, gente, letrero, rayos, sombra, vaso } from "../comun.js";
const f = voz.frase(2);
export const empieza = "and@2", UNO = f.en("one"), ESPERA = f.en("waiting"), VIDA = f.en("life");
export function pinta(c, t) {
  const n = t > ESPERA - 0.15, w = Math.sin(t * 6), k = p.rebota(p.rango(t, UNO - 0.15, UNO + 0.1)), u = p.rango(t, ESPERA, VIDA + 0.2), años = Math.round(4 + 24 * u);
  p.pantalla(c, { x: 540, y: n ? 1160 : 1130, zoom: n ? p.recorrido([[ESPERA - 0.15, 1], [f.hasta + 0.4, 1.12]])(t) : p.recorrido([[f.desde, 1], [UNO, 1.05], [ESPERA, 1.1]])(t) }, () => {
    rayos(c, t * 2, "#ffb52e", "#ffc65c", 1200); sombra(c, 540, 1966, 220); const alto = n ? p.mezcla(560, 1060, p.suaviza(u)) : 1060, s = alto / 1060, y = 1960 - (n ? 0 : 60 * Math.abs(Math.sin(t * 5))); capa(c, 540, y - 560 * s, s, t); const r = gente(c, HEROE, { x: 540, suelo: y, alto, pose: n ? "quieto" : "jarras", cara: n ? (u < 0.9 ? "listo" : "contento") : "contento", mira: n ? 0.6 : 0, miraY: n ? -0.4 : 0, giro: 0.05 * w, t, ...(n ? { manoD: [540 + 200 * s, y - 640 * s] } : {}) }); if (n) { vaso(c, r.manoD[0] + 50 * s, r.manoD[1] - 10, 0.95 * s, t, { ang: 0.08 * w }); e.objeto(c, (c) => e.bola(c, r.manoD[0], r.manoD[1], 46 * s, "#ffd2b0")); letrero(c, 540, 835, `age ${años}`, 140, { fondo: "#1f1b3d", color: "#ffe04a", ang: 0.02 * w }); } else if (k > 0.02) letrero(c, 540, 810, "THAT FRIEND", 120, { fondo: "#ff3b4e", color: "#fff", k, ang: -0.04 }); estallido(c, 540, 1400, 760, p.rango(t, UNO - 0.1, UNO + 0.12), "#fff");
  });
}
