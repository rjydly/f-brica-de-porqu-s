// «And the pool? They’re still there. They brought towels.» La piscina, ocupada: abejas con gafas de sol, flotadores, cócteles y toallas; una salta en bomba.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { abeja, agua, campo, estallido, ojos } from "../comun.js";
const f = voz.frase(15);
export const empieza = "and@15", SIGUEN = f.en("still"), TOALLAS = f.en("towels");
const gafas = (c) => { c.fillStyle = "#1f1b3d"; for (const q of [30, 94]) { c.beginPath(); c.roundRect(q - 32, -38, 60, 42, 12); c.fill(); } c.fillRect(40, -32, 50, 9); };
export function pinta(c, t) {
  const w = Math.sin(t * 4), b = (t * 0.7) % 1, v = p.rango(t, f.desde, SIGUEN);
  p.pantalla(c, { x: 540, y: p.mezcla(1010, 1130, v), zoom: p.recorrido([[f.desde, 1.2], [SIGUEN, 1], [TOALLAS, 1.04], [f.hasta + 0.5, 1.16]])(t) }, () => {
    campo(c, t, { y: 1250 }); e.objeto(c, (c) => e.caja(c, -300, 1330, 1700, 60, 20, "#fff")); agua(c, 1420, t); [["#ff5c9c", 200], ["#4cc9f0", 540], ["#7dffb0", 880]].forEach(([col, x], i) => { const k = t > TOALLAS - 0.35 + i * 0.12 ? p.rebota(p.rango(t, TOALLAS - 0.35 + i * 0.12, TOALLAS - 0.15 + i * 0.12)) : 0; if (k <= 0) return; e.objeto(c, (c) => { c.save(); c.translate(x, 1230); c.scale(k, 1); e.pieza(c, (g) => p.poligonoRedondo(g, [[-130, -30], [130, -30], [160, 70], [-160, 70]], 12), col); c.fillStyle = "#fff"; p.poligono(c, [[-40, -24], [-12, -24], [-16, 64], [-52, 64]]); c.fill(); p.poligono(c, [[50, -24], [78, -24], [92, 64], [58, 64]]); c.fill(); c.restore(); }); abeja(c, x, 1180, 0.95, t, { boca: "feliz", cejas: 0, ang: -0.15, extra: gafas, fase: i }); }); [[230, 1560, "#ff7a9c", 1], [820, 1620, "#ffe27a", -1], [470, 1830, "#7dffb0", 1]].forEach(([x, y, col, d], i) => { const X = x + 40 * Math.sin(t * 1.4 + i * 2), Y = y + 18 * Math.sin(t * 3 + i); e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, X, Y + 50, 190, 76), col); e.pieza(c, (g) => p.ovalo(g, X, Y + 40, 96, 32), "#3fb8ea"); }); abeja(c, X, Y - 20, 1.25, t, { dir: d, boca: i ? "feliz" : "risa", cejas: 0, extra: i === 1 ? undefined : gafas, fase: i * 3 }); }); const bx = 900 - 560 * b, by = 1200 - 420 * Math.sin(Math.PI * Math.min(1, b * 1.2)); if (b < 0.8) abeja(c, bx, by, 0.9, t, { dir: -1, ang: -b * 9, boca: "risa", cejas: 0 }); if (b > 0.8) for (let i = 0; i < 9; i++) { const u = (b - 0.8) / 0.2, g = -2.8 + i * 0.32; e.bola(c, 450 + 230 * u * Math.cos(g), 1430 + 260 * u * Math.sin(g) + 160 * u * u, 20 * (1 - u) + 4, "#9fe4ff", { grosor: 6 }); }
  });
}
