// «So your hero just pulled the trigger.» Bruno sonríe con el pulgar arriba; detrás, todos los arpones salen a la vez; Iris lo mira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { HEROE, IRIS, arpon, capa, estallido, gente, playa, rayos, sombra, tiembla } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", HEROE_T = f.en("hero"), GATILLO = f.en("trigger");
export function pinta(c, t) {
  const n = t > GATILLO - 0.12, w = Math.sin(t * 7), [a, b] = tiembla(t, GATILLO, 0.6, 30), u = p.llega(p.rango(t, GATILLO - 0.05, GATILLO + 0.15));
  p.pantalla(c, { x: 540 + a, y: 1130 + b, zoom: p.recorrido([[f.desde, 1.04], [GATILLO, 1.14], [f.hasta + 0.4, 1]])(t) }, () => {
    if (!n) { rayos(c, t * 2, "#ffb52e", "#ffc65c", 1200); sombra(c, 540, 1966, 220); capa(c, 540, 1400, 1, t); gente(c, HEROE, { x: 540, suelo: 1960, alto: 1060, pose: "saluda", cara: "contento", mira: 0, giro: 0.06 * w, t }); return; }
    c.fillStyle = "#7a1030"; c.fillRect(-900, -900, 2900, 3700); for (let i = 0; i < 7; i++) arpon(c, -10 + i * 185, 1580 + (i % 2) * 60, 0.95, t, { sale: 0.55 * u, alarma: 1, boca: "risa", cejas: 1, fase: i }); gente(c, IRIS, { x: 270, suelo: 2130, alto: 960, pose: "jarras", cara: "enfado", mira: 1, giro: 0.02 * Math.sin(t * 40), t }); gente(c, HEROE, { x: 800, suelo: 2130, alto: 960, pose: "quieto", cara: "preocupado", mira: -0.8, giro: 0.04 * w, t }); estallido(c, 540, 1100, 900, p.rango(t, GATILLO - 0.05, GATILLO + 0.18), "#ffe04a");
  });
}
