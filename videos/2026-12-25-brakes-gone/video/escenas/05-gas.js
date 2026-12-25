// «So leave it on. And take your foot off the gas.» La llave se queda tranquila; el zapato se levanta y el acelerador, verde, suspira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, letrero, llave, pedal, zapato } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", DEJA = f.en("leave"), PIE = f.en("off"), GAS = f.en("gas");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, PIE - 0.2, GAS + 0.1)), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [DEJA, 1.03], [GAS, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    fondo(c, "#4f5a86", "#566190", 2000, "#39426a"); llave(c, 230, 1340 + 8 * w, 1.05, 0.06 * w, t, { boca: "feliz", mira: 0.7 }); letrero(c, 230, 1010, "ON", 110, { fondo: "#8fe05c", k: p.rebota(p.rango(t, DEJA - 0.1, DEJA + 0.15)), ang: -0.04 }); const b = 1 - u; pedal(c, 700, 1750, 1.2, t, { baja: b, col: "#5cb87a", boca: u > 0.6 ? "feliz" : "mal", cejas: u > 0.6 ? 0 : -0.9, cierra: u > 0.8 ? 1 : 0, nombre: "GAS" }); zapato(c, 640 + 120 * u, 1660 - 420 * u + 8 * w, 0.95, 0.3 + 0.14 * u); if (u > 0.7) letrero(c, 700, 880, "phew", 104, { k: p.rebota(p.rango(t, GAS, GAS + 0.2)), ang: 0.04 });
  });
}
