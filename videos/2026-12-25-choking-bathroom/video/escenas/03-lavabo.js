// «And in the bathroom you have a sink, a mirror, and nobody to save you.» En el baño, el lavabo y el espejo, con cara, se miran y se encogen; grillos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ROJO, SAMIR, bocadillo, gente, ojos, texto, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "and@3", LAVABO = f.en("sink"), ESPEJO = f.en("mirror"), NADIE = f.en("nobody");
export function pinta(c, t) {
  const w = Math.sin(t * 6), a = t > LAVABO - 0.15, b = t > ESPEJO - 0.15, n = t > NADIE - 0.1, h = n ? 30 * p.latido(t, NADIE + 0.25, 0.6) : 0;
  p.pantalla(c, { x: p.recorrido([[f.desde, 500], [LAVABO, 700], [NADIE, 560]])(t), y: 1150, zoom: p.recorrido([[f.desde, 1.12], [LAVABO, 1.16], [ESPEJO, 1.12], [NADIE, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    c.fillStyle = "#9fdcd6"; c.fillRect(-900, -900, 2900, 3700); c.strokeStyle = "#8accc5"; c.lineWidth = 10; for (let i = 0; i < 22; i++) { c.beginPath(); c.moveTo(-900 + i * 140, -900); c.lineTo(-900 + i * 140, 1800); c.moveTo(-900, -200 + i * 140); c.lineTo(2000, -200 + i * 140); c.stroke(); } c.fillStyle = "#5fa8a1"; c.fillRect(-900, 1800, 2900, 1500); e.objeto(c, (c) => { e.caja(c, 580, 740, 400, 560, 190, "#ffd23c"); e.pieza(c, (g) => { g.beginPath(); g.roundRect(616, 776, 328, 488, 156); g.closePath(); }, "#d9f3ff"); ojos(c, 780, 1000 - h * 0.4, 1.6, t, { boca: b ? (n ? "raya" : "o") : "feliz", mira: b ? -0.8 : 0, cejas: n ? -0.7 : 0 }); e.caja(c, 710, 1560, 140, 330, 20, "#e9ecff"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(540, 1470); g.lineTo(1020, 1470); g.quadraticCurveTo(1000, 1670, 860, 1680); g.lineTo(700, 1680); g.quadraticCurveTo(560, 1670, 540, 1470); g.closePath(); }, "#fff"); tira(c, [780, 1470, 780, 1380, 730, 1390], 36, "#aab2cc"); ojos(c, 780, 1560 - h * 0.4, 1.15, t, { boca: a ? (n ? "raya" : "o") : "feliz", mira: a ? -0.8 : 0, cejas: n ? -0.7 : 0 }); }); const g = (t * 1.6) % 1; c.fillStyle = "#4cb8ec"; p.circulo(c, 726, 1410 + 60 * g, 12); c.fill(); if (h > 1) for (const [y, W] of [[1010, 235], [1560, 270]]) for (const q of [-1, 1]) tira(c, [780 + q * W, y + 60, 780 + q * (W + 70), y + 40, 780 + q * (W + 90), y - h], 30, y < 1200 ? "#ffd23c" : "#fff"); gente(c, SAMIR, { x: 260 + 5 * Math.sin(t * 40), suelo: 2060, alto: 1040, pose: "cuello", cara: "ahogo", mira: 1, giro: 0.03 * w, t, tinte: ["#c04aa0", 0.4] });
  });
}
