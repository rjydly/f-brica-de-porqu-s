// «and you are still leaving alone.» Camina por la acera; pasa el taxi con Teo y las chicas, y el charco le cae encima entero.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, LOLA, NORA, TEO, calleAcera, corazones, sombra, taxi } from "../comun.js";
const f = voz.frase(2);
export const empieza = "and@2", CHOF = f.en("leaving") + 0.18, SOLO = f.en("alone");
export function pinta(c, t) {
  const v = t - f.en("and"), para = p.rango(t, CHOF - 0.05, CHOF + 0.15);
  calleAcera(c, t, { camX: 210 * Math.min(t, CHOF) - 210 * f.en("and") });
  const x = 470, moja = p.rango(t, CHOF, CHOF + 0.3);
  // el charco
  c.fillStyle = "#4a6fb0"; p.ovalo(c, 640, 1792, 300, 34); c.fill(); c.fillStyle = "#7aa2e8"; p.ovalo(c, 600, 1786, 150, 12); c.fill();
  sombra(c, x, 1654, 175);
  e.objeto(c, (c) => { const r = p.persona(c, e, { x, suelo: 1650, alto: 1010, quien: BRUNO, pose: ["camina", moja > 0 ? "cae" : "camina", para * (1 - p.rango(t, CHOF + 0.35, CHOF + 0.6))], cara: moja <= 0 ? "triste" : t < SOLO + 0.15 ? "dolor" : "enfado", mira: 1, t: moja > 0.99 ? CHOF : t, ritmo: 0.9 });
    // el pelo, arruinado: chorreando sobre los ojos
    if (moja > 0.4) { const [hx, hy] = r.cabeza, R = r.radio; e.pieza(c, (g) => { g.beginPath(); g.moveTo(hx - R * 1.02, hy - R * 0.1); g.bezierCurveTo(hx - R, hy - R * 1.35, hx + R, hy - R * 1.35, hx + R * 1.02, hy - R * 0.1); for (let i = 0; i <= 6; i++) g.lineTo(hx + R * (1.02 - (i + 0.5) * 0.291), hy + R * (i % 2 ? -0.42 : 0.02 + 0.05 * Math.sin(t * 5 + i))), g.lineTo(hx + R * (1.02 - (i + 1) * 0.291), hy - R * 0.38); g.closePath(); }, "#c4832a"); } });
  // las gotas que le chorrean
  if (moja > 0.6) { c.fillStyle = "#8fc4ff"; for (let i = 0; i < 10; i++) { const u = (t * 1.5 + i * 0.13) % 1; p.gota(c, x - 190 + i * 42, 1000 + u * 640, 13); c.fill(); } }
  // el taxi, por delante
  const tx = -900 + 2050 * p.rango(t, f.en("and") + 0.05, CHOF + 0.02) + 1500 * Math.max(0, t - CHOF);
  if (tx < 1800) { taxi(c, tx, 1880, 900, t, (c) => { for (const [X, q, k] of [[-150, NORA, 0], [40, TEO, 1], [140, LOLA, 2]]) p.persona(c, e, { x: X, suelo: 160 - 12 * Math.abs(Math.sin(t * 9 + k)), alto: 560, quien: q, pose: "arriba", cara: "contento", t: t + k }); }); corazones(c, tx - 60, 1420, t, { n: 6, ancho: 500, alto: 260, tam: 60 }); }
  // la ola del charco: una cortina de agua y sus gotas
  const ola = p.rango(t, CHOF - 0.12, CHOF + 0.42); if (ola > 0 && ola < 1) { const h = 1050 * Math.sin(Math.PI * Math.pow(ola, 0.7)), g0 = 640 - 190 * ola; e.pieza(c, (g) => { g.beginPath(); g.moveTo(g0 + 330, 1800); g.quadraticCurveTo(g0 + 250, 1790 - h * 0.7, g0 - 60, 1790 - h); g.quadraticCurveTo(g0 - 190, 1790 - h * 1.05, g0 - 230, 1790 - h * 0.82); g.quadraticCurveTo(g0 - 60, 1790 - h * 0.6, g0 - 150, 1800); g.closePath(); }, "#5fa4f2"); }
  const o = p.rango(t, CHOF - 0.12, CHOF + 0.6); if (o > 0 && o < 1) e.pieza(c, (g) => { g.beginPath(); for (let i = 0; i < 46; i++) { const a = -Math.PI * (0.1 + 0.8 * ((i * 0.618) % 1)), k = 0.5 + 0.7 * ((i * 0.37) % 1), X = 560 + Math.cos(a) * 520 * k * p.llega(o), Y = 1760 + Math.sin(a) * 1150 * k * p.llega(o) + 900 * o * o, R = 46 * (1 - 0.6 * o) * (0.6 + 0.8 * ((i * 0.23) % 1)); g.moveTo(X + R, Y); g.arc(X, Y, R, 0, Math.PI * 2); } }, "#8fc4ff", { plano: true, grosor: 7 });
}
