// «The moon goes out too. It was only borrowing the light.» La Luna, pillada, se apaga: la luz era prestada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, entra, estrelles, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "the@4", LLUNA = f.en("moon"), FORA = f.en("out"), PRESTAVA = f.en("borrowing");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#15153a"; c.fillRect(-900, -900, 2900, 3800); estrelles(c, t); c.fillStyle = "#0e0e2a"; c.beginPath(); c.moveTo(-900, 2050); c.quadraticCurveTo(300, 1880, 2000, 2060); c.lineTo(2000, 2900); c.lineTo(-900, 2900); c.fill(); const u = p.rango(t, FORA - 0.1, FORA + 0.25), k = u > 0 && u < 1 ? (u < 0.5 ? 0.5 : 0.8) : u, y = 1480 + 14 * w; if (k < 1) for (const R of [430, 350]) { c.fillStyle = "rgba(230,236,255," + 0.14 * (1 - k) + ")"; p.circulo(c, 540, y, R); c.fill(); } const col = k > 0.6 ? "#3c3b68" : "#eef1ff", cr = k > 0.6 ? "#33325c" : "#cfd6f0"; e.objeto(c, (c) => e.bola(c, 540, y, 290, col)); for (const [a, b, R] of [[-150, -140, 46], [150, 150, 60], [170, -120, 30], [-120, 170, 34]]) { c.fillStyle = cr; p.circulo(c, 540 + a, y + b, R); c.fill(); } ojos(c, 540, y, 1.35, t, { mira: t > PRESTAVA - 0.5 ? Math.sin(t * 5) : 0, boca: u > 0 ? "o" : undefined }); letrero(c, 540, 850, t > PRESTAVA - 0.3 ? "BORROWED light" : u > 0 ? "off" : "the MOON", t > PRESTAVA - 0.3 ? 94 : 160, { fondo: t > PRESTAVA - 0.3 ? "#ff8fc0" : "#fff", k: entra(t, t > PRESTAVA - 0.3 ? PRESTAVA - 0.2 : u > 0 ? FORA - 0.05 : LLUNA - 0.15), ang: -0.03 });
  });
}
