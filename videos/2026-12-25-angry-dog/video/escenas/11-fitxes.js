// «Stop. Look down. Bag in front. Ball.» Las cuatro tarjetas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, fichas, mochila, perro, rayos } from "../comun.js";
const f = voz.frase(11);
export const empieza = "stop@11", TODAS = [f.en("stop"), f.en("look"), f.en("bag"), f.en("ball")];
const uno = (pose, cara, op) => (c, t) => p.persona(c, e, { x: 0, suelo: 122, alto: 270, quien: BRUNO, pose, cara, t, ...op });
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1], [f.hasta + 0.5, 1.06]])(t) }, () => {
    rayos(c, t, "#3f8fd0", "#4c9bdb"); c.fillStyle = "rgba(255,255,255,0.16)"; for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(540 + (i % 2 ? 18 : -448), 610 + Math.floor(i / 2) * 486, 430, 450, 44); c.fill(); } perro(c, 540, 2030, 0.62, t, { mira: Math.sin(t * 3) > 0 ? 1 : -1, cola: 1 }); fichas(c, t, [{ T: TODAS[0], dice: "STOP", color: "#ff5c6c", icono: uno("quieto", "susto", { mira: 0 }) }, { T: TODAS[1], dice: "LOOK DOWN", tam: 66, color: "#ffb52e", icono: uno("quieto", "normal", { miraY: 1 }) }, { T: TODAS[2], dice: "BAG IN FRONT", tam: 54, color: "#a06bff", icono: (c, t) => mochila(c, 0, 0, 0.6, t, { boca: "feliz", ang: 0.08 * Math.sin(t * 6) }) }, { T: TODAS[3], dice: "BALL", color: "#3fbf7f", icono: (c, t) => e.objeto(c, (c) => { c.save(); c.translate(0, 120); c.scale(0.52, 0.52); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-250, 0); g.bezierCurveTo(-310, -330, -40, -440, 130, -330); g.bezierCurveTo(260, -240, 280, -60, 230, 0); g.closePath(); }, "#4b7bec"); e.bola(c, 180, -110, 118, "#ffd2b0"); e.pieza(c, (g) => { g.beginPath(); g.arc(180, -110, 122, Math.PI * 0.95, Math.PI * 1.95); g.quadraticCurveTo(220, -170, 64, -92); g.closePath(); }, "#d9952f"); e.bola(c, 130, -150, 46, "#ffd2b0"); c.restore(); }) }]);
  });
}
