// «Send this to the couple that gets asked if they’re brother and sister.» El camarero señala a uno y a otro; los dos, ofendidos a la vez, en el mismo sofá.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { EL, ELLA, SAMIR, bocadillo, gente, lazo, sala, sofa, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", PREGUNTA = f.en("asked"), HERMANA = f.en("sister");
export function pinta(c, t) {
  const o = t > HERMANA - 0.15, w = Math.sin(t * 5), b = o ? 14 * Math.abs(Math.sin(t * 9)) : 0, s = p.llega(p.rango(t, PREGUNTA - 0.5, PREGUNTA));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.04], [PREGUNTA, 1], [HERMANA, 1.05], [f.hasta + 0.6, 1.14]])(t) }, () => {
    sala(c, t); sombra(c, 420, 1980, 430); sofa(c, 420, 1960, 0.92); for (const [Q, x, q] of [[EL, 240, 1], [ELLA, 590, -1]]) { const r = gente(c, Q, { x, suelo: 1990 - b, alto: 800, pose: o ? "jarras" : "quieto", cara: o ? "enfado" : "feliz", mira: s > 0.5 ? 0.9 : 0.6 * q, giro: 0.03 * w, t }); if (q < 0) lazo(c, r); } if (s > 0) { sombra(c, p.mezcla(1400, 930, s), 2020, 150); gente(c, { ...SAMIR, ropa: "#2b2a45", franja: "#ff5c5c" }, { x: p.mezcla(1400, 930, s), suelo: 2014, alto: 880, pose: "quieto", cara: o ? "susto" : "contento", mira: -0.8, giro: -0.03 * w, t }); } if (t > PREGUNTA - 0.05) bocadillo(c, 560, 900, o ? "NO." : "siblings?", o ? 170 : 116, p.rebota(p.rango(t, o ? HERMANA - 0.15 : PREGUNTA - 0.05, (o ? HERMANA - 0.15 : PREGUNTA - 0.05) + 0.2)), { ang: -0.02, lado: o ? -1 : 1 });
  });
}
