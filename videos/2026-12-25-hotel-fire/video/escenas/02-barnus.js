// «I know. You’re on the ninth floor. You have a suitcase. And you’re wearing a robe.» Tres golpes: el 9, la maleta, el albornoz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { albornoz, letrero, maleta, rayos, sombra } from "../comun.js";
const f = voz.frase(2);
export const empieza = "i@2", NUEVE = f.en("ninth"), MALETA = f.en("suitcase"), BATA = f.en("robe");
export function pinta(c, t) {
  const T = [[BATA, "+ robe"], [MALETA, "+ suitcase"], [NUEVE, "floor 9"]].find(([a]) => t > a - 0.15), k = T ? p.rebota(p.rango(t, T[0] - 0.15, T[0] + 0.05)) : 0, w = Math.sin(t * 5), km = p.llega(p.rango(t, MALETA - 0.3, MALETA));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [NUEVE, 1.02], [MALETA, 1.05], [BATA, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, t, "#8fc8ff", "#80bdfa", 1600); c.fillStyle = "#4c7ad0"; c.fillRect(-900, 1950, 2900, 900); sombra(c, 540, 1996, 190); albornoz(c, { x: 540, suelo: 1990, alto: 940, pose: t > BATA - 0.2 ? "jarras" : "quieto", cara: t > BATA - 0.2 ? "listo" : "preocupado", mira: 0.6 * w, giro: t > BATA - 0.2 ? 0.06 * Math.sin(t * 7) : 0.02 * w, t }); if (km > 0) maleta(c, p.mezcla(1300, 890, km), 2000, 0.95, t, { mira: -0.8 }); if (T) letrero(c, 540, 870, T[1], 130, { fondo: "#ffd23f", k, ang: -0.03 });
  });
}
