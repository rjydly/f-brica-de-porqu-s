// «Because if the call drops, they still know where to go.» Un mapa con la casa marcada; el coche de policía ya va hacia allí.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, movil, texto, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "because@9", CAU = f.en("drops"), ON = f.en("where");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CAU, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("they") - 0.05; c.fillStyle = "#33407a"; c.fillRect(-900, -900, 2900, 3800); c.strokeStyle = "#55649f"; c.lineCap = "round"; for (const [a, b, d, g, W] of [[-200, 1100, 1300, 1000, 60], [-200, 1900, 1300, 1700, 90], [250, 500, 180, 2300, 60], [760, 500, 860, 2300, 90], [-200, 1500, 1300, 1420, 46]]) { c.lineWidth = W; c.beginPath(); c.moveTo(a, b); c.lineTo(d, g); c.stroke(); } const b = 26 * Math.abs(Math.sin(t * 4)); c.fillStyle = "rgba(255,92,92,0.35)"; p.ovalo(c, 800, 1420, 110 + 30 * Math.sin(t * 4), 44); c.fill(); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(800, 1420 - b); g.quadraticCurveTo(650, 1240 - b, 700, 1140 - b); g.arc(800, 1140 - b, 100, Math.PI, 0); g.quadraticCurveTo(950, 1240 - b, 800, 1420 - b); g.closePath(); }, "#ff5c5c")); e.objeto(c, (c) => e.bola(c, 800, 1140 - b, 48, "#fff")); if (!n) { movil(c, 330, 1700, 0.8, t, { ang: -0.1 + 0.03 * w, dentro: (c) => { c.fillStyle = t > CAU - 0.05 ? "#33324f" : "#1f8f5a"; c.fillRect(-140, -250, 280, 500); texto(c, 0, 0, t > CAU - 0.05 ? "LOST" : "911", t > CAU - 0.05 ? 86 : 120, { color: "#fff" }); } }); } else { const u = p.suaviza(p.rango(t, f.en("they"), FIN + 0.4)), x = p.mezcla(-60, 700, u), y = p.mezcla(1880, 1800, u), q = 0.5 + 0.5 * Math.sin(t * 5); c.save(); c.translate(x, y); e.objeto(c, (c) => { e.caja(c, -120, -150, 200, 90, 30, "#dfe8ff"); e.caja(c, -190, -90, 380, 110, 34, "#fff"); e.caja(c, -190, -44, 380, 34, 4, "#2f6fd0"); e.caja(c, -40, -184, 60, 36, 10, q > 0.5 ? "#4c8dff" : "#ff5c5c"); e.bola(c, -110, 22, 42, "#2b2a45"); e.bola(c, 110, 22, 42, "#2b2a45"); }); c.restore(); } letrero(c, 540, 850, n ? "they KNOW where" : "call drops?", n ? 94 : 130, { fondo: n ? "#8fe05c" : "#fff", k: entra(t, n ? ON - 0.3 : CAU - 0.15), ang: -0.03 });
  });
}
