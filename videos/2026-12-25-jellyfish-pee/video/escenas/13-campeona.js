// «No brain. No bones. Not even alive. And still winning.» Un ring: tres carteles caen uno a uno y la medusa, tirada, levanta el cinturón de campeona.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { confeti, estallido, letrero, medusa, ojos, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "no@13", CEREBRO = f.en("brain"), HUESOS = f.en("bones"), VIVA = f.en("alive"), GANA = f.en("winning");
export function pinta(c, t) {
  const g = t > GANA - 0.1, w = Math.sin(t * 6), T = [CEREBRO, HUESOS, VIVA], k = g ? p.rebota(p.rango(t, GANA - 0.1, GANA + 0.12)) : 0;
  p.pantalla(c, { x: 540, y: 1140, zoom: p.recorrido([[f.desde, 1.1], [VIVA, 1.02], [GANA, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    c.fillStyle = "#3a2f7c"; c.fillRect(-900, -900, 2900, 3700); for (let i = 0; i < 4; i++) { c.save(); c.translate(100 + i * 300, 500); c.rotate(0.3 * Math.sin(t * 2 + i)); c.globalAlpha = 0.14; c.fillStyle = "#ffe04a"; c.beginPath(); c.moveTo(0, 0); c.lineTo(-230, 1700); c.lineTo(230, 1700); c.closePath(); c.fill(); c.restore(); } for (let i = 0; i < 20; i++) { c.fillStyle = "#2b2260"; p.circulo(c, -60 + (i % 10) * 130, 1330 + Math.floor(i / 10) * 90 - (g ? 30 * Math.abs(Math.sin(t * 9 + i)) : 0), 64); c.fill(); } e.objeto(c, (c) => { e.caja(c, -300, 1800, 1700, 900, 20, "#e9ecff"); for (const y of [1430, 1560, 1690]) e.caja(c, -300, y + 5 * Math.sin(t * 5 + y), 1700, 22, 10, y === 1560 ? "#fff" : "#ff3b4e"); for (const x of [40, 1040]) e.caja(c, x - 30, 1360, 60, 480, 14, "#4c8dff"); }); medusa(c, 540, g ? 1690 : 1850, 1.15, t, { seca: g ? 0 : 1, ang: g ? 0.04 * w : 0, boca: g ? "risa" : "raya", cierra: g ? 0 : 1, brazos: g ? [[-250, -330], [250, -330]] : undefined }); if (g) e.objeto(c, (c) => { c.save(); c.translate(540, 1690 - 400 + 9 * w); c.scale(k * 1.15, k * 1.15); e.caja(c, -300, -50, 600, 100, 40, "#ff3b4e"); e.bola(c, 0, 0, 96, "#ffd23c"); e.pieza(c, (h) => p.estrella(h, 0, 0, 5, 60, 27, 0), "#fff", { grosor: 7 }); c.restore(); }); ["NO BRAIN", "NO BONES", "NOT ALIVE"].forEach((s, i) => { if (t > T[i] - 0.08) letrero(c, 540, 760 + i * 170, s, g ? 0.001 : 120, { fondo: ["#ff5c9c", "#4cc9f0", "#1f1b3d"][i], color: "#fff", k: g ? 0 : p.rebota(p.rango(t, T[i] - 0.08, T[i] + 0.1)), ang: [-0.05, 0.04, -0.03][i] }); }); if (g) { letrero(c, 540, 850, "STILL WINNING", 106, { fondo: "#ffd23c", color: "#1f1b3d", k, ang: -0.03 }); confeti(c, 540, 1000, 620, t, GANA); }
  });
}
