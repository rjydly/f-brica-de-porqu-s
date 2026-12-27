// «You have one in each eye. And nobody told you.» Los dos ojos, con sus agujeros, se miran: nadie se lo había dicho.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, ull, letrero } from "../comun.js";
const f = voz.frase(9);
export const empieza = "you@9", UN = f.en("each"), NINGU = f.en("nobody");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [NINGU, 1.08], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > NINGU - 0.1; rayos(c, t, "#ffc98a", "#ffbf78", 1400); const z = n ? 10 * Math.sin(t * 30) * p.latido(t, NINGU + 0.2, 0.8) : 0; for (const q of [-1, 1]) ull(c, 540 + q * 262 + z, 1450 + q * 12 * w, 212, t, { mira: n ? -q * 1.0 : 0.3 * w, cella: n ? 0.9 : 0, forat: p.suaviza(p.rango(t, UN - 0.35 + (q > 0 ? 0.15 : 0), UN)), lado: q }); letrero(c, 540, 860, n ? "excuse me?!" : "1 + 1 holes", 126, { fondo: n ? "#ff5c5c" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? NINGU - 0.1 : UN - 0.3), ang: 0.03 });
  });
}
