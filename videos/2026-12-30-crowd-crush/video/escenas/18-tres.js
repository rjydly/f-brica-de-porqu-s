// «Boxer. Wait. Diagonal.» Tres fichas: boxeador, espera, diagonal.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, fichas, flecha, IRIS } from "../comun.js";
const f = voz.frase(18);
export const empieza = "boxer@18", BOXA = f.en("boxer"), ESPERA = f.en("wait"), DIAG = f.en("diagonal");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#4a3a94", "#443489"); c.save(); c.translate(0, 230); fichas(c, t, [{ T: BOXA, dice: "BOXER", color: "#ff8a1f", icono: (c, t) => { c.save(); p.circulo(c, 0, 0, 118); c.fillStyle = "#ffe0b8"; c.fill(); c.clip(); gente(c, IRIS, { x: 0, suelo: 290, alto: 440, pose: "quieto", cara: "listo", t, manoI: [-40, 86], manoD: [40, 86] }); c.restore(); } }, { T: ESPERA, dice: "WAIT", color: "#4c8dff", icono: (c, t) => { e.bola(c, 0, 0, 104, "#fff"); c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(0, 0); c.lineTo(66 * Math.sin(t * 3), -66 * Math.cos(t * 3)); c.moveTo(0, 0); c.lineTo(0, -46); c.stroke(); } }, { T: DIAG, dice: "DIAGONAL", tam: 84, color: "#2fae6b", icono: (c, t) => flecha(c, -76, 76, 200 + 10 * Math.sin(t * 6), -0.785, "#fff", { ancho: 70 }) }]); c.restore();
  });
}
