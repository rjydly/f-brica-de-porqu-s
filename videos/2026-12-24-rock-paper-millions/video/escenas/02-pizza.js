// «And their trick works on your brother tonight.» En el sofá, dos hermanos miran el último trozo de pizza, que baila sobre la mesa; las miradas echan chispas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, TITO, pizza, salon, sombra, corazones } from "../comun.js";
const f = voz.frase(2);
export const empieza = "and@2", TUYO = f.en("brother"), HOY = f.en("tonight");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, TUYO - 0.2, TUYO + 0.15)), w = Math.sin(t * 9), r = p.rango(t, TUYO, TUYO + 0.2);
  p.pantalla(c, { x: 540, y: p.mezcla(1290, 1060, v), zoom: p.recorrido([[f.desde - 0.4, 1.5], [TUYO - 0.2, 1.42], [TUYO + 0.15, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    salon(c, t); [[215, TEO, 1], [865, TITO, -1]].forEach(([x, q, m]) => { sombra(c, x, 1800, 180); e.objeto(c, (c) => p.persona(c, e, { x: x + m * 24 * v, suelo: 1790, alto: 880, quien: q, pose: "sentado", cara: v > 0.5 ? "enfado" : "listo", mira: m, miraY: v > 0.5 ? 0 : 0.8, giro: m * (0.05 + 0.03 * w), t: t + m })); });
    e.objeto(c, (c) => { e.caja(c, 220, 1640, 640, 60, 20, "#c98a4b"); for (const q of [-1, 1]) e.caja(c, 540 + q * 250 - 24, 1700, 48, 230, 10, "#a86c36"); e.pieza(c, (g) => p.ovalo(g, 540, 1636, 200, 34), "#ffffff"); }); c.save(); c.translate(540, 1480); c.rotate(t * 0.8); c.fillStyle = "rgba(255,246,184,0.35)"; for (let i = 0; i < 10; i++) { c.rotate(0.6283); p.poligono(c, [[0, 0], [50, -240], [-50, -240]]); c.fill(); } c.restore(); pizza(c, 540, 1470 - 40 * Math.abs(w), 0.92, t, 0.12 * Math.sin(t * 6)); corazones(c, 540, 1300, t, { n: 4, ancho: 240, alto: 200, tam: 44 });
    if (r > 0) { c.strokeStyle = "#ffd23c"; c.lineCap = "round"; for (const [W, col] of [[26, "#ff7a3d"], [12, "#fff6b8"]]) { c.lineWidth = W; c.strokeStyle = col; c.beginPath(); const Y = 1140; c.moveTo(400, Y); for (let i = 1; i < 8; i++) c.lineTo(400 + i * 40 * r, Y + (i === 7 ? 0 : 34 * Math.sin(i * 2.4 + Math.floor(t * 12)))); c.stroke(); } }
  });
}
