// «Don’t run, either. You’ve seen what a cat does with a piece of string.» Un gatito naranja, enloquecido, salta detrás de un hilo que se mueve.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, letrero, ojos, sombra, tira } from "../comun.js";
const f = voz.frase(3);
export const empieza = "don't@3", CORRAS = f.en("run"), GATO = f.en("cat"), HILO = f.en("string");
export function pinta(c, t) {
  const hx = (q) => 540 + 330 * Math.sin(q * 3.1), x = hx(t), gx = hx(t - 0.24), d = Math.cos((t - 0.24) * 3.1) > 0 ? 1 : -1, b = 190 * Math.abs(Math.sin(t * 6.2)), y = 1930 - b;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [CORRAS, 1.04], [GATO, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, "#b9a8f0", "#ad9bea", 1880, "#8f6fd0"); e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, 540, 1980, 470, 70), "#ffd76a")); c.strokeStyle = "#1f1b3d"; c.lineWidth = 26; c.lineCap = c.lineJoin = "round"; for (const [col, W] of [["#1f1b3d", 28], ["#ff4f6a", 14]]) { c.strokeStyle = col; c.lineWidth = W; c.beginPath(); c.moveTo(x * 0.5 + 300, 990); for (let i = 1; i <= 14; i++) { const q = i / 14; c.lineTo(p.mezcla(x * 0.5 + 300, x, q) + 34 * Math.sin(q * 9 - t * 9) * q, 990 + 660 * q); } c.stroke(); } tira(c, [1240, 1120, x * 0.5 + 300, 990], 26, "#c98a52"); e.bola(c, x, 1650, 40, "#ff4f6a"); sombra(c, gx, 1985, 150 - b * 0.3); e.objeto(c, (c) => { c.save(); c.translate(gx, y); c.rotate(-d * 0.25 * Math.sin(t * 6.2)); c.scale(d, 1); tira(c, [-110, -80, -210, -100, -200, -240 + 30 * Math.sin(t * 9)], 34, "#ff9a3d"); for (const q of [-90, -40]) tira(c, [q, -40, q - 30, 40], 36, "#ff9a3d"); e.caja(c, -140, -170, 260, 150, 70, "#ff9a3d"); tira(c, [60, -130, 130, -240 - 20 * Math.sin(t * 12)], 36, "#ff9a3d"); tira(c, [90, -110, 190, -190 + 30 * Math.sin(t * 12)], 36, "#ff9a3d"); for (const q of [60, 170]) e.pieza(c, (g) => p.poligono(g, [[q - 36, -270], [q + 36, -270], [q + (q > 100 ? 14 : -14), -360]]), "#ff9a3d"); e.bola(c, 115, -210, 104, "#ff9a3d"); c.restore(); }); ojos(c, gx + 118 * d, y - 214, 1, t, { boca: "risa", cejas: 0.5, mira: 0.8 * d, miraY: -0.5 }); if (t > CORRAS - 0.15 && t < GATO - 0.4) letrero(c, 540, 850, "don't run", 124, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, CORRAS - 0.15, CORRAS + 0.05)), ang: -0.03 }); else if (t > HILO - 0.2) letrero(c, 540, 850, "must. catch.", 110, { k: p.rebota(p.rango(t, HILO - 0.2, HILO)), ang: 0.03 });
  });
}
