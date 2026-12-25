// «And the snake? It’s home. Telling everyone that you stepped on it first.» En la madriguera, la serpiente cuenta su drama con una pizarra: un zapato enorme; las pequeñas se tapan los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, serpiente, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", CASA = f.en("home"), CUENTA = f.en("telling"), PISASTE = f.en("stepped");
export function pinta(c, t) {
  const w = Math.sin(t * 6), k = p.rango(t, PISASTE - 0.2, PISASTE), g = p.latido(t, PISASTE + 0.05, 0.3);
  p.pantalla(c, { x: 540, y: 1160, zoom: p.recorrido([[f.desde, 1.1], [CASA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    c.fillStyle = "#5a3a2c"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#6b4636"; p.ovalo(c, 540, 1500, 760, 860); c.fill(); c.fillStyle = "#4a2e22"; for (let i = 0; i < 14; i++) { p.circulo(c, ((i * 317) % 1200) - 60, 600 + ((i * 431) % 1500), 26); c.fill(); } e.objeto(c, (c) => { e.caja(c, 520, 760, 480, 480, 16, "#8a5a34"); }); c.fillStyle = "#2f6b52"; c.fillRect(548, 788, 424, 424); c.strokeStyle = "#fff"; c.lineWidth = 12; c.lineCap = "round"; c.lineJoin = "round"; const Y = p.mezcla(-150, 0, k); c.save(); c.beginPath(); c.rect(548, 788, 424, 424); c.clip(); c.beginPath(); c.moveTo(640, 860 + Y); c.lineTo(640, 1040 + Y); c.lineTo(870, 1040 + Y); c.quadraticCurveTo(880, 960 + Y, 740, 950 + Y); c.lineTo(740, 860 + Y); c.stroke(); c.beginPath(); c.moveTo(600, 1130); for (let i = 1; i < 9; i++) c.lineTo(600 + i * 38, 1130 + (i % 2 ? -24 : 20) * (1 - 0.7 * k)); c.stroke(); if (k >= 1) for (const q of [-1, 0, 1]) { c.beginPath(); c.moveTo(755 + q * 70, 1080); c.lineTo(755 + q * 110, 1050 - 16 * g); c.stroke(); } c.restore(); serpiente(c, 330, 1780 - 30 * g, 1.05, t, { boca: t > CUENTA ? (Math.sin(t * 14) > 0 ? "o" : "raya") : "mal", cejas: -0.9, tirita: 1, lengua: 0, largo: 420 }); for (let i = 0; i < 3; i++) serpiente(c, 520 + i * 210, 2060 + (i % 2) * 30, 0.5, t + i, { mira: -1, boca: "o", cejas: -0.8, alto: 200, largo: 260, lengua: 0, cierra: k >= 1 && t < PISASTE + 0.6 });
  });
}
