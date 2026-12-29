// «In Iceland, that oven heats almost nine out of ten homes.» Diez casas en la nieve; nueve se encienden, una no.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, estrelles, caseta, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "in@10", ISL = f.en("Iceland"), NOU = f.en("nine"), DEU = f.en("ten");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.03]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#1b1b48"; c.fillRect(-900, -900, 2900, 3800); estrelles(c, t, 0.8); for (let k = 0; k < 2; k++) { c.strokeStyle = k ? "rgba(122,240,190,0.28)" : "rgba(140,255,170,0.22)"; c.lineWidth = 110; c.beginPath(); for (let x = -80; x <= 1160; x += 60) c.lineTo(x, 1010 + k * 90 + 60 * Math.sin(x / 190 + t * 1.2 + k)); c.stroke(); } c.fillStyle = "#565a92"; p.poligono(c, [[-200, 1480], [170, 1100], [420, 1400], [720, 1060], [1300, 1480]]); c.fill(); c.fillStyle = "#e6ecff"; c.fillRect(-900, 1420, 2900, 1800); for (let i = 0; i < 10; i++) { const fila = i < 5 ? 0 : 1, x = 130 + (i % 5) * 205, y = 1720 + fila * 330, T = NOU - 0.5 + i * 0.09; caseta(c, x, y, 0.86, ["#ff5c5c", "#ffd23f", "#4c8dff", "#2fae6b", "#ff8f3f"][(i * 2 + fila) % 5], i === 9 ? 0 : p.rango(t, T, T + 0.1), t + i); } if (t > DEU) { const k = entra(t, DEU + 0.1); c.strokeStyle = "#ff3b4e"; c.lineWidth = 14; p.circulo(c, 950, 1940, 120 * k); c.stroke(); } letrero(c, 540, 850, t > NOU - 0.2 ? "9 out of 10" : "ICELAND", 150, { fondo: t > NOU - 0.2 ? "#ffd23f" : "#8fc3ff", k: entra(t, t > NOU - 0.2 ? NOU - 0.1 : ISL - 0.15), ang: -0.03 });
  });
}
