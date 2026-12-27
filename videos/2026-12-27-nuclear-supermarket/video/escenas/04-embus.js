// «And three hundred people just had the same idea. One exit.» Atasco enorme: coches de colores pitando hacia una única salida.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bocadillo, entra, mini, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", CENTS = f.en("hundred"), IDEA = f.en("idea"), SORTIDA = f.en("exit");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.12], [IDEA, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#6a7192"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#8a92b0"; for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) c.fillRect(-300 + i * 300, 700 + j * 230, 14, 120); const n = t > f.en("one") - 0.1, C = ["#ff5c5c", "#ffd23f", "#4cc9f0", "#8fe05c", "#ff9ec2", "#a895ff", "#ff8a3d"]; for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) { const k = i + j * 4, x = -20 + i * 370 + (j % 2) * 150 + 14 * Math.sin(t * 5 + k * 1.7), y = 1130 + j * 190; mini(c, x, y - 5 * Math.abs(Math.sin(t * 9 + k)), 0.43, C[k % 7], k % 2); } for (const [x, y, d] of [[230, 1240, 0], [830, 1430, 0.5], [340, 1700, 0.25], [760, 1900, 0.75]]) { const q = (t * 1.3 + d) % 1; bocadillo(c, x, y - 40 * q, "BEEP", 64, Math.sin(q * 3.14) * 1.05, { ang: 0.08 * (d > 0.4 ? 1 : -1), lado: d > 0.4 ? 1 : -1 }); } letrero(c, 540, 850, n ? "1 exit" : "300 cars", 150, { fondo: n ? "#8fe05c" : "#ffd23f", k: entra(t, n ? f.en("one") - 0.05 : CENTS - 0.2), ang: 0.03 });
  });
}
