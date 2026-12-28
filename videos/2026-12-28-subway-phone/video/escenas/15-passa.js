// «You can buy another phone. Nobody can buy another you.» El tren pasa por detrás de Iris y Samir, a salvo en el andén.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, andana, tren, sombra, letrero, IRIS, SAMIR } from "../comun.js";
const f = voz.frase(15);
export const empieza = "you@15", ALTRE = f.en("another"), NINGU = f.en("nobody"), TU = f.en("you");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [NINGU, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    andana(c); tren(c, p.mezcla(1150, -3000, p.rango(t, f.desde - 0.1, FIN + 0.5))); c.fillStyle = "#7c829e"; c.fillRect(-900, 1650, 2900, 60); const v = 0.05 * Math.sin(t * 13); for (const [q, x, d] of [[IRIS, 330, 0], [SAMIR, 740, 0.6]]) { sombra(c, x, 2036, 180); gente(c, q, { x, suelo: 2030, alto: d ? 1010 : 940, pose: "quieto", cara: t > NINGU ? "contento" : "ahogo", mira: d ? -0.6 : 0.6, giro: v, t: t + d }); } const n = t > NINGU - 0.1; letrero(c, 540, 850, n ? "no second YOU" : "new phone: easy", 108, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? NINGU : ALTRE - 0.1), ang: 0.03 });
  });
}
