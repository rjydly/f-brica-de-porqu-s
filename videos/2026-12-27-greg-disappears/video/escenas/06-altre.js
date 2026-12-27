// «Didn't work? You closed the other left. Go back and try again.» Se cierra el ojo que no es; flecha de rebobinar; ahora sí, el izquierdo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, ull, letrero, prohibido } from "../comun.js";
const f = voz.frase(6);
export const empieza = "didn't@6", ALTRE = f.en("other"), ENRERE = f.en("back"), ALTRA = f.en("again");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ALTRE, 1.05], [ENRERE - 0.1, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("go") - 0.05, K = t > ALTRA - 0.2; rayos(c, t, n ? "#c9b8ff" : "#ffc4b0", n ? "#bfaaff" : "#ffb8a0", 1400); ull(c, 285, 1300 + 10 * w, 205, t, { obre: K ? 0 : 1, mira: n ? 0 : 0.7, cella: n ? 0 : -0.8, lado: -1 }); ull(c, 795, 1300 - 10 * w, 205, t, { obre: n ? 1 : 0, mira: n ? 0.3 * w : 0, cella: n ? 0 : -0.8 }); letrero(c, 795, 1640, n ? "open" : "left?", 104, { fondo: n ? "#8fe05c" : "#fff", k: entra(t, n ? f.en("go") : ALTRE - 0.3), ang: 0.05 }); if (!n) prohibido(c, 795, 1300, 150, entra(t, f.en("left") - 0.1)); else { letrero(c, 285, 1640, "LEFT", 118, { fondo: "#8fe05c", k: entra(t, ALTRA - 0.2), ang: -0.04 }); c.save(); c.translate(540 - 20 * w, 1870); for (const d of [0, 1]) e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo(g, [[-150 + d * 150, 0], [0 + d * 150, -95], [0 + d * 150, 95]], 14), "#ff5c5c")); c.restore(); } letrero(c, 540, 860, n ? "try again" : "the OTHER left", 120, { fondo: n ? "#ffd23f" : "#ff5c5c", color: n ? undefined : "#fff", k: entra(t, n ? ENRERE - 0.1 : ALTRE - 0.1), ang: -0.03 });
  });
}
