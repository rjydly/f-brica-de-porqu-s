// «And here’s the good news. You have more time than you think.» Un cronómetro con guantes entra botando, baila y guiña el ojo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { confeti, crono, nieve, sombra } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", GUINA = f.en("more"), ENTRA = f.desde + 0.05;
export function pinta(c, t) {
  const w = Math.sin(t * 9), b = 60 * Math.abs(w), en = p.rebota(p.rango(t, ENTRA, ENTRA + 0.35)), y = p.mezcla(-300, 1080, en) - b, est = 1 - 0.07 * (1 - Math.abs(w));
  p.pantalla(c, { x: 540, y: 1010, zoom: p.recorrido([[f.desde, 1], [GUINA, 1.04], [f.hasta + 0.3, 1.2]])(t) }, () => {
    e.fondo(c, { rayos: t * 8 }); sombra(c, 540, 1600, 240 - b);
    for (const q of [-1, 1]) for (const [col, g] of [["#1f1b3d", 38], ["#ffc93c", 20]]) { c.strokeStyle = col; c.lineWidth = g; c.lineCap = "round"; c.beginPath(); c.moveTo(540 + q * 290, y + 20); c.quadraticCurveTo(540 + q * 420, y + 60 - 120 * w * q, 540 + q * 410, y - 130 - 120 * w * q); c.stroke(); c.beginPath(); c.moveTo(540 + q * 110, y + 290); c.lineTo(540 + q * 130, Math.min(1580, y + 470)); c.stroke(); }
    for (const q of [-1, 1]) { e.bola(c, 540 + q * 410, y - 150 - 120 * w * q, 58, "#ffffff"); e.caja(c, 540 + q * 130 - 70, Math.min(1580, y + 470) - 24, 140, 56, 28, "#ff5c5c"); }
    c.save(); c.translate(540, y + 300); c.scale(2 - est, est); c.translate(-540, -y - 300); crono(c, 540, y, 320, t, { ojo: p.latido(t, GUINA + 0.25, 0.4), giro: -t * 5 }); c.restore(); confeti(c, 540, 1300, t, GUINA + 0.05, { n: 40 });
  });
  nieve(c, t, 24);
}
