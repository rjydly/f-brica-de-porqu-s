// «Hear it. Run. Inside. Thirty minutes.» Las cuatro tarjetas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, casa, fichas, rayo, rayos } from "../comun.js";
const f = voz.frase(15);
export const empieza = "hear@15", TODAS = ["hear", "run", "inside", "thirty"].map((w) => f.en(w));
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1], [f.hasta + 0.5, 1.06]])(t) }, () => {
    rayos(c, t, "#4a5a9c", "#5565aa"); fichas(c, t, [{ T: TODAS[0], dice: "HEAR IT", color: "#ff9d3c", tam: 78, icono: (c, t) => rayo(c, 0, 118, 0.38, t, { ang: 0.1 * Math.sin(t * 8) }) }, { T: TODAS[1], dice: "RUN", color: "#ff5c6c", icono: (c, t) => p.persona(c, e, { x: 0, suelo: 116, alto: 270, quien: LOLA, pose: "corre", ritmo: 1.5, cara: "grito", mira: 1, t }) }, { T: TODAS[2], dice: "INSIDE", color: "#4cc9f0", icono: (c, t) => casa(c, 0, 120, 0.36, t) }, { T: TODAS[3], dice: "30 MIN", color: "#3fbf7f", icono: (c, t) => { e.bola(c, 0, -10, 110, "#fff"); c.strokeStyle = "#1f1b3d"; c.lineWidth = 13; c.lineCap = "round"; c.beginPath(); c.moveTo(0, -10); c.lineTo(80 * Math.sin(t * 4), -10 - 80 * Math.cos(t * 4)); c.moveTo(0, -10); c.lineTo(40, 10); c.stroke(); } }]);
  });
}
