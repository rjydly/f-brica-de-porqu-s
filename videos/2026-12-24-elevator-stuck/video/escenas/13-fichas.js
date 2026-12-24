// «Button. Alarm. Sit. Wait.» Las cuatro tarjetas, como botones de ascensor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fichas, mono } from "../comun.js";
const f = voz.frase(13);
export const empieza = "button@13", TODAS = ["button", "alarm", "sit", "wait"].map((w) => f.en(w));
const ICONOS = [
  (c, t) => { const k = 1 - 0.12 * Math.abs(Math.sin(t * 7)); c.scale(k, k); e.bola(c, 0, 0, 108, "#ffd23c"); e.bola(c, 0, 0, 84, "#ff3b4e"); c.fillStyle = "#fff"; c.fillRect(-34, -34, 68, 68); },
  (c, t) => { c.rotate(0.3 * Math.sin(t * 34)); e.bola(c, 0, 86, 24, "#e0442f"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-108, 76); g.quadraticCurveTo(-78, 40, -74, -24); g.quadraticCurveTo(-68, -110, 0, -114); g.quadraticCurveTo(68, -110, 74, -24); g.quadraticCurveTo(78, 40, 108, 76); g.closePath(); }, "#ffffff"); },
  (c, t) => { mono(c, -20, 20 - 16 * Math.abs(Math.sin(t * 6)), 0.95, 1); c.fillStyle = "#1f1b3d"; c.fillRect(-110, 106, 220, 14); },
  (c, t) => { c.rotate(p.suaviza((t * 0.8) % 1) * Math.PI); for (const q of [-1, 1]) e.pieza(c, (g) => p.poligonoRedondo(g, [[-70, q * 110], [70, q * 110], [0, 0]], 10), "#ffffff"); c.fillStyle = "#ffc93c"; p.poligono(c, [[-40, 92], [40, 92], [0, 34]]); c.fill(); e.caja(c, -90, -126, 180, 26, 10, "#8a5a44"); e.caja(c, -90, 100, 180, 26, 10, "#8a5a44"); }];
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1010, zoom: p.entre(t, f.desde, f.hasta + 0.3, 1, 1.05) }, () => { e.fondo(c, { rayos: t * 8 }); fichas(c, t, ["BUTTON", "ALARM", "SIT", "WAIT"].map((dice, i) => ({ T: TODAS[i], dice, color: ["#3aa0ff", "#ff7a3d", "#2fae66", "#a06bff"][i], icono: ICONOS[i] }))); });
}
