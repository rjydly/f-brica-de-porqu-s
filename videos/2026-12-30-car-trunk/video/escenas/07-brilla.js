// «There. By the lock. Something is glowing.» Junto a la cerradura, un tirador verde brilla en la oscuridad.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, tirador, dins, teoDins, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "there@7", PANY = f.en("lock"), BRILLA = f.en("glowing");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [BRILLA, 1.1], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dins(c, t, { llum: 0.5, b: 0.7 + 0.3 * p.rango(t, BRILLA - 0.3, BRILLA) }); e.objeto(c, (c) => { e.caja(c, 760, 1130, 180, 90, 18, "#565c86"); e.caja(c, 810, 1150, 80, 50, 10, "#2b2a45"); }); tirador(c, 850, 1370, 0.95 * (1 + 0.06 * p.latido(t, BRILLA, 0.5)), t, 0.6 + 0.4 * p.rango(t, BRILLA - 0.3, BRILLA)); teoDins(c, t, { x: 320, cara: "ahogo", mira: 1, miraY: -0.5, fosc: 0.25, manoD: t > BRILLA ? [560, 1560 + 8 * w] : [430, 1800], manoI: [220, 1800] }); letrero(c, 540, 850, t > BRILLA - 0.3 ? "it's GLOWING" : "by the LOCK", 134, { fondo: t > BRILLA - 0.3 ? "#9dff6a" : "#fff", k: entra(t, t > BRILLA - 0.3 ? BRILLA - 0.15 : PANY - 0.15), ang: 0.03 });
  });
}
