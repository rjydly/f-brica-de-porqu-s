// «And selfies are worse. From that close, your nose looks about thirty percent wider.» Iris estira el brazo; en la pantalla del móvil la nariz se hincha y se sale del marco: +30%.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, estallido, gente, letrero, nariz, ojos, rayos } from "../comun.js";
const f = voz.frase(10);
export const empieza = "and@10", CERCA = f.en("close"), NARIZ = f.en("nose"), TREINTA = f.en("thirty");
export function pinta(c, t) {
  const g = p.suaviza(p.rango(t, CERCA - 0.2, TREINTA + 0.1)), w = Math.sin(t * 6), W = (110 + 170 * g) * (1 + 0.03 * w);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [CERCA, 1.06], [TREINTA, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    rayos(c, t, "#5b4bd0", "#6757da", 1350); c.save(); c.translate(540, 1390); c.rotate(-0.03 + 0.012 * w); e.objeto(c, (c) => { e.caja(c, -370, -560, 740, 1160, 80, "#1f1b3d"); c.save(); c.beginPath(); c.roundRect(-335, -525, 670, 1090, 54); c.clip(); c.fillStyle = "#ffe0a8"; c.fillRect(-400, -600, 800, 1300); c.restore(); e.bola(c, 0, -430, 130, "#4b2a5e"); e.bola(c, 0, -20, 300, "#4b2a5e"); e.pieza(c, (q) => p.ovalo(q, 0, 40, 262 - 20 * g, 290), "#eeb083"); ojos(c, 0, -90 - 20 * g, 2.1, t, { mira: 0, miraY: g, cejas: -0.6 * g }); e.pieza(c, (q) => { q.beginPath(); q.moveTo(-W * 0.28, -40 - 60 * g); q.quadraticCurveTo(0, -80 - 70 * g, W * 0.28, -40 - 60 * g); q.quadraticCurveTo(W * 0.5, 40, W * 0.98, 80 + 40 * g); q.quadraticCurveTo(W * 1.02, 170 + 60 * g, W * 0.4, 160 + 50 * g); q.quadraticCurveTo(0, 185 + 60 * g, -W * 0.4, 160 + 50 * g); q.quadraticCurveTo(-W * 1.02, 170 + 60 * g, -W * 0.98, 80 + 40 * g); q.quadraticCurveTo(-W * 0.5, 40, -W * 0.28, -40 - 60 * g); q.closePath(); }, "#f4bd92"); c.fillStyle = "#a55f3e"; for (const q of [-1, 1]) { p.ovalo(c, q * W * 0.42, 128 + 48 * g, W * 0.18, 20 + 10 * g); c.fill(); } c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); c.moveTo(-70, 250 + 26 * g); c.quadraticCurveTo(0, 290 - 40 * g, 70, 250 + 26 * g); c.stroke(); e.bola(c, 0, 480, 44, "#fff"); e.caja(c, -430, 180, 130, 90, 44, "#eeb083"); e.caja(c, -430, 300, 130, 90, 44, "#eeb083"); }); c.restore(); if (t > TREINTA - 0.05) letrero(c, 760, 1010, "+30%", 170, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, TREINTA - 0.05, TREINTA + 0.13)), ang: 0.08 + 0.03 * w });
  });
}
