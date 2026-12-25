// «Walk away. Call. Rings off. Don’t move.» Las cuatro tarjetas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fichas, rayos, serpiente, tira } from "../comun.js";
const f = voz.frase(12);
export const empieza = "walk@12", TODAS = [f.en("walk"), f.en("call"), f.en("rings"), f.en("don't")];
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1], [f.hasta + 0.5, 1.06]])(t) }, () => {
    rayos(c, t, "#3f9e6a", "#4aaa76"); fichas(c, t, [{ T: TODAS[0], dice: "WALK AWAY", tam: 66, color: "#ff8f5c", icono: (c, t) => p.persona(c, e, { x: 0, suelo: 122, alto: 270, quien: p.GENTE.teo, pose: "camina", cara: "listo", mira: 1, t }) }, { T: TODAS[1], dice: "CALL 911", tam: 74, color: "#ff5c6c", icono: (c, t) => { c.save(); c.rotate(0.08 * Math.sin(t * 24)); e.caja(c, -70, -130, 140, 250, 28, "#2b2a45"); c.fillStyle = "#bfe9ff"; c.fillRect(-52, -104, 104, 180); c.fillStyle = "#ff3b4e"; c.fillRect(-13, -64, 26, 96); c.fillRect(-48, -29, 96, 26); c.restore(); } }, { T: TODAS[2], dice: "RINGS OFF", tam: 70, color: "#a06bff", icono: (c, t) => { c.save(); c.translate(0, -8 * Math.sin(t * 6)); c.strokeStyle = "#1f1b3d"; c.lineWidth = 46; p.circulo(c, 0, 40, 72); c.stroke(); c.strokeStyle = "#ffd23c"; c.lineWidth = 26; c.stroke(); e.pieza(c, (h) => p.poligono(h, [[-46, -84], [46, -84], [0, -24]]), "#8fe6ff"); c.restore(); } }, { T: TODAS[3], dice: "DON'T MOVE", tam: 62, color: "#4cc9f0", icono: (c, t) => p.persona(c, e, { x: 0, suelo: 122, alto: 270, quien: p.GENTE.teo, pose: "sentado", cara: "dormido", t }) }]);
  });
}
