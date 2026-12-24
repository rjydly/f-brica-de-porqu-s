// «And your part is real too. Water, one gallon per person, per day. Food. A flashlight. A radio.» Una mochila con cara abre la boca y se va tragando la garrafa, las latas, la linterna y la radio, una por palabra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, sombra, texto } from "../comun.js";
const f = voz.frase(15);
export const empieza = "and@15", AGUA = f.en("water"), GALON = f.en("gallon"), COSAS = [f.en("day") + 0.05, f.en("food"), f.en("flashlight"), f.en("radio") + 0.3];
const D = {
  agua: (c, t) => { e.caja(c, -90, -120, 180, 270, 40, "#8fd6ff"); c.save(); c.beginPath(); c.roundRect(-84, -30 + 8 * Math.sin(t * 9), 168, 174, 34); c.fillStyle = "#4cc9f0"; c.fill(); c.restore(); e.caja(c, -34, -172, 68, 56, 12, "#ff5c5c"); texto(c, 0, 50, "1 GAL", 58, { color: "#fff", contorno: "#1f1b3d" }); },
  comida: (c) => { for (const [x, q] of [[-74, "#ff7a3d"], [74, "#63c132"]]) { e.caja(c, x - 66, -100, 132, 200, 18, "#dfe4f2"); e.caja(c, x - 66, -56, 132, 112, 6, q); e.bola(c, x, 0, 30, "#fff", { grosor: 6 }); } },
  linterna: (c, t) => { c.fillStyle = "rgba(255,240,150,0.55)"; p.poligono(c, [[60, -50], [60, 50], [420, 150 + 20 * Math.sin(t * 9)], [420, -150]]); c.fill(); e.caja(c, -170, -44, 180, 88, 20, "#ffd23c"); e.pieza(c, (g) => p.poligonoRedondo(g, [[0, -46], [66, -76], [66, 76], [0, 46]], 8), "#2b2a45"); },
  radio: (c, t) => { c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); c.moveTo(90, -80); c.lineTo(160, -230); c.stroke(); e.caja(c, -160, -90, 320, 200, 28, "#ff5c5c"); e.bola(c, -70, 12, 62, "#2b2a45"); e.bola(c, -70, 12, 30 + 6 * Math.sin(t * 24), "#8a8fa8", { grosor: 6 }); e.caja(c, 14, -50, 118, 50, 10, "#ffe27a"); for (const q of [40, 104]) e.bola(c, q, 56, 20, "#fff", { grosor: 6 }); } };
const N = ["agua", "comida", "linterna", "radio"];
export function pinta(c, t) {
  const w = Math.sin(t * 9), come = COSAS.reduce((m, T) => Math.max(m, p.latido(t, T + 0.5, 0.26)), 0), abre = Math.max(0.12, ...COSAS.map((T) => p.rango(t, T + 0.1, T + 0.3) * (1 - p.rango(t, T + 0.48, T + 0.56)))), g = COSAS.filter((T) => t > T + 0.5).length, W = 330 + g * 14 + 26 * come;
  p.pantalla(c, { x: 540, y: 1080, zoom: p.recorrido([[f.desde, 1.18], [AGUA, 1.02], [COSAS[1], 1], [f.hasta + 0.5, 1.1]])(t) }, () => {
    c.fillStyle = "#2fbfa6"; c.fillRect(-900, -900, 2900, 3000); c.save(); c.translate(540, 1100); c.rotate(t * 0.05); c.fillStyle = "#29ae97"; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 2000, i * 0.5236, i * 0.5236 + 0.26); c.closePath(); c.fill(); } c.restore(); c.fillStyle = "#1f8f80"; c.fillRect(-900, 1800, 2900, 1500); sombra(c, 540, 1880, 380);
    e.objeto(c, (c) => { c.save(); c.translate(540, 1880); c.scale(1 + 0.05 * come, 1 - 0.07 * come); c.rotate(0.02 * w); for (const q of [-1, 1]) e.caja(c, q * (W - 20) - 70, -420, 140, 300, 50, "#d95a2b"); e.pieza(c, (h) => h.roundRect(-W, -640, W * 2, 640, 120), "#ff7a3d"); c.fillStyle = "#7a1f3a"; c.beginPath(); c.ellipse(0, -520, W * 0.74, 30 + 110 * abre, 0, 0, 7); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.stroke(); for (const q of [-1, 1]) { e.bola(c, q * 100, -300, 58, "#fff"); c.fillStyle = "#1f1b3d"; p.circulo(c, q * 100, -300 - 24 * abre, 25); c.fill(); } e.caja(c, -190, -190, 380, 140, 40, "#ffb36b"); c.restore(); });
    N.forEach((n, i) => { const T = COSAS[i], A = i ? T - (i === 3 ? 0.4 : 0.1) : AGUA - 0.08; if (t < A || t > T + 0.52) return; const k = p.rebota(p.rango(t, A, A + 0.18)), u = p.rango(t, T + 0.26, T + 0.52); c.save(); c.translate(540, p.mezcla(960, 1370, u * u) + 10 * w * (1 - u)); c.rotate(0.06 * w + u * 0.5); c.scale(k * p.mezcla(1.15, 0.55, u), k * p.mezcla(1.15, 0.55, u)); e.objeto(c, (c) => D[n](c, t)); c.restore(); estallido(c, 540, 960, 330, p.rango(t, A, A + 0.16), "#ffffff"); });
    if (t > GALON - 0.05 && t < COSAS[0] + 0.3) { texto(c, 210, 960, "1", 230, { color: "#ffe27a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, GALON - 0.05, GALON + 0.12)) }); const q = p.rebota(p.rango(t, f.en("person") - 0.05, f.en("person") + 0.12)); if (q > 0) e.objeto(c, (c) => { e.bola(c, 860, 880, 46 * q, "#ffd2b0"); e.pieza(c, (h) => { h.beginPath(); h.moveTo(780, 1040); h.quadraticCurveTo(790, 940, 860, 940); h.quadraticCurveTo(930, 940, 940, 1040); h.closePath(); }, "#ff5c9c"); }); }
  });
}
