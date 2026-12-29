// «So why not run home? Because then they know where you live. Tonight. And tomorrow.» La casa con un cartel de neón que dice dónde vives; pasa la noche, vuelve el sol, y la silueta sigue ahí.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, silueta, SEU, carrer, casaMeva, sombra, letrero, flecha, NORA } from "../comun.js";
const f = voz.frase(6);
export const empieza = "so@6", PERQUE = f.en("because"), VIUS = f.en("live"), AVUI = f.en("tonight"), DEMA = f.en("tomorrow");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [VIUS, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const d = p.rango(t, DEMA - 0.4, DEMA + 0.1), n = t > PERQUE - 0.05; carrer(c, t, 1200); if (d > 0) { c.fillStyle = "rgba(255,205,130," + 0.42 * d + ")"; c.fillRect(-900, -900, 2900, 3800); } casaMeva(c, 700, 1910, 1.25, { llum: n ? 1 : 0 }); if (n) { const k = entra(t, VIUS - 0.2); if (k > 0) { flecha(c, 700, 930 + 14 * w, 170, 1.571, "#ffd23f", { ancho: 60, k }); } sombra(c, 200, 2036, 130); silueta(c, 200, 2030, 780, SEU); c.fillStyle = "#fff"; p.circulo(c, 262, 1430, 22); c.fill(); p.circulo(c, 186, 1430, 22); c.fill(); c.fillStyle = "#12112f"; p.circulo(c, 270, 1430, 10); c.fill(); p.circulo(c, 194, 1430, 10); c.fill(); } else { sombra(c, 230, 2046, 170); gente(c, NORA, { x: 230, suelo: 2040, alto: 920, pose: "corre", cara: "susto", mira: 1, t }); } const s = t > DEMA - 0.15 ? 3 : t > AVUI - 0.15 ? 2 : n ? 1 : 0; letrero(c, 540, 850, ["just RUN home?", "YOU LIVE HERE", "tonight", "and TOMORROW"][s], s === 2 ? 140 : 110, { fondo: s ? "#ffd23f" : "#fff", k: entra(t, [f.desde + 0.15, VIUS - 0.2, AVUI - 0.1, DEMA - 0.1][s]), ang: s % 2 ? 0.03 : -0.03 });
  });
}
