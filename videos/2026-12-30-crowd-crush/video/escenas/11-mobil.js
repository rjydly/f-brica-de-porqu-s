// «Your phone falls. Leave it. The floor is the one place you don't go.» El móvil cae entre los zapatos de la gente; se queda ahí.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, entra, movil, COLS, texto, letrero, prohibido } from "../comun.js";
const f = voz.frase(11);
export const empieza = "your@11", CAU = f.en("falls"), DEIXAL = f.en("leave"), TERRA = f.en("floor"), NO = f.en("don't");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [DEIXAL, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#3a2a7a"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#5a4aa8"; c.fillRect(-900, 1680, 2900, 1500); const M = [[-20, 0], [230, 1], [860, 3], [1090, 5], [90, 6], [980, 2]]; M.forEach(([x, k], i) => { const s = 14 * Math.sin(t * 3 + i * 2), y = i > 3 ? 1790 : 2000, d = i > 3 ? 0.8 : 1; for (const q of [-1, 1]) { const X = x + s + q * 62 * d; tira(c, [X + s * 0.4, 960, X, y - 40], 96 * d, ["#33406e", "#5a4a3a", "#2b2a45", "#4a6a5a"][k % 4]); e.objeto(c, (c) => e.pieza(c, (g) => p.ovalo(g, X + 14, y, 82 * d, 40 * d), COLS[k])); } }); const u = p.rango(t, CAU - 0.35, CAU + 0.12), v = p.rango(t, CAU + 0.12, CAU + 0.45); const Y = u < 1 ? p.mezcla(1060, 1790, u * u) : 1790 - 130 * Math.sin(v * 3.14); movil(c, 545, Y, 0.72, t, { ang: u < 1 ? 5 * u : 5 + 1.35 * v, dentro: (c) => { c.fillStyle = "#4c8dff"; c.fillRect(-140, -250, 280, 500); texto(c, 0, -40, "3%", 120, { color: "#fff" }); } }); if (t > NO - 0.15) prohibido(c, 545, 1780, 250, entra(t, NO - 0.1)); const i = t > TERRA - 0.2 ? 2 : t > DEIXAL - 0.1 ? 1 : 0; letrero(c, 540, 850, ["oh no. phone.", "LEAVE IT", "NOT the floor"][i], [126, 176, 130][i], { fondo: i ? "#ff3b4e" : "#fff", color: i ? "#fff" : undefined, k: entra(t, [CAU - 0.1, DEIXAL - 0.05, TERRA - 0.1][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
