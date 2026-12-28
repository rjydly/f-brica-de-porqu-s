// «Step back. Point. Wait.» Tres fichas: atrás, señala, espera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, fichas, flecha, IRIS } from "../comun.js";
const f = voz.frase(16);
export const empieza = "step@16", ENRERE = f.en("back"), ASSENYALA = f.en("point"), ESPERA = f.en("wait");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.04]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fb8e8", "#86b0e2"); c.save(); c.translate(0, 230); fichas(c, t, [{ T: f.desde, dice: "STEP BACK", tam: 88, color: "#2fae6b", icono: (c, t) => flecha(c, 0, -80 + 10 * Math.sin(t * 6), 120, 1.571, "#fff", { ancho: 80 }) }, { T: ASSENYALA, dice: "POINT", color: "#ff8a1f", icono: (c, t) => { c.save(); p.circulo(c, 0, 0, 118); c.fillStyle = "#ffe0b8"; c.fill(); c.clip(); gente(c, IRIS, { x: 0, suelo: 330, alto: 520, pose: "quieto", cara: "listo", mira: 1, t }); c.restore(); } }, { T: ESPERA, dice: "WAIT", color: "#7a5cff", icono: (c, t) => { e.bola(c, 0, 0, 100, "#ffd23f"); e.bola(c, 0, 0, 76, "#fff"); c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); c.moveTo(0, 0); c.lineTo(52 * Math.sin(t * 3), -52 * Math.cos(t * 3)); c.moveTo(0, 0); c.lineTo(0, -36); c.stroke(); } }]); c.restore();
  });
}
