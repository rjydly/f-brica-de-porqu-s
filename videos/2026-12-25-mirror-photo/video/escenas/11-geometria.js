// «It’s not your nose. It’s geometry. Your nose is just standing in front.» Foto de grupo: ojos y orejas detrás, y la nariz en primera fila, enorme, saludando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { letrero, nariz, ojos, rayos, tira } from "../comun.js";
const f = voz.frase(11);
export const empieza = "it's@11", GEO = f.en("geometry"), DELANTE = f.en("front");
const patas = (c, x, y, t) => { for (const q of [-1, 1]) tira(c, [x + q * 40, y, x + q * 40, y + 90 + 10 * Math.sin(t * 7 + q)], 22, "#ffd2b0"); };
export function pinta(c, t) {
  const g = p.suaviza(p.rango(t, GEO + 0.4, DELANTE)), w = Math.sin(t * 6), fl = p.latido(t, DELANTE + 0.2, 0.3);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [GEO, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    c.fillStyle = "#7fd0ff"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#6fcf6a"; c.fillRect(-900, 1500, 2900, 1800); c.strokeStyle = "#ffffff"; c.lineWidth = 8; c.save(); c.globalAlpha = 0.6 * p.rango(t, GEO - 0.1, GEO + 0.2); for (const X of [-200, 200, 880, 1280]) { c.beginPath(); c.moveTo(540, 1180); c.lineTo(540 + (X - 540) * 2, 2300); c.stroke(); } c.restore(); if (t > GEO - 0.1) letrero(c, 540, 850, "geometry!", 140, { fondo: "#fff", color: "#5b4bd0", k: p.rebota(p.rango(t, GEO - 0.1, GEO + 0.1)), ang: -0.03 }); e.objeto(c, (c) => { [[190, 1370, 0], [890, 1370, 0], [390, 1300, 1], [690, 1300, 1]].forEach(([x, y, ojo], i) => { const h = 14 * Math.abs(Math.sin(t * 6 + i)); patas(c, x, y + 80 - h, t); if (ojo) { e.bola(c, x, y - h, 105, "#fff"); c.fillStyle = "#5a3a22"; p.circulo(c, x + 20 * Math.cos(t * 2), y - h + 26 * g, 50); c.fill(); c.fillStyle = "#1f1b3d"; p.circulo(c, x + 20 * Math.cos(t * 2), y - h + 26 * g, 27); c.fill(); } else { const s = i ? 1 : -1; e.pieza(c, (q) => { q.beginPath(); q.moveTo(x - s * 50, y - 100 - h); q.quadraticCurveTo(x + s * 120, y - 150 - h, x + s * 80, y + 20 - h); q.quadraticCurveTo(x + s * 40, y + 120 - h, x - s * 50, y + 80 - h); q.closePath(); }, "#eeb083"); } }); }); nariz(c, 540, p.mezcla(1480, 1720, g), p.mezcla(0.7, 2.1, g), t, { brazo: 1 }); if (fl > 0) { c.save(); c.globalAlpha = 0.45 * fl; c.fillStyle = "#fff"; c.fillRect(-900, -900, 2900, 3700); c.restore(); }
  });
}
