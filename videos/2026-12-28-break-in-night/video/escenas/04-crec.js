// «And the stairs creak. One step, and they know about you too.» Un pie pisa el escalón, que cruje; la linterna de abajo gira hacia arriba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, entra, TEOP, silueta, feix, escala, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", CRUIX = f.en("creak"), SABEN = f.en("know");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.1], [CRUIX, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < SABEN - 0.35) { c.fillStyle = "#24234f"; c.fillRect(-900, -900, 2900, 3800); const u = p.rango(t, f.desde - 0.1, CRUIX - 0.1), s = p.latido(t, CRUIX, 0.3); for (let i = 0; i < 3; i++) { c.fillStyle = ["#4a4280", "#6a5fa8", "#574e92"][i]; c.fillRect(-900 + (i < 1 ? 0 : 0), 1240 + i * 330, 2900, 330); c.fillStyle = "rgba(255,255,255,0.15)"; c.fillRect(-900, 1240 + i * 330, 2900, 26); } const y = p.mezcla(1240, 1570, u * u) + 10 * s; tira(c, [600, y - 900, 580, y - 130], 150, "#7fa8ff"); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(505, y - 150); g.lineTo(665, y - 150); g.quadraticCurveTo(680, y - 40, 670, y); g.lineTo(330, y); g.quadraticCurveTo(320, y - 80, 440, y - 100); g.closePath(); }, "#e8b088"); }); if (t > CRUIX - 0.1) for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { c.strokeStyle = "#ffd23f"; c.lineWidth = 16; c.lineCap = "round"; const a = 0.3 + i * 0.35, R = 270 + 40 * s; c.beginPath(); c.moveTo(500 + q * R * Math.cos(a), y - 20 - R * 0.5 * Math.sin(a)); c.lineTo(500 + q * (R + 90) * Math.cos(a), y - 20 - (R + 90) * 0.5 * Math.sin(a)); c.stroke(); } letrero(c, 540, 850, "CREAK", 170, { fondo: "#ffd23f", k: entra(t, CRUIX - 0.1), ang: 0.05 * Math.sin(t * 22) }); return; } escala(c); const u = p.llega(p.rango(t, SABEN - 0.35, SABEN + 0.05)); silueta(c, 170, 2130, 740); gente(c, TEOP, { x: 930, suelo: 1364, alto: 640, pose: "quieto", cara: "grito", mira: -0.9, miraY: 0.6, t }); feix(c, 260, 1800, p.mezcla(0.3, -0.72, u), 1100, 0.6, 0.2); letrero(c, 440, 850, "found you", 134, { fondo: "#ff3b4e", color: "#fff", k: entra(t, SABEN - 0.05), ang: -0.03 });
  });
}
