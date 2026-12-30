// «Now there are six people in a space the size of a shower.» Seis personas apretadas dentro de una ducha.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, letrero, NORA, IRIS, BRUNO, LOLA, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(5);
export const empieza = "now@5", SIS = f.en("six"), DUTXA = f.en("shower");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#a8e4e8"; c.fillRect(-900, -900, 2900, 3800); c.strokeStyle = "#8fd0d8"; c.lineWidth = 8; for (let i = -1; i < 9; i++) { c.beginPath(); c.moveTo(i * 150, 200); c.lineTo(i * 150, 2400); c.moveTo(-60, 400 + i * 230); c.lineTo(1140, 400 + i * 230); c.stroke(); } c.fillStyle = "#7fbcc6"; c.fillRect(-900, 2060, 2900, 1200); e.objeto(c, (c) => { e.caja(c, 210, 1000, 660, 1090, 20, "#d5f3f5"); }); const L = [[BRUNO, 330, 1930, 620], [ABUELO, 540, 1910, 640], [SAMIR, 750, 1930, 630], [NORA, 390, 2060, 600], [LOLA, 700, 2065, 590], [IRIS, 545, 2085, 640]]; const v = 6 * Math.sin(t * 5); L.forEach(([Q, x, y, H], i) => { const k = entra(t, SIS - 0.5 + i * 0.09); if (k > 0) gente(c, Q, { x: x + v * (i % 2 ? 1 : -1), suelo: y + 500 * (1 - Math.min(1, k)), alto: H, pose: "quieto", cara: Q === IRIS || Q === LOLA ? "ahogo" : i % 2 ? "duda" : "preocupado", mira: i % 2 ? 0.7 : -0.7, giro: 0.02 * Math.sin(t * 5 + i), t: t + i }); }); c.fillStyle = "rgba(255,255,255,0.22)"; c.fillRect(210, 1000, 660, 1090); c.fillStyle = "rgba(255,255,255,0.35)"; p.poligono(c, [[260, 1000], [380, 1000], [230, 1500], [230, 1130]]); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; c.strokeRect(210, 1000, 660, 1090); e.objeto(c, (c) => { e.caja(c, 846, 1500, 26, 150, 10, "#8d95b3"); e.pieza(c, (g) => p.poligonoRedondo(g, [[470, 1010], [500, 960], [580, 960], [610, 1010]], 12), "#8d95b3"); }); for (let i = 0; i < 8; i++) { const q = (t * 1.5 + i * 0.29) % 1; c.strokeStyle = "rgba(76,141,255," + 0.7 * (1 - q) + ")"; c.lineWidth = 8; c.lineCap = "round"; c.beginPath(); c.moveTo(480 + i * 17, 1030 + 330 * q); c.lineTo(478 + i * 17, 1075 + 330 * q); c.stroke(); } letrero(c, 540, 850, t > DUTXA - 0.2 ? "= 1 SHOWER" : "6 PEOPLE", 144, { fondo: t > DUTXA - 0.2 ? "#8fc3ff" : "#ffd23f", k: entra(t, t > DUTXA - 0.2 ? DUTXA - 0.1 : SIS - 0.1), ang: -0.03 });
  });
}
