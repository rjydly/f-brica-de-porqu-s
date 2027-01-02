// «The phone is a tiny bit late. So you finally see it.» Arriba, tus ojos; abajo, los del móvil, que llegan siempre un poco tarde.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, ullsG, salt, texto, flecha, rot } from "../comun.js";
const f = voz.frase(12);
export const empieza = "the@12", TARD = f.en("late"), VEUS = f.en("see");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.05]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#3a2f73", "#40357d"); const P = 1.3, a = salt(t, P), b = salt(t - 0.34, P); e.objeto(c, (c) => e.caja(c, 90, 1020, 900, 440, 60, "#ffd23f")); texto(c, 232, 1245, "YOU", 100); ullsG(c, 660, 1240, 1.15, a); e.objeto(c, (c) => e.caja(c, 90, 1580, 900, 440, 60, "#2b2a45")); e.objeto(c, (c) => e.caja(c, 112, 1602, 856, 396, 44, "#8fdcff")); texto(c, 236, 1805, "PHONE", 64); ullsG(c, 660, 1800, 1.15, b); const d = Math.abs(a - b) > 0.6; if (d) flecha(c, 660 + 100 * a, 1456, 120, 1.571, "#ff3b4e", { ancho: 70 });
    if (t > TARD - 0.1) texto(c, 300, 1522, "+ delay", 92, { color: "#ffffff", contorno: "#ff3b4e", ang: -0.08, k: entra(t, TARD - 0.1) }); rot(c, t, [[f.desde + 0.1, "the PHONE is..."], [TARD - 0.15, "a bit LATE", "#ff9ec2"], [VEUS - 0.25, "finally: SEEN", "#8fe05c"]]);
  });
}
