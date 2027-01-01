// «Sit back. Stay warm. Wait.» Tres fichas: siéntate atrás, abrígate, espera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, neu, cadira, tassa, fichas } from "../comun.js";
const f = voz.frase(19);
export const empieza = "sit@19", SEU = f.en("back"), CALOR = f.en("warm"), ESPERA = f.en("Wait");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#2c3478", "#283072"); neu(c, t, 24); c.save(); c.translate(0, 230); fichas(c, t, [{ T: SEU - 0.2, dice: "SIT BACK", tam: 90, color: "#ffb52e", icono: (c, t) => { c.save(); c.rotate(0.06 * Math.sin(t * 3)); c.translate(0, -130); c.scale(0.36, 0.36); cadira(c, 0, 0, 1, t, { ang: 0, w: 420 }, null); c.restore(); } }, { T: CALOR - 0.2, dice: "STAY WARM", tam: 76, color: "#ff5c8a", icono: (c, t) => tassa(c, -10, 24, 0.95, t) }, { T: ESPERA, dice: "WAIT", tam: 110, color: "#4c8dff", icono: (c, t) => { e.objeto(c, (c) => e.bola(c, 0, 0, 96, "#fff")); c.strokeStyle = "#1f1b3d"; c.lineWidth = 13; c.lineCap = "round"; for (const [L, v] of [[60, 2.5], [40, 0.4]]) { c.beginPath(); c.moveTo(0, 0); c.lineTo(L * Math.sin(t * v), -L * Math.cos(t * v)); c.stroke(); } } }]); c.restore();
  });
}
