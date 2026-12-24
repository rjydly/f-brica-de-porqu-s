// «Breathe. Turn. Kick. Roll.» Cuatro tarjetas, una por palabra, cada una con su dibujo en marcha.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fichas, nieve } from "../comun.js";
const f = voz.frase(14);
export const empieza = "breathe@14", TODAS = ["breathe", "turn", "kick", "roll"].map((w) => f.en(w));
const trazo = (c, w = 30) => { c.strokeStyle = "#ffffff"; c.lineWidth = w; c.lineCap = c.lineJoin = "round"; };
const ICONOS = [
  (c, t) => { const h = 1 + 0.12 * Math.sin(t * 5); for (const q of [-1, 1]) { c.save(); c.scale(q * h, h); e.pieza(c, (g) => { g.beginPath(); g.moveTo(14, -80); g.bezierCurveTo(80, -130, 130, -10, 124, 80); g.bezierCurveTo(120, 130, 60, 110, 26, 86); g.closePath(); }, "#ffffff"); c.restore(); } trazo(c, 26); c.beginPath(); c.moveTo(0, -130); c.lineTo(0, -60); c.stroke(); },
  (c, t) => { c.rotate(-t * 3); trazo(c); c.beginPath(); c.arc(0, 0, 88, -0.3, 4.2); c.stroke(); c.save(); c.translate(Math.cos(-0.3) * 88, Math.sin(-0.3) * 88); c.rotate(-0.3); c.fillStyle = "#fff"; p.poligono(c, [[-52, 10], [52, 10], [0, -66]]); c.fill(); c.restore(); },
  (c, t) => { trazo(c, 34); for (const q of [-1, 1]) { const a = 0.5 * Math.sin(t * 22 + (q > 0 ? Math.PI : 0)); c.save(); c.translate(-90, q * 26); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.lineTo(150, 0); c.lineTo(180, -34); c.stroke(); c.restore(); } },
  (c, t) => { c.rotate(t * 7); e.pieza(c, (g) => p.circulo(g, 0, 0, 104), "#ffffff"); c.strokeStyle = "#1f1b3d"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); for (let a = 0; a < 12; a += 0.3) c.lineTo(Math.cos(a) * (82 - a * 6), Math.sin(a) * (82 - a * 6)); c.stroke(); }];
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1010, zoom: p.entre(t, f.desde, f.hasta + 0.3, 1, 1.05) }, () => { e.fondo(c, { rayos: t * 8 }); fichas(c, t, ["BREATHE", "TURN", "KICK", "ROLL"].map((dice, i) => ({ T: TODAS[i], dice, color: ["#ff5c8a", "#21c063", "#ff7a3d", "#3aa0ff"][i], icono: ICONOS[i] }))); });
  nieve(c, t, 24);
}
