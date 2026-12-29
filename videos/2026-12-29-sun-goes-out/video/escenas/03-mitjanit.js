// «Minute eight. Noon turns into midnight.» El reloj llega a las 8; el mediodía se vuelve medianoche de golpe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, LOLA2, mar, solet, ulleres, sombra, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "minute@3", MIGDIA = f.en("noon"), NIT = f.en("midnight");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [NIT, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rango(t, NIT - 0.5, NIT - 0.05); mar(c, t, u); if (u < 1) { c.save(); c.globalAlpha = 1 - u; solet(c, 800, 1130, 140, t); c.restore(); } sombra(c, 480, 2110, 210); const r2 = gente(c, LOLA2, { x: 480, suelo: 2100, alto: 980, pose: u >= 1 ? "piensa" : "saluda", cara: u >= 1 ? "duda" : "contento", mira: 0.2, t, tinte: u >= 0.5 ? ["#2a2a70", 0.45] : undefined }); ulleres(c, r2); letrero(c, 540, 850, u > 0.4 ? "MIDNIGHT" : t > MIGDIA - 0.2 ? "noon" : "minute 8", u > 0.4 ? 156 : 146, { fondo: u > 0.4 ? "#7a5cff" : "#ffd23f", color: u > 0.4 ? "#fff" : undefined, k: entra(t, u > 0.4 ? NIT - 0.3 : t > MIGDIA - 0.2 ? MIGDIA - 0.1 : f.desde + 0.05), ang: u > 0.4 ? 0.03 : -0.03 });
  });
}
