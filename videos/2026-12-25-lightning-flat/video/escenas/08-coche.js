// «In the car, close the windows. The lightning runs around the outside, and leaves.» La ventanilla sube; el rayo recorre la carrocería por fuera, saluda y se va por la rueda; Lola, dentro, come patatas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, chispa, coche, destello, estallido, rayo, relampago, sombra, tormenta } from "../comun.js";
const f = voz.frase(8);
export const empieza = "in@8", CIERRA = f.en("close"), CORRE = f.en("lightning"), FUERA = f.en("outside"), VA = f.en("leaves");
const RUTA = [[-60, -1000], [0, -600], [170, -590], [330, -400], [470, -230], [450, -60], [380, 60]];
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, CIERRA - 0.1, CIERRA + 0.5)), u = p.rango(t, CORRE - 0.05, VA), n = u * (RUTA.length - 1), i = Math.min(RUTA.length - 2, Math.floor(n)), q = n - i, F = relampago(t, CORRE), w = Math.sin(t * 7), X = 500, Y = 1900, s = 1.16, P = (k) => [X + RUTA[k][0] * s, Y + RUTA[k][1] * s], pt = [p.mezcla(P(i)[0], P(i + 1)[0], q), p.mezcla(P(i)[1], P(i + 1)[1], q)];
  p.pantalla(c, { x: 540, y: 1190, zoom: p.recorrido([[f.desde, 1.12], [CIERRA, 1.18], [CORRE, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    tormenta(c, t, { flash: 0.5 * F }); sombra(c, X, Y + 6, 520); coche(c, X, Y, s, t, { dentro: (c) => { p.persona(c, e, { x: -10, suelo: 230, alto: 780, quien: LOLA, pose: "quieto", cara: u > 0 ? "contento" : "listo", mira: u > 0 ? 0.8 : 0, miraY: u > 0 ? -0.4 : 0, giro: 0.05 * w, t, ...(u > 0 ? { manoI: [-60 + 20 * Math.sin(t * 9), -250 - 30 * Math.abs(Math.sin(t * 9))] } : {}) }); c.save(); c.globalAlpha = 0.26; c.fillStyle = "#bfe4ff"; c.fillRect(-300, -240 - 300 * v, 620, 320); c.restore(); c.fillStyle = "#fff"; c.fillRect(-300, -246 - 290 * v, 620, 9); } }); if (u > 0) { c.save(); c.lineCap = c.lineJoin = "round"; for (const [col, W] of [["#1f1b3d", 52], ["#ffd23c", 34], ["#fff6b8", 14]]) { c.strokeStyle = col; c.lineWidth = W; c.globalAlpha = u >= 1 ? Math.max(0, 1 - (t - VA) * 4) : 1; c.beginPath(); c.moveTo(...P(0)); for (let k = 1; k <= i; k++) c.lineTo(P(k)[0] + 9 * Math.sin(t * 50 + k), P(k)[1] + 9 * Math.cos(t * 43 + k)); c.lineTo(...pt); c.stroke(); } c.restore(); if (u < 1) rayo(c, pt[0], pt[1] + 90, 0.42, t, { boca: "risa", mira: 1, ang: 0.4 * Math.sin(t * 9) }); } if (t > VA) { const k = p.rango(t, VA, VA + 0.4); c.strokeStyle = "#ffd23c"; c.lineWidth = 16 * (1 - k) + 1; for (const r of [1, 0.6]) { c.beginPath(); c.ellipse(940, 1960, 420 * k * r, 80 * k * r, 0, 0, 7); c.stroke(); } } destello(c, F * 0.6);
  });
}
