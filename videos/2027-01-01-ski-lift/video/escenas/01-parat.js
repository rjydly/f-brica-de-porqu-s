// «The ski lift just stopped. Never jump.» Los dos hermanos en la silla, que se para de golpe y se balancea.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, neu, serra, cable, cadira, germans, letrero } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, PARA = f.en("stopped"), MAI = f.en("Never"), SALTA = f.en("jump");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [MAI, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > MAI - 0.05; serra(c, t, { h: 0, y: 2010 }); const a = 0.13 * Math.exp(-t * 0.9) * Math.sin(t * 5) + 0.02 * Math.sin(t * 1.4); cable(c, 540, 1010); cadira(c, 540, 1010, 1, t, { ang: a }, (c) => germans(c, t, { g: { cara: n ? "susto" : "grito", mira: 0.4, miraY: n ? 0.4 : 0 }, k: { cara: "susto", mira: -0.5 } })); neu(c, t, 14); letrero(c, 540, 850, n ? "NEVER JUMP" : "it STOPPED", n ? 152 : 156, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? MAI : 0.15), ang: -0.03 });
  });
}
