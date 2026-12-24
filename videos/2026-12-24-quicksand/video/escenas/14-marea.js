// «But don’t take all day. The dangerous part is the tide.» Teo, tan a gusto tumbado; por detrás se levanta una ola con cara que mira el reloj y tamborilea con los dedos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { charco, playa, texto } from "../comun.js";
import { tumbado } from "./09-cama.js";
const f = voz.frase(14);
export const empieza = "but@14", DIA = f.en("day"), PELIGRO = f.en("dangerous"), MAREA = f.en("tide");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, DIA, MAREA)), w = Math.sin(t * 6), Y = p.mezcla(1500, 860, u), ya = t > MAREA - 0.1;
  p.pantalla(c, { x: 540, y: p.mezcla(1200, 1120, u), zoom: p.recorrido([[f.desde, 1.18], [PELIGRO, 1.02], [MAREA, 1], [f.hasta + 0.5, 1.1]])(t) }, () => {
    playa(c, t, { cielo: p.mezclaColor("#9fe0ff", "#7f8fc4", u) }); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-300, 1620); g.quadraticCurveTo(-100, Y + 200, 240, Y + 60 + 14 * w); g.quadraticCurveTo(560, Y - 70, 800, Y + 40); g.quadraticCurveTo(960, Y + 130, 900, Y + 280); g.quadraticCurveTo(840, Y + 190, 760, Y + 230); g.quadraticCurveTo(800, 1500, 1400, 1620); g.closePath(); }, "#2f8fd0")); c.strokeStyle = "#dff5ff"; c.lineWidth = 24; c.lineCap = "round"; c.beginPath(); c.moveTo(250, Y + 92 + 14 * w); c.quadraticCurveTo(560, Y - 30, 780, Y + 76); c.stroke(); if (u > 0.2) { for (const q of [-1, 1]) { e.bola(c, 480 + q * 80, Y + 230, 56, "#fff"); c.fillStyle = "#1f1b3d"; p.circulo(c, 480 + q * 80 + 16 * (ya ? 0 : 1), Y + 230 + (ya ? 22 : 10), 22); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 15; c.beginPath(); c.moveTo(480 + q * 140, Y + 130); c.lineTo(480 + q * 44, Y + 168); c.stroke(); } c.lineWidth = 13; c.beginPath(); if (ya) { c.moveTo(420, Y + 330); c.quadraticCurveTo(480, Y + 400, 540, Y + 330); } else { c.moveTo(440, Y + 340); c.lineTo(520, Y + 340); } c.stroke(); e.objeto(c, (c) => { c.save(); c.translate(760, Y + 380 + 10 * w); e.bola(c, 0, 0, 96, "#ffd23c"); e.bola(c, 0, 0, 74, "#fff", { grosor: 6 }); c.lineWidth = 12; c.strokeStyle = "#1f1b3d"; c.beginPath(); c.moveTo(0, 0); c.lineTo(52 * Math.cos(t * 9), 52 * Math.sin(t * 9)); c.moveTo(0, 0); c.lineTo(34 * Math.cos(t * 1.5), 34 * Math.sin(t * 1.5)); c.stroke(); c.restore(); }); }
    charco(c, 540, 1810, 560, t, null, { h: 0.28 }); tumbado(c, 560, 1700 + 10 * w, t, { alto: 820, cara: ya ? "susto" : "dormido", giro: 0.03 * w }); if (ya) texto(c, 540, 700, "TICK TOCK", 130, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, MAREA - 0.1, MAREA + 0.1)), ang: 0.04 * w });
  });
}
