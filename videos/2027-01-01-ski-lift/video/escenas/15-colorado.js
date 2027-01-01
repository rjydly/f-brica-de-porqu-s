// «This really happened. In Colorado, in December twenty twenty-four. A lift cracked. A hundred and seventy-four people, stuck in the air.» Las cabinas paradas de Colorado, con gente dentro: 174.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, neu, serra, cabina, estallido, letrero } from "../comun.js";
const f = voz.frase(15);
export const empieza = "this@15", REAL = f.en("really"), COLO = f.en("Colorado"), ESQ = f.en("cracked"), N174 = f.en("hundred");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    serra(c, t, { h: 2, y: 2000 }); const k = t > ESQ - 0.2 && t < N174 ? 8 * Math.sin(t * 30) * Math.exp(-Math.max(0, t - ESQ) * 3) : 0; c.save(); c.translate(0, k); c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; c.beginPath(); c.moveTo(-100, 1560); c.lineTo(1180, 1010); c.stroke(); e.objeto(c, (c) => { e.caja(c, 480, 1290, 60, 820, 14, "#8d95b3"); e.caja(c, 390, 1270, 240, 54, 18, "#5a5f7a"); }); for (let i = 0; i < 4; i++) { const X = [70, 300, 760, 1000][i], Y = 1560 - (X + 100) * 550 / 1280; cabina(c, X, Y, 0.72, t + i, { col: ["#e8303e", "#4c8dff", "#ffb52e", "#2fae6b"][i] }); } if (t > ESQ - 0.15) { c.strokeStyle = "#ff3b4e"; c.lineWidth = 14; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(500, 1330); c.lineTo(528, 1390); c.lineTo(496, 1430); c.lineTo(524, 1500); c.stroke(); estallido(c, 510, 1400, 170, p.rango(t, ESQ - 0.15, ESQ + 0.3)); } c.restore(); neu(c, t, 14); const i = t > N174 - 0.2 ? 3 : t > ESQ - 0.2 ? 2 : t > COLO - 0.2 ? 1 : 0; letrero(c, 540, 850, ["REAL story", "COLORADO, 2024", "a lift CRACKED", "174 PEOPLE"][i], [150, 110, 120, 156][i], { fondo: ["#fff", "#ffd23f", "#ff3b4e", "#ffd23f"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [REAL - 0.2, COLO - 0.2, ESQ - 0.15, N174 - 0.15][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
