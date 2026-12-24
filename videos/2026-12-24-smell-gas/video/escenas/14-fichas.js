// «Smell it. Window. Out. Call.» Cuatro tarjetas, una por palabra, cada una con su dibujo en marcha.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fichas, nariz } from "../comun.js";
const f = voz.frase(14);
export const empieza = "smell@14", TODAS = ["smell", "window", "out", "call"].map((w) => f.en(w));
const ICONOS = [
  (c, t) => nariz(c, 0, 20, 0.5, t, { ancha: Math.abs(Math.sin(t * 9)), boca: "o" }),
  (c, t) => { const k = 0.55 + 0.45 * Math.cos(t * 5); e.caja(c, -120, -120, 240, 230, 14, "#ffffff"); c.fillStyle = "#1c2154"; c.fillRect(-98, -98, 196, 186); c.fillStyle = "#ffe9a8"; p.circulo(c, 44, -46, 24); c.fill(); for (const q of [-1, 1]) { const w = 98 * k; c.fillStyle = "rgba(160,215,255,0.75)"; c.fillRect(q < 0 ? -98 : 98 - w, -98, w, 186); c.strokeStyle = "#fff"; c.lineWidth = 9; c.strokeRect(q < 0 ? -98 : 98 - w, -98, w, 186); } },
  (c, t) => { e.caja(c, -30, -130, 150, 250, 10, "#8a5a44"); const x = -110 + 150 * ((t * 1.2) % 1); c.strokeStyle = "#ffffff"; c.lineWidth = 24; c.lineCap = "round"; const s = Math.sin(t * 16); c.fillStyle = "#fff"; p.circulo(c, x, -70, 30); c.fill(); c.beginPath(); c.moveTo(x, -34); c.lineTo(x - 8, 40); c.lineTo(x - 8 + 44 * s, 110); c.moveTo(x - 8, 40); c.lineTo(x - 8 - 44 * s, 110); c.moveTo(x - 2, -16); c.lineTo(x + 40 * s, 24); c.stroke(); },
  (c, t) => { c.rotate(0.14 * Math.sin(t * 30)); p.movil(c, e, 0, 0, 130, (c, { w, h }) => { c.fillStyle = "#21c063"; p.circulo(c, w / 2, h / 2, 40); c.fill(); }); }];
export function pinta(c, t) {
  p.pantalla(c, { x: 540, y: 1010, zoom: p.entre(t, f.desde, f.hasta + 0.3, 1, 1.05) }, () => { e.fondo(c, { rayos: t * 8 }); fichas(c, t, ["SMELL IT", "WINDOW", "OUT", "CALL"].map((dice, i) => ({ T: TODAS[i], dice, color: ["#7fb521", "#3aa0ff", "#ff7a3d", "#a06bff"][i], icono: ICONOS[i] }))); });
}
