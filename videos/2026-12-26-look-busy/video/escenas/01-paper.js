// «How to look very busy at work. Without working.» Teo cruza la oficina a toda velocidad con un papel en alto; los demás se apartan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, TEU, papel, pasillo, pas, rayas, letrero, IRIS, SAMIR } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, FEINA = f.en("work"), SENSE = f.en("without");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.08], [FEINA, 1.02], [SENSE, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pasillo(c, t, 900); const y = 26 * w; pas(c, IRIS, 130 - 60 * p.rango(t, 0.2, 0.7), 1950, 860, t, { pose: "arriba", cara: "susto", mira: 0.8 }); pas(c, SAMIR, 960 + 70 * p.rango(t, 0.6, 1.2), 1950, 860, t + 1, { pose: "arriba", cara: "susto", mira: -0.8 }); rayas(c, t, { y0: 900, y1: 1800, dir: -1 }); const X = 540 + 40 * Math.sin(t * 2.4), g = pas(c, TEU, X, 2080, 1120, t, { cara: t > SENSE ? "listo" : "enfado", mira: 0.8, giro: 0.08, manoD: [X + 250, 1500 + y] }); papel(c, g.manoD[0] + 30, g.manoD[1] - 100, 1.05, 0.12 + 0.05 * w, t); letrero(c, 540, 860, t > SENSE - 0.08 ? "doing nothing" : "SO BUSY", t > SENSE - 0.08 ? 116 : 150, { fondo: t > SENSE - 0.08 ? "#ff9cc0" : "#ffd23f", k: t > SENSE - 0.08 ? entra(t, SENSE - 0.08) : entra(t, 0.12), ang: -0.03 });
  });
}
