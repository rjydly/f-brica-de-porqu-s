// «Call. Push. Don't stop.» Tres fichas: llama, aprieta, no pares.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, dues, cor, texto, fichas } from "../comun.js";
const f = voz.frase(19);
export const empieza = "call@19", TRUCA = f.en("Call"), PUSH = f.en("Push"), PARIS = f.en("stop");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#332d6e", "#2f2966"); c.save(); c.translate(0, 230); const k = Math.pow(Math.abs(Math.sin(t * 5.4)), 1.5); fichas(c, t, [{ T: TRUCA, dice: "CALL 911", tam: 88, color: "#2fae6b", icono: (c, t) => { c.rotate(0.12 * Math.sin(t * 12)); e.objeto(c, (c) => e.caja(c, -56, -100, 112, 200, 22, "#2b2a45")); c.fillStyle = "#8fe05c"; c.fillRect(-42, -80, 84, 150); texto(c, 0, -4, "911", 46); } }, { T: PUSH, dice: "PUSH", tam: 110, color: "#ff3b4e", icono: (c, t) => { cor(c, 0, 50, 0.4); dues(c, 0, -10, 0.34, t, { k }); } }, { T: PARIS - 0.25, dice: "DON'T STOP", tam: 74, color: "#4c8dff", icono: (c, t) => { c.strokeStyle = "#fff"; c.lineWidth = 24; c.lineCap = "round"; c.beginPath(); c.arc(0, 0, 76, t * 4, t * 4 + 4.9); c.stroke(); cor(c, 0, 4, 0.2 * (1 + 0.15 * k)); } }]); c.restore();
  });
}
