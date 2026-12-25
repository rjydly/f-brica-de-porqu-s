// «And your New Year’s plans. The dead ones.» Cementerio diminuto: tumbas de la zapatilla, la ensalada y la guitarra; un fantasma de zapatilla sube.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { letrero, ojos, texto, tira } from "../comun.js";
const f = voz.frase(4);
export const empieza = "and@4", PLANES = f.en("plans"), MUERTOS = f.en("dead");
export function pinta(c, t) {
  const w = Math.sin(t * 3), u = p.rango(t, MUERTOS - 0.2, f.hasta + 0.5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [PLANES, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    c.fillStyle = "#3a3f7a"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#ffe9a0"; p.circulo(c, 860, 1080, 100); c.fill(); c.fillStyle = "#4a5296"; p.ovalo(c, 540, 1960, 1100, 330); c.fill(); c.fillStyle = "#3f7a5c"; p.ovalo(c, 540, 2320, 1200, 480); c.fill(); [["RUNNING", "Jan 2-3", 230, 1930], ["SALAD", "Jan 1", 540, 2010], ["GUITAR", "never", 850, 1930]].forEach(([a, b, x, y], i) => { const q = p.rebota(p.rango(t, f.desde + 0.1 + i * 0.25, f.desde + 0.35 + i * 0.25)), Y = y + 330 * (1 - q); c.save(); c.beginPath(); c.rect(x - 200, 0, 400, y); c.clip(); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - 135, Y + 10); g.lineTo(x - 135, Y - 240); g.quadraticCurveTo(x - 130, Y - 380, x, Y - 380); g.quadraticCurveTo(x + 130, Y - 380, x + 135, Y - 240); g.lineTo(x + 135, Y + 10); g.closePath(); }, "#a8aec6")); texto(c, x, Y - 236, "RIP", 74, { color: "#5a628a" }); texto(c, x, Y - 160, a, 52, { color: "#1f1b3d" }); texto(c, x, Y - 90, b, 48, { color: "#e8334f" }); c.restore(); e.objeto(c, (c) => { for (const q2 of [-1, 1]) { tira(c, [x + q2 * 100, y + 20, x + q2 * 100, y - 40], 10, "#4fae5c"); e.bola(c, x + q2 * 100, y - 46, 22, "#ff9ac6"); } }); }); if (u > 0) { c.save(); c.globalAlpha = 0.88; c.translate(290 + 50 * w, 1560 - 300 * u); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-150, 60); g.quadraticCurveTo(-170, -110, -70, -120); g.quadraticCurveTo(-30, -60, 40, -40); g.quadraticCurveTo(160, -20, 160, 60); for (let i = 0; i < 5; i++) g.quadraticCurveTo(130 - i * 62, 110 + 14 * Math.sin(t * 6 + i), 98 - i * 62, 60); g.closePath(); }, "#fff"); }); ojos(c, -30, -10, 0.8, t, { boca: "o", cejas: -0.8 }); c.restore(); } letrero(c, 540, 870, t > MUERTOS - 0.2 ? "very dead" : "your plans", 124, { fondo: "#fff", k: p.rebota(p.rango(t, t > MUERTOS - 0.2 ? MUERTOS - 0.2 : PLANES - 0.2, (t > MUERTOS - 0.2 ? MUERTOS - 0.2 : PLANES - 0.2) + 0.2)), ang: -0.03 });
  });
}
