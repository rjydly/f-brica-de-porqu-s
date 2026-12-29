// «It feels insane. Keep going.» Los dos corren por el campo; el tren viene de cara, por el fondo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, camp, trenL, parella, rayas, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "it@11", BOIG = f.en("insane"), SEGUEIX = f.en("keep");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    camp(c, t); c.fillStyle = "#7a5a48"; c.fillRect(-900, 1560, 2900, 26); c.fillStyle = "#565c86"; c.fillRect(-900, 1546, 2900, 16); const u = p.rango(t, f.desde, FIN + 0.3); trenL(c, p.mezcla(1000, 560, u), 1552, 0.62, t, 3); rayas(c, t, { y0: 1700, y1: 2100, n: 8, dir: -1, color: "rgba(255,255,255,0.4)" }); parella(c, 480, 2060, 0.92, t * 1.15, { cara: t > SEGUEIX ? "listo" : "grito" }, { cara: "grito" }); const n = t > SEGUEIX - 0.1; letrero(c, 540, 850, n ? "KEEP GOING" : "this is INSANE", n ? 140 : 114, { fondo: n ? "#8fe05c" : "#fff", k: entra(t, n ? SEGUEIX - 0.05 : BOIG - 0.3), ang: n ? 0.03 : -0.03 });
  });
}
