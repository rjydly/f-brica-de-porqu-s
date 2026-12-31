// «That's it. That's the whole experiment.» La multitud en el prado, parada, mirando alrededor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, gentada, camp, sombra, letrero, NORA, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(6);
export const empieza = "that's@6", JA = f.en("it"), TOT = f.en("whole");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    camp(c, t); gentada(c, t, { y1: 1830 }); [[SAMIR, 170, 820], [NORA, 540, 880], [ABUELO, 910, 790]].forEach(([Q, x, H], i) => { sombra(c, x, 2130, 140); gente(c, Q, { x, suelo: 2124, alto: H, pose: "quieto", cara: i === 1 ? "duda" : "normal", mira: 0.8 * Math.sin(t * 2.2 + i * 2), t: t + i }); }); letrero(c, 540, 850, t > TOT - 0.2 ? "...the END" : "that's IT.", 160, { fondo: "#fff", k: entra(t, t > TOT - 0.2 ? TOT - 0.15 : JA - 0.1), ang: -0.03 });
  });
}
