// «Walk away. Run. Tree. Ball.» Las cuatro tarjetas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, arbol, fichas, rayos } from "../comun.js";
import { bola } from "./11-bola.js";
const f = voz.frase(13);
export const empieza = "walk@13", TODAS = [f.en("walk"), f.en("run"), f.en("tree"), f.en("ball")];
export function pinta(c, t) {
  const uno = (pose, cara) => p.persona(c, e, { x: 0, suelo: 122, alto: 270, quien: IRIS, pose, cara, mira: 1, t });
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1], [f.hasta + 0.5, 1.06]])(t) }, () => {
    rayos(c, t, "#3f8fd0", "#4c9bdb"); fichas(c, t, [{ T: TODAS[0], dice: "WALK AWAY", tam: 64, color: "#ffb52e", icono: () => uno("camina", "preocupado") }, { T: TODAS[1], dice: "RUN", color: "#ff5c6c", icono: () => uno("corre", "grito") }, { T: TODAS[2], dice: "TREE", color: "#3fbf7f", icono: (c, t) => arbol(c, 0, 124, 0.2, t) }, { T: TODAS[3], dice: "BALL", color: "#a06bff", icono: (c, t) => bola(c, 0, 116, 0.5, t) }]);
  });
}
