// «So don’t say no more cookies. Say one apple a day.» Ring de boxeo: la manzana le da un gancho a la galleta, que sale volando y deja migas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { estallido, galleta, letrero, manzana, texto, tiembla, tira } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", GALL = f.en("cookies"), POMA = f.en("apple"), DIA = f.en("day");
export function pinta(c, t) {
  const g = POMA, h = p.rango(t, g, g + 0.6), w = Math.sin(t * 9), [dx, dy] = tiembla(t, g, 0.4, 28), a = p.recorrido([[g - 0.3, 330], [g - 0.12, 260], [g, 560], [g + 0.4, 470]])(t);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1.08], [GALL, 1], [g, 1.1], [f.hasta + 0.4, 1]])(t) }, () => {
    c.fillStyle = "#2a1f5c"; c.fillRect(-900, -900, 2900, 3700); for (let i = 0; i < 40; i++) { c.fillStyle = i % 3 ? "#3a2d78" : "#4a3a92"; p.circulo(c, (i * 83) % 1300 - 100, 1080 + (i % 4) * 80 + 10 * Math.sin(t * 7 + i), 46); c.fill(); } c.fillStyle = "#cfe0f7"; p.poligono(c, [[-300, 2400], [80, 1640], [1000, 1640], [1380, 2400]]); c.fill(); e.objeto(c, (c) => { for (const x of [40, 1040]) e.caja(c, x - 30, 1180, 60, 620, 16, x < 500 ? "#4c8dff" : "#ff3b4e"); }); for (const [y, col] of [[1270, "#ff3b4e"], [1410, "#fff"], [1550, "#4c8dff"]]) tira(c, [40, y, 540, y + 14 + 6 * w, 1040, y], 16, col); manzana(c, a, 1740 - 24 * Math.abs(w), 175, t, { brazos: 1, boca: t > g ? "risa" : "raya", cejas: t > g ? 0 : 0.9, mira: 0.8, ang: t > g - 0.05 && t < g + 0.2 ? 0.25 : 0.05 * w }); galleta(c, h > 0 ? p.mezcla(790, 1500, h) : 790 + 10 * w, h > 0 ? 1740 - 900 * Math.sin(Math.PI * 0.7 * h) : 1740 - 24 * Math.abs(Math.sin(t * 9 + 1)), 165, t, { brazos: 2, boca: h > 0 ? "o" : "feliz", cejas: h > 0 ? -1 : 0.9, mira: -0.8, ang: h * 7 }); estallido(c, 720, 1700, 420, p.rango(t, g - 0.02, g + 0.22), "#ffe04a"); if (h > 0) for (let i = 0; i < 12; i++) { const q = p.rango(t, g, g + 0.8); c.fillStyle = "#c98a4a"; p.circulo(c, 760 + Math.cos(i * 1.9) * 420 * q, 1680 + Math.sin(i * 1.9) * 300 * q + 420 * q * q, 15 * (1 - q)); c.fill(); } const s = t > g - 0.1; letrero(c, 540, 850, s ? "1 apple a day" : "NO COOKIES", 122, { fondo: s ? "#3fbf7f" : "#fff", color: s ? "#fff" : "#1f1b3d", k: p.rebota(p.rango(t, s ? g - 0.1 : f.en("say") - 0.1, s ? g + 0.1 : f.en("say") + 0.1)), ang: s ? 0.03 : -0.03 });
  });
}
