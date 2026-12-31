// «Everybody on Earth jumps at the same time. The jump is fine. The problem is what comes after.» La multitud salta a la vez en el prado; luego, el lío.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, gentada, camp, sombra, tiembla, letrero, NORA, TEO, LOLA } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, SALTEN = f.en("jumps"), BE = f.en("fine"), DESPRES = f.en("after");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.05], [BE, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("the", 3) - 0.05, u = t < BE + 0.4 ? Math.max(0, Math.sin(Math.max(0, t - 0.05) * 4.6)) : 0; camp(c, t); gentada(c, t, { salt: 1.3 * u, y1: 1830 }); const [sx, sy] = tiembla(t, DESPRES - 0.1, 0.5, 18); c.save(); c.translate(sx, sy); [[LOLA, 180, 800, "grito"], [NORA, 540, 860, "feliz"], [TEO, 900, 810, "feliz"]].forEach(([Q, x, H, car], i) => { sombra(c, x, 2130, 140 * (1 - 0.4 * u)); gente(c, Q, { x, suelo: 2124 - 300 * u, alto: H, pose: n ? "quieto" : u > 0.1 ? "arriba" : "quieto", cara: n ? "duda" : car, mira: n ? [0.8, -0.8, -0.8][i] : 0, t: t + i }); }); c.restore(); letrero(c, 540, 850, n ? "the problem: AFTER" : t > BE - 0.2 ? "that part's FINE" : "EVERYBODY JUMPS", n ? 88 : 98, { fondo: n ? "#ff3b4e" : t > BE - 0.2 ? "#8fe05c" : "#ffd23f", color: n ? "#fff" : undefined, k: entra(t, n ? DESPRES - 0.5 : t > BE - 0.2 ? BE - 0.2 : 0.12), ang: -0.03 });
  });
}
