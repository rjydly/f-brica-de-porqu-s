// «But one of those rails carries six hundred volts. And down there, you may not know which one.» Los raíles, de cerca: uno chispea; luego, un interrogante en cada uno.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, viaPla, dalt, texto, letrero } from "../comun.js";
const f = voz.frase(4);
export const empieza = "but@4", VOLTS = f.en("volts"), QUIN = f.en("which");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.05], [VOLTS, 1.0], [f.en('and') - 0.05, 1.04], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; viaPla(c); const Y = [1150, 1500, 1850]; if (!n) { if (t > f.en("six") - 0.2) { c.fillStyle = "rgba(255,225,77," + (0.22 + 0.08 * Math.sin(t * 5)) + ")"; c.fillRect(-900, 1420, 2900, 160); for (const x of [180, 540, 900]) dalt(c, x, 1500, t + x, 1.1); } letrero(c, 540, 860, "600 VOLTS", 150, { fondo: "#ffd23f", k: entra(t, f.en("six") - 0.1), ang: -0.03 }); return; } Y.forEach((y, i) => { const k = entra(t, f.en("and") + i * 0.12); texto(c, 270 + i * 270, y + 8 * Math.sin(t * 6 + i), "?", 230 * k, { color: "#ffd23f", contorno: "#1f1b3d", ang: 0.1 * Math.sin(t * 4 + i) }); }); c.fillStyle = "rgba(255,59,78," + (0.1 + 0.06 * Math.sin(t * 5)) + ")"; c.fillRect(-900, -900, 2900, 3800); letrero(c, 540, 860, "which one?", 142, { fondo: "#fff", k: entra(t, QUIN - 0.25), ang: 0.03 });
  });
}
