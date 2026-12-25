// «Your whole life, you’ve seen your own face backwards. Every morning. Thousands of times.» Un pasillo de espejos: Iris bebé, niña y mayor; el contador de mañanas se dispara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, bano, espejo, gente, letrero, rayos } from "../comun.js";
const f = voz.frase(3);
export const empieza = "your@3", REVES = f.en("backwards"), MIL = f.en("thousands");
export function pinta(c, t) {
  const x = p.recorrido([[f.desde - 0.2, 100], [REVES, 1500], [f.hasta + 0.3, 2520]])(t), w = Math.sin(t * 7), n = Math.floor(Math.pow(p.rango(t, MIL - 0.7, f.hasta), 2) * 9000) + 1;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [f.hasta + 0.4, 1]])(t) }, () => {
    rayos(c, t, "#7a5cd6", "#866ae0", 1300); [[540, "#ffd23c", 0], [1500, "#ff8fc7", 1], [2500, "#6fe0c4", 2]].forEach(([X, col, i]) => { const q = X - x + 440 - 340 * 0; if (q < -500 || q > 1600) return; espejo(c, q, 1360, 1.32, t + i, { marco: col, dentro: (c) => { c.save(); c.scale(-1, 1); p.persona(c, e, { x: 0, suelo: [470, 540, 620][i], alto: [560, 700, 900][i], quien: i === 0 ? { ...IRIS, pelo: "#4b2a5e" } : IRIS, pose: ["arriba", "saluda", "boca"][i], cara: ["feliz", "contento", "listo"][i], mira: 0, giro: 0.08 * w, t: t + i }); c.restore(); } }); }); if (t > MIL - 0.7) letrero(c, 540, 800, `morning ${n.toLocaleString("en-US")}`, 100, { fondo: "#1f1b3d", color: "#ffe04a", k: p.rebota(p.rango(t, MIL - 0.7, MIL - 0.5)), ang: -0.03 });
  });
}
