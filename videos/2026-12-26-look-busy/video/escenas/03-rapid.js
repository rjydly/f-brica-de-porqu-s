// «Step one. Walk fast, with a paper in your hand. Nobody stops a person with a paper.» Paso 1: Teo camina muy deprisa con el papel; una mano que iba a pararlo se lo piensa mejor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, TEU, papel, pasillo, pas, sombra, rayas, letrero, SAMIR } from "../comun.js";
const f = voz.frase(3);
export const empieza = "step@3", RAPID = f.en("fast"), NINGU = f.en("nobody"), PARA = f.en("stops");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [RAPID, 1.05], [NINGU, 1], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pasillo(c, t, 1300, { a: "#d8f3dc", b: "#c8ead0", s: "#7fb894" }); rayas(c, t, { y0: 1000, y1: 1800, dir: -1 }); const X = 430 + 30 * w, u = p.suaviza(p.rango(t, NINGU - 0.1, PARA)), v = p.suaviza(p.rango(t, PARA + 0.15, PARA + 0.5)); const g = pas(c, TEU, X, 2060, 1080, t, { cara: "enfado", mira: 0.8, giro: 0.1, ritmo: 2.4, manoD: [X + 240, 1540 + 20 * w] }); papel(c, g.manoD[0] + 20, g.manoD[1] - 90, 1, 0.12 + 0.06 * w, t); if (u > 0) { const S = p.mezcla(1350, 940, u) + 160 * v; sombra(c, S, 2064, 170); gente(c, SAMIR, { x: S, suelo: 2060, alto: 1000, pose: v > 0.3 ? "arriba" : "quieto", cara: v > 0.3 ? "susto" : "duda", mira: -0.8, t, ...(v > 0.3 ? {} : { manoI: [S - 240, 1480] }) }); } letrero(c, 540, 860, t > PARA - 0.1 ? "sorry sorry sorry" : "1. walk fast", t > PARA - 0.1 ? 96 : 124, { fondo: t > PARA - 0.1 ? "#fff" : "#8fe05c", k: entra(t, t > PARA - 0.1 ? PARA - 0.1 : f.desde + 0.1), ang: -0.03 });
  });
}
