// «All the wires in your eye leave through one spot in the back. And in that spot, you can't see a thing.» El ojo por dentro: los cables de colores salen todos por un punto; ahí no hay nadie mirando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, fondo, entra, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "all@8", SURTEN = f.en("leave"), PUNT = f.en("spot"), RES = f.en("can't");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PUNT, 1.05], [f.en('and'), 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05, u = p.suaviza(p.rango(t, f.desde, PUNT)); fondo(c, "#4b3f9e", "#463a96"); const X = 470, Y = 1450, R = 390, P = [X + R * 0.95, Y + 110]; const col = ["#ff5c5c", "#ffd23f", "#63c132", "#4cc9f0", "#ff9ec2", "#a895ff", "#ff8a3d"]; e.objeto(c, (c) => { e.bola(c, X, Y, R, "#fff4ea"); e.pieza(c, (g) => p.ovalo(g, X - R * 0.93, Y, 70, 150), "#bfe9ff"); }); for (let i = 0; i < 7; i++) { const a = -1.75 + i * 0.58 + (i > 3 ? 0.18 : 0), x = X + Math.cos(a) * R * 0.84, y = Y + Math.sin(a) * R * 0.84; c.strokeStyle = col[i]; c.lineWidth = 20; c.lineCap = "round"; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(X + R * 0.55, (y + P[1]) / 2, P[0], P[1] + (i - 3) * 7); c.stroke(); if (u > 0.4) { c.beginPath(); c.moveTo(P[0], P[1] + (i - 3) * 7); c.quadraticCurveTo(P[0] + 160 * u, P[1] + (i - 3) * 14, P[0] + 420 * u, P[1] + 60 + (i - 3) * 22 + 12 * Math.sin(t * 6 + i)); c.stroke(); } const q = (t * 1.3 + i * 0.14) % 1; c.fillStyle = "#fff"; p.circulo(c, p.mezcla(x, P[0], q), p.mezcla(y, P[1], q), 9); c.fill(); ojos(c, x, y, 0.62, t, { boca: null, mira: n ? 1 : -0.8, miraY: n ? 0.4 : 0 }); } const k = entra(t, PUNT - 0.15); if (k) { c.strokeStyle = "#ff3b4e"; c.lineWidth = 18; p.circulo(c, P[0] - 10, P[1], (92 + 10 * w) * k); c.stroke(); } letrero(c, 540, 850, n ? "nobody's watching here" : "one exit", n ? 74 : 124, { fondo: n ? "#ff5c5c" : "#ffd23f", color: n ? "#fff" : undefined, k: entra(t, n ? RES - 0.1 : SURTEN - 0.05), ang: -0.02 });
  });
}
