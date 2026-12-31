// «But your phone never gets the skull. It only gets the air.» El móvil recibe el aire; el cráneo, tachado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, movil, ona, arcs, crani, letrero, prohibido } from "../comun.js";
const f = voz.frase(7);
export const empieza = "but@7", FON = f.en("phone"), CRANI = f.en("skull"), AIRE = f.en("air");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ff9a7a", "#f59070", 2060, "#d9705a"); const n = t > AIRE - 0.4; crani(c, 280, 1690, 0.72, t, { os: 0 }); if (t > CRANI - 0.2) prohibido(c, 270, 1620, 210, entra(t, CRANI - 0.15)); movil(c, 790, 1660, 1.35, t, { ang: 0.05 * Math.sin(t * 2.5), dentro: (c) => { c.fillStyle = "#fff"; c.fillRect(-140, -250, 280, 500); ona(c, 0, -40, 230, n ? 150 : 40, t, { n: 12, col: "#4c8dff", on: n ? 1 : 0.2 }); c.fillStyle = "#ff3b4e"; p.circulo(c, 0, 150, 40 + 5 * Math.sin(t * 6)); c.fill(); } }); if (n) arcs(c, 460, 1660, t, { col: "#fff", n: 4, r0: 20, pas: 32, w: 18, ob: 0.6 }); letrero(c, 540, 850, n ? "ONLY the air" : t > CRANI - 0.2 ? "NO skull" : "your PHONE", n ? 138 : 144, { fondo: n ? "#8fd0ff" : "#fff", k: entra(t, n ? AIRE - 0.3 : t > CRANI - 0.2 ? CRANI - 0.15 : FON - 0.15), ang: 0.03 });
  });
}
