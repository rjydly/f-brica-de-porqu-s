// «It's the last ride of the day. The sun is going down. And it's very, very quiet.» El sol baja; toda la fila de sillas, quieta y vacía.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, serra, cadira, germans, letrero } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it's@2", ULTIM = f.en("last"), SOL = f.en("sun"), QUIET = f.en('quiet');
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rango(t, f.desde, FIN); c.save(); serra(c, t, { h: 0, y: 1960 }); c.restore(); c.fillStyle = "#ffe07a"; p.circulo(c, 250, p.mezcla(1180, 1560, u), 92); c.fill(); c.save(); c.beginPath(); c.rect(-900, 1620, 2900, 1700); c.clip(); serra(c, t, { h: 0, y: 1960 }); c.restore(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.beginPath(); c.moveTo(-100, 1560); c.lineTo(1180, 1030); c.stroke(); for (let i = 0; i < 4; i++) { const X = 140 + i * 270, Y = 1560 - (X + 100) * 530 / 1280; cadira(c, X, Y, 0.34 + 0.02 * i, t + i, { barra: 0 }, i === 2 ? (c) => germans(c, t, {}) : null); } e.objeto(c, (c) => { e.caja(c, 20, 1420, 44, 700, 12, "#8d95b3"); e.caja(c, -30, 1470, 150, 40, 12, "#5a5f7a"); }); c.fillStyle = "rgba(60,30,90," + 0.28 * u + ")"; c.fillRect(-900, -900, 2900, 3900); const i = t > QUIET - 0.5 ? 2 : t > SOL - 0.2 ? 1 : 0; letrero(c, 540, 850, ["the LAST ride", "sun going DOWN", "so QUIET..."][i], [134, 112, 142][i], { fondo: ["#fff", "#ffd23f", "#fff"][i], k: entra(t, [ULTIM - 0.2, SOL - 0.15, QUIET - 0.45][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
