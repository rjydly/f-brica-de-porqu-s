// «Run. Cover. Inside. Stingers.» Las cuatro tarjetas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, coche, fichas, rayos } from "../comun.js";
import { tapa } from "./09-bandido.js";
const f = voz.frase(14);
export const empieza = "run@14", TODAS = ["run", "cover", "inside", "stingers"].map((w) => f.en(w));
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1], [f.hasta + 0.5, 1.06]])(t) }, () => {
    rayos(c, t, "#3f8fd0", "#4b9adb"); fichas(c, t, [{ T: TODAS[0], dice: "RUN", color: "#ff7a3d", icono: (c, t) => p.persona(c, e, { x: 0, suelo: 116, alto: 270, quien: BRUNO, pose: "corre", ritmo: 1.5, cara: "grito", mira: 1, t }) }, { T: TODAS[1], dice: "COVER", color: "#a06bff", icono: (c, t) => { c.save(); c.beginPath(); c.rect(-200, -170, 400, 290); c.clip(); const r = p.persona(c, e, { x: 0, suelo: 370, alto: 500, quien: BRUNO, pose: "quieto", cara: "listo", mira: Math.sin(t * 5), t }); tapa(c, r, 1, "#4b7bec"); c.restore(); } }, { T: TODAS[2], dice: "INSIDE", color: "#4cc9f0", icono: (c, t) => coche(c, 0, 120 + 5 * Math.sin(t * 20), 0.38, t) }, { T: TODAS[3], dice: "STINGERS", tam: 74, color: "#3fbf7f", icono: (c, t) => { c.save(); c.rotate(0.5 + 0.2 * Math.sin(t * 8)); e.pieza(c, (h) => p.poligonoRedondo(h, [[-34, -70], [34, -70], [0, 116]], 6), "#4a4a63"); e.bola(c, 0, -84, 46, "#ffc93c"); c.restore(); } }]);
  });
}
