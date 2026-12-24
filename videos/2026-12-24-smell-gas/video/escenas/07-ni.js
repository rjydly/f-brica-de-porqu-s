// «Don’t light the stove to check. Don’t unplug the fridge.» Una cerilla con cara se ofrece: prohibido, y se apaga de pena; un enchufe tira del cable: prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { cara, prohibido, texto, tiembla, tufo } from "../comun.js";
const f = voz.frase(7);
export const empieza = "don't@7", FUEGO = f.en("stove"), ENCHUFE = f.en("unplug"), NEVERA = f.en("fridge"), CAMBIO = f.en("check") + 0.28;
export function pinta(c, t) {
  const dos = t > CAMBIO, u = p.suaviza(p.rango(t, CAMBIO - 0.12, CAMBIO + 0.14)), T = dos ? NEVERA - 0.1 : FUEGO, [dx, dy] = tiembla(t, T, 0.3, 16), w = Math.sin(t * 9), no = t > FUEGO;
  p.pantalla(c, { x: 540 + 1080 * u + dx, y: 1010 + dy, zoom: 1 + 0.08 * p.rango(t, f.desde, FUEGO) + 0.04 * w * 0.2 }, () => {
    c.fillStyle = "#ff9d3c"; c.fillRect(-600, -500, 1680, 2900); c.fillStyle = "#3aa0ff"; c.fillRect(1080, -500, 1700, 2900); c.fillStyle = "rgba(255,255,255,0.12)"; for (const X of [540, 1620]) { c.save(); c.beginPath(); c.rect(X - 540 - (X < 1000 ? 600 : 0), -500, 1680, 2900); c.clip(); c.translate(X, 1050); c.rotate(t * 0.4); for (let i = 0; i < 12; i++) { c.rotate(0.5236); p.poligono(c, [[0, 0], [190, -1700], [-190, -1700]]); c.fill(); } c.restore(); }
    c.save(); c.translate(540, 1580); c.rotate(0.12 * w * (no ? 0.3 : 1)); e.objeto(c, (c) => { e.caja(c, -46, -560, 92, 580, 20, "#f0c890"); if (!no) for (const [col, s] of [["#ff5c2f", 1], ["#ffd23c", 0.62]]) e.pieza(c, (g) => { g.beginPath(); g.moveTo(-130 * s, -640); g.quadraticCurveTo(-170 * s, -800, 20 * Math.sin(t * 11), -640 - 330 * s); g.quadraticCurveTo(170 * s, -800, 130 * s, -640); g.quadraticCurveTo(0, -540, -130 * s, -640); g.closePath(); }, col, { plano: true }); e.pieza(c, (g) => p.ovalo(g, 0, -610, 92, 108), no ? "#5a5470" : "#e0442f"); cara(c, 0, -620, 0.95, t, { boca: no ? "mal" : "risa" }); }); c.restore(); if (no) tufo(c, 540, 850, t, { n: 3, ancho: 90, color: "#ffffff" });
    if (!dos || u < 1) prohibido(c, 540, 1100, 300, no ? 1 + 0.6 * (1 - p.llega(p.rango(t, FUEGO, FUEGO + 0.16))) : 0);
    const tira = 40 * Math.sin(t * 14) * p.rango(t, ENCHUFE - 0.1, ENCHUFE + 0.1) * (1 - p.rango(t, NEVERA - 0.1, NEVERA)); e.objeto(c, (c) => { e.caja(c, 1160, 880, 300, 360, 40, "#ffffff"); for (const Y of [1000, 1110]) { c.fillStyle = "#1f1b3d"; p.circulo(c, 1310, Y, 20); c.fill(); } for (const [col, W] of [["#1f1b3d", 56], ["#2f3350", 34]]) { c.strokeStyle = col; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); c.moveTo(1760 + tira, 1056); c.bezierCurveTo(2000, 1056, 1800, 1500, 2300, 1520); c.stroke(); } for (const Y of [1000, 1110]) e.caja(c, 1330 + tira, Y - 14, 150, 28, 8, "metal"); e.caja(c, 1440 + tira, 910, 330, 290, 70, "#ffc93c"); cara(c, 1605 + tira, 1030, 1.25, t, { boca: t > NEVERA - 0.1 ? "mal" : "risa", mira: -1 }); });
    if (u > 0) prohibido(c, 1560, 1060, 300, t > NEVERA - 0.1 ? 1 + 0.6 * (1 - p.llega(p.rango(t, NEVERA - 0.1, NEVERA + 0.06))) : 0);
  });
}
