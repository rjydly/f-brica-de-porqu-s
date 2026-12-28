// «The next train can come sooner. And a train can't swerve.» En el túnel, dos faros se acercan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, tunel, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "the@6", ABANS = f.en("sooner"), TREN = f.en("train"), GIRA = f.en("swerve");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ABANS, 1.05], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    tunel(c, t, p.rango(t, f.desde - 0.3, FIN + 0.3)); letrero(c, 540, 850, t > f.en("and") - 0.05 ? "it can't swerve" : "SOONER", t > f.en("and") - 0.05 ? 112 : 150, { fondo: t > f.en("and") - 0.05 ? "#ff3b4e" : "#ffd23f", color: t > f.en("and") - 0.05 ? "#fff" : undefined, k: entra(t, t > f.en("and") - 0.05 ? GIRA - 0.45 : ABANS - 0.15), ang: -0.03 });
  });
}
