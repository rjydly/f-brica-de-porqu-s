// «So, no ice. No butter. No toothpaste. That’s breakfast, not first aid.» Los tres en la mesa: cada uno recibe su tachón; luego, mantel y zumo: desayuno.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, hielo, letrero, mantequilla, pasta, prohibido, tira } from "../comun.js";
const f = voz.frase(13);
export const empieza = "so@13", HIELO = f.en("ice"), MANTECA = f.en("butter"), PASTA = f.en("toothpaste"), DESAYUNO = f.en("breakfast");
export function pinta(c, t) {
  const g = t > f.en("that's") - 0.1, w = Math.sin(t * 5), k = (T) => (t > T - 0.1 && !g ? p.rebota(p.rango(t, T - 0.1, T + 0.1)) : 0), s = (i) => (g ? 14 * Math.abs(Math.sin(t * 6 + i)) : 0);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [PASTA, 1.02], [f.en("that's"), 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, g ? "#ffe9a8" : "#c9c4e0", g ? "#ffe29a" : "#c0bad8", 1900, g ? "#e8a05c" : "#8a84b0"); pasta(c, 870, 1830 - s(2), 0.95, t, { boca: g ? "risa" : t > PASTA ? "mal" : "feliz", cejas: g ? 0 : t > PASTA ? -0.8 : 0, mira: -0.4 }); hielo(c, 200, 1830 - s(0), 0.95, t, { boca: g ? "risa" : t > HIELO ? "mal" : "feliz", cejas: g ? 0 : t > HIELO ? -0.8 : 0, mira: 0.4 }); mantequilla(c, 535, 1820 - s(1), 0.72, t, { boca: g ? "risa" : t > MANTECA ? "mal" : "feliz", cejas: g ? 0 : t > MANTECA ? -0.8 : 0 }); e.objeto(c, (c) => { e.caja(c, -60, 1830, 1200, 70, 20, g ? "#ff5c5c" : "#a8703c"); e.pieza(c, (h) => { h.beginPath(); h.moveTo(-40, 1890); h.lineTo(1120, 1890); h.lineTo(1120, 2500); h.lineTo(-40, 2500); h.closePath(); }, g ? "#fff" : "#8a5630"); }); if (g) { c.fillStyle = "#ff8a8a"; for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) c.fillRect(-30 + i * 145, 1906 + j * 110, 145, 110); const q = p.rebota(p.rango(t, f.en("that's") - 0.1, f.en("that's") + 0.15)); e.objeto(c, (c) => { e.pieza(c, (h) => p.poligono(h, [[340, 1840], [430, 1840], [444, 1840 - 200 * q], [326, 1840 - 200 * q]]), "#ffb52e"); tira(c, [390, 1840 - 190 * q, 430, 1840 - 290 * q], 14, "#fff"); }); } prohibido(c, 200, 1690, 150, k(HIELO)); prohibido(c, 535, 1740, 150, k(MANTECA)); prohibido(c, 870, 1600, 170, k(PASTA)); if (t > DESAYUNO - 0.25) letrero(c, 540, 870, "breakfast!", 128, { fondo: "#ffd23f", k: p.rebota(p.rango(t, DESAYUNO - 0.25, DESAYUNO - 0.05)) * (1 + 0.02 * w), ang: -0.03 });
  });
}
