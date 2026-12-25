// «And not for five seconds. For twenty minutes.» El reloj con cara: 5 segundos, tachado; la aguja corre hasta los veinte minutos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { letrero, rayos, reloj, texto } from "../comun.js";
const f = voz.frase(7);
export const empieza = "and@7", CINCO = f.en("five"), VEINTE = f.en("twenty");
export function pinta(c, t) {
  const g = t > f.en("for", 2) - 0.1, u = g ? p.suaviza(p.rango(t, f.en("for", 2), VEINTE + 0.4)) * 0.3333 : 0.0833 * p.rango(t, f.desde, CINCO + 0.2), k = p.rebota(p.rango(t, VEINTE - 0.2, VEINTE));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [CINCO, 1], [VEINTE, 1.05], [f.hasta + 0.4, 1.14]])(t) }, () => {
    rayos(c, t, g ? "#bfe6d2" : "#ffd0c0", g ? "#b2dcc8" : "#ffc4b2", 1560); c.save(); c.translate(540, 1560); c.rotate(0.03 * Math.sin(t * 12)); c.translate(-540, -1560); e.objeto(c, (c) => { for (const q of [-1, 1]) { e.bola(c, 540 + q * 230, 1250, 100, "#ffd23f"); e.caja(c, 540 + q * 210 - 34, 1880, 68, 110, 24, "#c02a3a"); } }); reloj(c, 540, 1560, 370, u, t, { boca: g ? "feliz" : "raya", cejas: g ? 0 : 0.6 }); if (u > 0) { c.fillStyle = g ? "rgba(92,200,120,0.4)" : "rgba(255,90,90,0.4)"; c.beginPath(); c.moveTo(540, 1560); c.arc(540, 1560, 300, -Math.PI / 2, -Math.PI / 2 + u * 6.283); c.closePath(); c.fill(); } c.restore(); if (g) { if (t > VEINTE - 0.2) letrero(c, 540, 870, "20 minutes", 134, { fondo: "#8fe05c", k, ang: -0.03 }); } else { letrero(c, 540, 870, "5 seconds", 120, { ang: 0.02 }); const q = p.rango(t, CINCO + 0.15, CINCO + 0.35); if (q > 0) { c.strokeStyle = "#ff3b4e"; c.lineWidth = 24; c.lineCap = "round"; c.beginPath(); c.moveTo(230, 900); c.lineTo(230 + 620 * q, 900 - 70 * q); c.stroke(); } } void texto;
  });
}
