// «Older car? Push the back seat. Hard. Behind it, there's a car.» Coche viejo: Teo empuja el respaldo y aparece el asiento de delante.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, dins, letrero, TEO } from "../comun.js";
const f = voz.frase(12);
export const empieza = "older@12", VELL = f.en("Older"), EMPENY = f.en("push"), FORT = f.en("Hard"), DARRERE = f.en("behind");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, FORT, DARRERE + 0.1)); dins(c, t, { llum: 0.7, seient: u }); if (u > 0) { c.fillStyle = "rgba(255,236,170," + 0.9 * u + ")"; p.poligono(c, [[-60, 1230], [60, 1250], [60, 2010], [-60, 2010]]); c.fill(); c.fillStyle = "rgba(255,236,170," + 0.28 * u + ")"; p.poligono(c, [[40, 1240], [620, 1140], [760, 2010], [40, 2010]]); c.fill(); } const h = u < 1 ? 14 * Math.sin(t * 26) * p.rango(t, EMPENY, FORT) : 0; gente(c, TEO, { x: 420, suelo: 2030, alto: 860, pose: "empuja", cara: u > 0.8 ? "contento" : "dolor", mira: -1, tinte: ["#1a1840", 0.3 * (1 - u)], t, giro: 0.01 * h }); const i = t > DARRERE - 0.2 ? 2 : t > EMPENY - 0.1 ? 1 : 0; letrero(c, 540, 850, ["OLDER car?", "PUSH the back seat", "the REST of the car"][i], [140, 94, 90][i], { fondo: ["#fff", "#ffd23f", "#8fe05c"][i], k: entra(t, [VELL, EMPENY - 0.05, DARRERE - 0.05][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
