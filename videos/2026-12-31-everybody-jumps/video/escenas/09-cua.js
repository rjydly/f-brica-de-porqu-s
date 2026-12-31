// «Hour one. There's one big airport. The line to get in is thousands of years long.» Hora uno: el aeropuerto al fondo y la cola que no se acaba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, COLS, PELS, PELLS, aeroport, avioneta, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "hour@9", HORA = f.en("Hour"), AERO = f.en("airport"), CUA = f.en("line"), ANYS = f.en("years");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CUA, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > ANYS - 0.6; c.fillStyle = "#ffcf9a"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#6fc46a"; c.fillRect(-900, 1400, 2900, 2000); aeroport(c, 330, 1430, 0.72, t); const ax = ((t * 260) % 1700) - 300; avioneta(c, ax, 1060, 0.6); c.fillStyle = "#d8cfb0"; for (const y of [1530, 1700, 1890, 2090]) { c.fillRect(-900, y - 24, 2900, 60); } let k = 0; const L = [[1530, 0.36, 1], [1700, 0.48, -1], [1890, 0.62, 1], [2090, 0.78, -1]]; L.forEach(([y, s, d], j) => { const pas = 170 * s, m = 0.5 * Math.sin(t * 2 + j); for (let i = -1; i < 1140 / pas + 1; i++) { k++; const X = i * pas + d * ((t * 14) % pas), Y = y - 190 * s - 7 * s * Math.abs(Math.sin(t * 5 + k)); c.strokeStyle = "#1f1b3d"; c.lineWidth = 8 * s; c.fillStyle = COLS[(k * 5) % 8]; c.beginPath(); c.roundRect(X - 56 * s, Y + 36 * s, 112 * s, 170 * s, 40 * s); c.fill(); c.stroke(); c.fillStyle = PELLS[(k * 3) % 4]; p.circulo(c, X, Y, 56 * s); c.fill(); c.stroke(); c.fillStyle = PELS[(k * 7) % 6]; c.beginPath(); c.arc(X, Y - 4 * s, 56 * s, 3.05, 6.37); c.closePath(); c.fill(); c.fillStyle = "#1f1b3d"; for (const g of [-1, 1]) { p.circulo(c, X + (g * 18 - d * 12) * s, Y + 14 * s, 7 * s); c.fill(); } } }); const i = n ? 2 : t > CUA - 0.1 ? 1 : 0; const j = t > AERO - 0.4 && i === 0; letrero(c, 540, 850, n ? "THOUSANDS of years" : i ? "the LINE" : j ? "ONE big airport" : "HOUR 1", n ? 92 : i ? 170 : j ? 112 : 190, { fondo: n ? "#ff3b4e" : i ? "#fff" : j ? "#8fc3ff" : "#ffd23f", color: n ? "#fff" : undefined, k: entra(t, n ? ANYS - 0.5 : i ? CUA - 0.1 : j ? AERO - 0.35 : HORA + 0.03), ang: i % 2 ? 0.03 : -0.03 });
  });
}
