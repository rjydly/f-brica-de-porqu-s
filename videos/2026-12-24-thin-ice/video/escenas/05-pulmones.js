// «One minute. Your lungs go crazy. Don’t swim. Just breathe.» Dos pulmones con cara se hinchan como locos con el reloj de «1 MIN»; en «just breathe» se calman y flotan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { crono, nieve, prohibido, texto } from "../comun.js";
const f = voz.frase(5);
export const empieza = "one@5", LOCOS = f.en("lungs"), NO = f.en("swim"), CALMA = f.en("just");
export function pinta(c, t) {
  const loco = p.rango(t, LOCOS - 0.1, LOCOS + 0.1) * (1 - p.rango(t, CALMA - 0.1, CALMA + 0.4)), h = 1 + 0.16 * Math.sin(t * 30) * loco + 0.07 * Math.sin(t * 3.4) * (1 - loco), dx = 34 * loco * Math.sin(t * 47), dy = 26 * loco * Math.cos(t * 39), y = 1160;
  p.pantalla(c, { x: 540, y: 1010, zoom: p.recorrido([[f.desde, 0.98], [LOCOS, 1.1], [CALMA, 1.1], [CALMA + 0.4, 1]])(t) }, () => {
    e.fondo(c, { rayos: t * (6 + 20 * loco) });
    c.save(); c.translate(540 + dx, y + dy); c.rotate(0.05 * loco * Math.sin(t * 33)); e.objeto(c, (c) => {
      for (const [col, g] of [["#1f1b3d", 76], ["#ffb0c4", 52]]) { c.strokeStyle = col; c.lineWidth = g; c.lineCap = "round"; c.beginPath(); c.moveTo(0, -400); c.lineTo(0, -200); c.lineTo(-90, -100); c.moveTo(0, -200); c.lineTo(90, -100); c.stroke(); }
      for (const q of [-1, 1]) { c.save(); c.translate(q * 40, 0); c.scale(q * h, h); e.pieza(c, (g) => { g.beginPath(); g.moveTo(30, -210); g.bezierCurveTo(170, -330, 340, -80, 330, 200); g.bezierCurveTo(330, 330, 160, 280, 60, 220); g.bezierCurveTo(10, 180, 60, 60, 30, -210); g.closePath(); }, "#ff8fae"); c.fillStyle = "rgba(255,255,255,0.35)"; p.ovalo(c, 210, -60, 34, 90, -0.3); c.fill(); c.restore();
        const X = q * 200 * h; e.bola(c, X, 20, 62, "#fff", { grosor: 7 }); if (loco > 0.4) { c.fillStyle = "#1f1b3d"; p.circulo(c, X + 24 * Math.sin(t * 26 + q), 20 + 20 * Math.cos(t * 21), 22); c.fill(); } else if (t < CALMA + 0.2) { c.fillStyle = "#1f1b3d"; p.circulo(c, X, 26, 26); c.fill(); } else { c.fillStyle = "#ff8fae"; p.circulo(c, X, 20, 66); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.lineCap = "round"; c.beginPath(); c.arc(X, 6, 40, 0.3, 2.84); c.stroke(); }
        c.strokeStyle = "#1f1b3d"; c.lineWidth = 12; c.beginPath(); if (loco > 0.4) p.ovalo(c, X, 140, 30, 40); else c.arc(X, 116, 34, 0.2, 2.94); if (loco > 0.4) { c.fillStyle = "#7a1f3a"; c.fill(); } c.stroke(); }
    }); c.restore();
    if (loco > 0.3) for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.3, u = (t * 3 + i * 0.37) % 1; c.strokeStyle = `rgba(255,255,255,${1 - u})`; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(540 + Math.cos(a) * (430 + 90 * u), y + Math.sin(a) * (430 + 90 * u)); c.lineTo(540 + Math.cos(a) * (490 + 90 * u), y + Math.sin(a) * (490 + 90 * u)); c.stroke(); }
    const k = p.rebota(p.rango(t, f.desde + 0.02, f.desde + 0.3)); crono(c, 230, 720, 150, t, { dice: ["1", "MIN"], k, giro: t * 6 });
    const n = p.visible(t, NO - 0.25, CALMA + 0.1, 0.12); if (n > 0) { c.save(); c.globalAlpha = n; e.objeto(c, (c) => e.bola(c, 840, 730, 130, "#ffffff")); c.save(); c.translate(840, 750); c.rotate(-0.3); c.strokeStyle = "#1f1b3d"; c.lineWidth = 26; c.lineCap = "round"; c.beginPath(); c.moveTo(-60, 10); c.lineTo(20, 0); c.lineTo(30 + 24 * Math.sin(t * 16), -60); c.stroke(); c.fillStyle = "#1f1b3d"; p.circulo(c, 66, 0, 24); c.fill(); c.restore(); prohibido(c, 840, 730, 118, p.rebota(p.rango(t, NO - 0.1, NO + 0.1))); c.restore(); }
    if (t > CALMA) for (let i = 0; i < 4; i++) { const u = ((t - CALMA) * 0.8 + i * 0.25) % 1; c.save(); c.globalAlpha = 0.8 * (1 - u); c.fillStyle = "#fff"; p.nube(c, 460 + 160 * Math.sin(i * 2 + t), 740 - 220 * u, 130 + 90 * u, 60 + 40 * u); c.fill(); c.restore(); }
  });
}
