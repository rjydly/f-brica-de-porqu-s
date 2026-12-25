// «You multiply all that, and you get, Monday. It looks like science. It even has letters.» Pizarra con la fórmula escribiéndose; un pato con bata y puntero asiente, muy serio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, letrero, ojos, sombra, texto, tira } from "../comun.js";
const f = voz.frase(5);
export const empieza = "you@5", LUNES = f.en("monday"), CIENCIA = f.en("science"), LETRAS = f.en("letters");
const L = [["( W", 230, 1190], ["+ D )", 440, 1190], ["x T", 650, 1190], ["M", 330, 1360], ["x N", 520, 1360]];
export function pinta(c, t) {
  const w = Math.sin(t * 5), k = p.rebota(p.rango(t, LUNES - 0.15, LUNES + 0.1)), h = t > LETRAS - 0.3;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [LUNES, 1], [CIENCIA, 1.03], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#ffe9c2", "#ffe0b0", 1900, "#c98a5c"); e.objeto(c, (c) => { e.caja(c, 60, 1010, 960, 560, 24, "#b9793c"); e.caja(c, 90, 1040, 900, 500, 14, "#2f5a4c"); e.caja(c, 160, 1560, 40, 420, 8, "#b9793c"); e.caja(c, 880, 1560, 40, 420, 8, "#b9793c"); }); L.forEach(([s, x, y], i) => { const T = f.desde + 0.1 + i * 0.22; if (t > T) texto(c, x, y + (h ? 12 * Math.sin(t * 9 + i) : 0), s, 110, { color: h ? "#ffe27a" : "#fff", k: p.rebota(p.rango(t, T, T + 0.15)) }); }); if (t > f.desde + 0.7) { c.strokeStyle = "#fff"; c.lineWidth = 10; c.lineCap = "round"; c.beginPath(); c.moveTo(150, 1245); c.lineTo(150 + 610 * p.rango(t, f.desde + 0.7, f.desde + 0.95), 1245); c.stroke(); } if (k > 0) texto(c, 740, 1470, "= MONDAY", 100, { color: "#8fd0ff", k }); sombra(c, 330, 2004, 170); c.save(); c.translate(330, 1996); c.rotate(0.04 * w); e.objeto(c, (c) => { for (const q of [-1, 1]) e.caja(c, q * 50 - 34, -20, 68, 24, 10, "#ff9a3c"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-140, -20); g.quadraticCurveTo(-170, -250, 0, -260); g.quadraticCurveTo(170, -250, 140, -20); g.closePath(); }, "#fff"); tira(c, [120, -180, 210, -240, 250 + 10 * w, -330], 40, "#fff"); tira(c, [250 + 10 * w, -330, 330 + 16 * w, -500], 14, "#8a5a34"); e.bola(c, 0, -330, 130, "#ffd23f"); e.pieza(c, (g) => p.ovalo(g, 60, -290 + (Math.sin(t * 12) > 0 ? 4 : 0), 90, 32, 0.05), "#ff9a3c"); }); ojos(c, 0, -370, 0.9, t, { boca: null, cejas: 0.6, mira: 0.6 }); c.strokeStyle = "#1f1b3d"; c.lineWidth = 9; for (const q of [-1, 1]) { p.circulo(c, q * 42, -370, 44); c.stroke(); } c.restore(); letrero(c, 540, 870, h ? "letters!!" : t > CIENCIA - 0.2 ? "very science" : "x x x", 122, { fondo: h ? "#ffe27a" : "#fff", k: p.rebota(p.rango(t, h ? LETRAS - 0.3 : t > CIENCIA - 0.2 ? CIENCIA - 0.2 : f.en("multiply"), (h ? LETRAS - 0.3 : t > CIENCIA - 0.2 ? CIENCIA - 0.2 : f.en("multiply")) + 0.2)), ang: -0.03 });
  });
}
