// «Talk. Look big. Walk sideways.» Las tres tarjetas, con su dibujo en marcha.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fichas } from "../comun.js";
const f = voz.frase(14);
export const empieza = "talk@14", TODAS = ["talk", "look", "walk"].map((w) => f.en(w));
const mono = (c, x, a, b, l) => { c.strokeStyle = "#ffffff"; c.fillStyle = "#ffffff"; c.lineWidth = 24; c.lineCap = "round"; p.circulo(c, x, -86, 32); c.fill(); c.beginPath(); c.moveTo(x, -44); c.lineTo(x, 40); c.lineTo(x - l, 116); c.moveTo(x, 40); c.lineTo(x + l, 116); c.moveTo(x - a, b); c.lineTo(x, -20); c.lineTo(x + a, b); c.stroke(); };
const ICONOS = [
  (c, t) => { e.pieza(c, (g) => { g.beginPath(); g.roundRect(-120, -100, 240, 160, 44); g.closePath(); }, "#ffffff"); c.fillStyle = "#ffffff"; p.poligono(c, [[-50, 50], [10, 50], [-54, 116]]); c.fill(); c.fillStyle = "#1f1b3d"; for (let i = 0; i < 3; i++) { p.circulo(c, -58 + i * 58, -20 - 20 * Math.max(0, Math.sin(t * 10 - i)), 17); c.fill(); } },
  (c, t) => { const k = 0.9 + 0.16 * Math.abs(Math.sin(t * 6)); c.scale(k, k); mono(c, 0, 100, -100, 60); },
  (c, t) => { const u = (t * 0.9) % 1, x = -50 + 100 * u; mono(c, x, 60, 20, 16 + 44 * Math.abs(Math.sin(t * 8))); c.lineWidth = 16; c.beginPath(); c.moveTo(-120, -10); c.lineTo(-86, 20); c.moveTo(-120, -10); c.lineTo(-86, -40); c.stroke(); }];
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1010, zoom: p.entre(t, f.desde, f.hasta + 0.5, 1, 1.05) }, () => { e.fondo(c, { rayos: t * 8 }); fichas(c, t, ["TALK", "LOOK BIG", "SIDEWAYS"].map((dice, i) => ({ T: TODAS[i], dice, color: ["#3aa0ff", "#ff7a3d", "#2fae66"][i], icono: ICONOS[i] }))); });
}
