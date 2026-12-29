// «So who makes it? Whoever lives on top of a different heater. The Earth has its own oven.» La Tierra se abre: dentro hay un horno encendido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, estrelles, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "so@9", QUI = f.en("who"), ALTRE = f.en("different"), FORN = f.en("oven");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FORN, 1.06], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#15153a"; c.fillRect(-900, -900, 2900, 3800); estrelles(c, t); const y = 1530 + 10 * w, u = p.suaviza(p.rango(t, FORN - 0.6, FORN - 0.1)); e.objeto(c, (c) => e.bola(c, 540, y, 430, "#3f8fd8")); c.save(); p.circulo(c, 540, y, 424); c.clip(); c.fillStyle = "#e6ecff"; for (const [a, b, rx, ry] of [[-260, -170, 200, 130], [230, 130, 220, 170], [-150, 260, 170, 90], [200, -300, 180, 80]]) { p.ovalo(c, 540 + a, y + b, rx, ry, 0.3); c.fill(); } c.restore(); if (u > 0) { c.save(); p.circulo(c, 540, y, 424); c.clip(); for (const [R, col] of [[330, "#7a3a2a"], [290, "#e2542a"], [215, "#ff8a1f"], [130, "#ffd23f"]]) { c.fillStyle = col; p.circulo(c, 540, y, R * u * (1 + 0.02 * Math.sin(t * 8 + R))); c.fill(); } for (let i = 0; i < 8; i++) { const a = i * 0.785 + t * 0.7, L = (200 + 40 * Math.sin(t * 7 + i)) * u; c.fillStyle = "#ffe27a"; p.ovalo(c, 540 + Math.cos(a) * L, y + Math.sin(a) * L, 40 * u, 17 * u, a); c.fill(); } c.restore(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; p.circulo(c, 540, y, 330 * u); c.stroke(); } const i = u > 0 ? 2 : t > ALTRE - 0.4 ? 1 : 0; letrero(c, 540, 850, ["so WHO?", "another HEATER", "Earth's OVEN"][i], [160, 112, 132][i], { fondo: ["#fff", "#ffd23f", "#ff8a1f"][i], k: entra(t, [QUI, ALTRE - 0.3, FORN - 0.3][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
