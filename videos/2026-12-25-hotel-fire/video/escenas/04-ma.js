// «So, stairs. But first, touch your door. With the back of your hand.» Cartel de escaleras; luego la puerta 904, con cara, y el dorso de la mano que la toca.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PIEL, albornoz, fondo, letrero, puerta, sombra, tira } from "../comun.js";
const f = voz.frase(4);
export const empieza = "so@4", ESCALERA = f.en("stairs"), TOCA = f.en("touch"), DORSO = f.en("back");
export function pinta(c, t) {
  const n = t > f.en("but") - 0.12, k = p.llega(p.rango(t, TOCA - 0.2, DORSO)), b = p.latido(t, DORSO + 0.1, 0.12), w = Math.sin(t * 9);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [f.en("but") - 0.12, 1], [f.en("but"), 1], [DORSO, 1.05], [f.hasta + 0.4, 1.14]])(t) }, () => {
    if (!n) { fondo(c, "#8fd6a8", "#84cc9d", 2400, "#5aa878"); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-300, 2900); g.lineTo(-300, 1500); for (let i = 0; i < 9; i++) { g.lineTo(210 + i * 150, 1500 + i * 95); g.lineTo(210 + i * 150, 1595 + i * 95); } g.lineTo(1700, 2900); g.closePath(); }, "#e8eef8"); }); const i = Math.max(0, (t - f.desde + 0.3) * 4), q = i % 1, n0 = Math.floor(i); albornoz(c, { x: 130 + (n0 + q) * 150, suelo: 1500 + (n0 + p.suaviza(q)) * 95 - 30 * Math.sin(q * 3.14), alto: 640, pose: "corre", cara: "listo", mira: 0.8, giro: 0.08, t }); letrero(c, 540, 870, "STAIRS", 140, { fondo: "#8fe05c", k: p.rebota(p.rango(t, ESCALERA - 0.15, ESCALERA + 0.05)), ang: 0.03 }); return; } fondo(c, "#b8c8f0", "#aebfe8", 1960, "#6a7ab8"); puerta(c, 420, 1980, 0.9, t, { mira: 0.8, cejas: k > 0.6 ? -0.5 : 0, boca: b > 0.3 ? "o" : "feliz", ang: 0.01 * b }); const x = p.mezcla(1300, 700, k) - 30 * b, y = 1690; e.objeto(c, (c) => { tira(c, [1400, 2300, 1180, 1900, x + 150, y + 40], 150, "#ffffff"); c.save(); c.translate(x, y); c.rotate(-0.25); e.caja(c, -30, -70, 190, 160, 60, PIEL); for (let i = 0; i < 4; i++) tira(c, [0, -50 + i * 38, -92 + (i % 3 === 0 ? 16 : 0), -44 + i * 38], 34, PIEL); tira(c, [80, -60, 40, -130], 38, PIEL); c.restore(); }); if (b > 0.05) { c.strokeStyle = "#ffd23f"; c.lineWidth = 13; c.lineCap = "round"; for (let i = 0; i < 5; i++) { const a = 2.2 + i * 0.45; c.beginPath(); c.moveTo(x - 90 + Math.cos(a) * 60, y + Math.sin(a) * 60); c.lineTo(x - 90 + Math.cos(a) * 130, y + Math.sin(a) * 130); c.stroke(); } } if (t > DORSO - 0.2) letrero(c, 540, 870, "back of the hand", 96, { fondo: "#ffd23f", k: p.rebota(p.rango(t, DORSO - 0.2, DORSO)), ang: -0.03 }); void sombra; void w;
  });
}
