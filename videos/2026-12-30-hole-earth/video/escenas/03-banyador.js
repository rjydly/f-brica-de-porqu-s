// «So you bring a swimsuit. And you jump.» Bruno se ajusta el flotador de pato y salta de cabeza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, bru, jardi, forat, sombra, polvo, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "so@3", BANY2 = f.en("swimsuit"), SALTES = f.en("jump");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    jardi(c, t); forat(c, 640, 2000, 300); const u = p.rango(t, SALTES - 0.3, SALTES + 0.45), k = 4 * u * (1 - u); c.save(); if (u > 0.5) { c.beginPath(); c.rect(-900, -900, 2900, 2900); c.clip(); } if (u <= 0) sombra(c, 300, 2000, 160); const T0 = f.en("bring"); bru(c, { x: p.mezcla(300, 640, Math.min(1, u * 1.5)), suelo: 1990 - 190 * k + 2600 * Math.max(0, u - 0.6), alto: 940, pose: u > 0 ? "arriba" : "jarras", cara: u > 0 ? "grito" : "contento", mira: 0.6, giro: 0.15 * u + (u > 0 ? 0 : 0.03 * Math.sin(t * 6)), t }, t > T0 ? 1 : 0); c.restore(); if (u >= 1) polvo(c, 640, 1980, 200, p.rango(t, SALTES + 0.4, SALTES + 1.1), {}); letrero(c, 540, 850, t > SALTES - 0.2 ? "and... JUMP" : "SWIMSUIT", 146, { fondo: t > SALTES - 0.2 ? "#ffd23f" : "#8fc3ff", k: entra(t, t > SALTES - 0.2 ? SALTES : BANY2 - 0.15), ang: -0.03 });
  });
}
