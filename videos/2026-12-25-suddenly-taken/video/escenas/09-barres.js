// «If he was single, fifty nine percent were interested. If he had a girlfriend, ninety.» Dos barras con cara: la de 59 sube; la de 90 la supera y choca con el techo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, corazones, estallido, ojos, rayos, retrato, texto, tiembla } from "../comun.js";
const f = voz.frase(9);
export const empieza = "if@9", UNO = f.en("fifty"), DOS = f.en("ninety"), NOVIA = f.en("girlfriend");
export function pinta(c, t) {
  const a = p.rebota(p.rango(t, UNO - 0.1, UNO + 0.4)), b = p.rebota(p.rango(t, DOS - 0.15, DOS + 0.3)), w = Math.sin(t * 6), [dx, dy] = tiembla(t, DOS, 0.35, 20);
  p.pantalla(c, { x: 540 + dx, y: 1150 + dy, zoom: p.recorrido([[f.desde, 1.06], [UNO, 1], [DOS, 1.04], [f.hasta + 0.5, 1.08]])(t) }, () => {
    rayos(c, t, "#6a4bd8", "#7657e0", 1300); e.objeto(c, (c) => e.caja(c, 60, 800, 960, 760, 40, "#f3edff")); c.fillStyle = "#d9ccf7"; for (let i = 1; i < 5; i++) c.fillRect(90, 800 + i * 145, 900, 10); [[290, 59, a, "#8a93ad", 0], [790, 90, b, "#ff5c8a", 1]].forEach(([x, n, k, col, i]) => { const h = 7.3 * n * k, on = i ? t > NOVIA - 0.5 : true; if (!on) return; if (h > 90) { e.objeto(c, (c) => { e.caja(c, x - 150, 1520 - h, 300, h, 22, col); ojos(c, x, 1520 - h + 125, 1.5, t, { boca: i ? "risa" : "raya", cejas: i ? 0 : -0.6 }); }); texto(c, x, 1450, Math.round(n * Math.min(1, k)) + "%", 140, { color: "#fff", contorno: "#1f1b3d" }); } }); [[290, 0], [790, 1]].forEach(([x, i]) => { const k = p.rebota(p.rango(t, i ? NOVIA - 0.5 : f.desde - 0.05, i ? NOVIA - 0.25 : f.desde + 0.2)); if (k > 0.02) { retrato(c, x - (i ? 80 : 0), 1800, 0.8 * k, TEO, t, { cara: "contento", ang: 0.03 * w }); if (i) retrato(c, x + 120, 1850, 0.62 * k, NORA, t, { cara: "feliz", ang: 0.08, marco: "#ff5c8a", fondo: "#ffd84d" }); } }); if (t > DOS) corazones(c, 790, 1000, t, { n: 7, ancho: 420, alto: 500, tam: 38 });
  });
}
