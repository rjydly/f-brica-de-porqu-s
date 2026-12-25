// «Stay. Dig. Ten minutes. Something red.» Las cuatro tarjetas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { calzones, coche, fichas, rayos } from "../comun.js";
import { tubo } from "./07-tubo.js";
const f = voz.frase(14);
export const empieza = "stay@14", TODAS = ["stay", "dig", "ten", "red"].map((w, i) => (i === 3 ? f.en("something") : f.en(w)));
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1], [f.hasta + 0.5, 1.06]])(t) }, () => {
    rayos(c, t, "#4a78c0", "#5583ca"); fichas(c, t, [{ T: TODAS[0], dice: "STAY", color: "#3fbf7f", icono: (c, t) => coche(c, 0, 120, 0.34, t, { nieva: 0, cara: 1, boca: "risa" }) }, { T: TODAS[1], dice: "DIG", color: "#a06bff", icono: (c, t) => tubo(c, -50, 0, 0.44, t, { tapado: 0, boca: "risa", cejas: 0 }) }, { T: TODAS[2], dice: "10 MIN", color: "#ff7a3d", icono: (c, t) => { e.bola(c, 0, -10, 112, "#fff"); c.fillStyle = "#ff3b4e"; c.beginPath(); c.moveTo(0, -10); c.arc(0, -10, 100, -Math.PI / 2, -Math.PI / 6); c.closePath(); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 13; c.lineCap = "round"; c.beginPath(); c.moveTo(0, -10); c.lineTo(78 * Math.sin(t * 3), -10 - 78 * Math.cos(t * 3)); c.stroke(); } }, { T: TODAS[3], dice: "RED", color: "#4cc9f0", icono: (c, t) => calzones(c, -115, -10, 1.05, t) }]);
  });
}
