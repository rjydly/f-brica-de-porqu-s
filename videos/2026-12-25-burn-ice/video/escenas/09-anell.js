// «While you wait, take off your rings. That finger is going to swell. The ring isn’t.» Un dedo con cara y un anillo con cara: el dedo se hincha y el anillo sufre; antes, el anillo sale volando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PIEL, letrero, ojos, rayos, tira } from "../comun.js";
const f = voz.frase(9);
export const empieza = "while@9", ANILLO = f.en("rings"), HINCHA = f.en("swell"), NO = f.en("isn't");
const anillo = (c, x, y, rx, ry, t, op) => { e.objeto(c, (c) => { e.pieza(c, (g) => p.poligono(g, [[x - 60, y - ry - 70], [x + 60, y - ry - 70], [x + 84, y - ry - 24], [x, y - ry + 50], [x - 84, y - ry - 24]]), "#8fe8ff"); }); for (const [q, W] of [["#1f1b3d", 70], ["#ffd23f", 50]]) { c.strokeStyle = q; c.lineWidth = W; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0.0, Math.PI); c.stroke(); c.beginPath(); c.moveTo(x - rx, y); c.lineTo(x - rx, y - 4); c.moveTo(x + rx, y); c.lineTo(x + rx, y - 4); c.stroke(); } ojos(c, x, y + ry - 4, 0.62, t, { boca: null, ...op }); };
export function pinta(c, t) {
  const a = t < f.en("that") - 0.1, u = p.suaviza(p.rango(t, f.en("going"), HINCHA + 0.2)), v = p.rango(t, ANILLO - 0.15, ANILLO + 0.35), w = Math.sin(t * 26) * u;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [ANILLO, 1], [HINCHA, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, t, "#e0d0ff", "#d5c3fb", 1500); const W = 320 + 220 * u; for (const q of [-1, 1]) { const X = 540 + q * (430 + 30 * u); e.objeto(c, (c) => { tira(c, [X, 2400, X, 1560 + 8 * Math.sin(t * 3 + q)], 280, PIEL); e.caja(c, X - 72, 1450 + 8 * Math.sin(t * 3 + q), 144, 130, 50, "#ffe9dc"); }); ojos(c, X, 1720, 1.3, t + q, { boca: u > 0.5 ? "o" : "feliz", mira: -q * 0.8, cejas: u > 0.5 ? -0.6 : 0 }); } e.objeto(c, (c) => { tira(c, [540, 2300, 540, 1330], W, a || u < 0.1 ? PIEL : "#ffb09a"); e.caja(c, 540 - W * 0.26, 1230 - 60 * u, W * 0.52, 130, 50, "#ffe9dc"); }); ojos(c, 540, 1500, 1.8 + 0.4 * u, t, { boca: u > 0.6 ? "o" : a ? "feliz" : "raya", cejas: u > 0.4 ? -0.8 : 0, miraY: 0.5 }); if (a) anillo(c, 540 + 250 * v, 1860 - 700 * v, 172, 50, t, { mira: 0, cejas: 0 }); else anillo(c, 540 + 4 * w, 1860, 172 + 20 * u, 50, t, { cejas: -0.9, mira: 0 }); if (!a && u > 0.5) { c.fillStyle = "#5cc0ff"; for (let i = 0; i < 6; i++) { const q = (t * 1.5 + i / 6) % 1; p.ovalo(c, 540 + (i - 2.5) * 80 * (1 + q), 1880 + 200 * q, 9, 18); c.fill(); } } letrero(c, 540, 870, a ? "bye!" : t > NO - 0.15 ? "send help" : "uh oh", 126, { fondo: a ? "#8fe05c" : "#ffd23f", k: p.rebota(p.rango(t, a ? ANILLO - 0.1 : t > NO - 0.15 ? NO - 0.15 : f.en("going"), (a ? ANILLO - 0.1 : t > NO - 0.15 ? NO - 0.15 : f.en("going")) + 0.2)), ang: -0.03 });
  });
}
