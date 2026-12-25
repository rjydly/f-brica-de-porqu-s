// «Smoke goes up. So you go down. Crawl. Yes, in the robe.» El humo ocupa el techo y busca; Samir, a gatas por debajo, avanza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gatea, humo, letrero, pasillo } from "../comun.js";
const f = voz.frase(6);
export const empieza = "smoke@6", SUBE = f.en("up"), BAJA = f.en("down"), GATEA = f.en("crawl"), BATA = f.en("robe");
export function pinta(c, t) {
  const v = Math.max(0, t - BAJA) * 260, y = p.mezcla(980, 1430, p.suaviza(p.rango(t, f.desde - 0.3, SUBE + 0.4))), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.06], [SUBE, 1], [BAJA, 1.03], [GATEA, 1.06], [f.hasta + 0.4, 1.14]])(t) }, () => {
    pasillo(c, t, { vx: v, luz: 0 }); humo(c, y, t, { mira: 0.8 * Math.sin(t * 2) }); gatea(c, p.mezcla(-400, 480, p.llega(p.rango(t, SUBE + 0.1, BAJA + 0.2))), 1990, 1.15, t, { cara: t > BATA - 0.25 ? "duda" : "enfado" }); if (t > GATEA - 0.15) letrero(c, 540, 860, t > BATA - 0.25 ? "yes, robe" : "CRAWL", 136, { fondo: "#ffd23f", k: p.rebota(p.rango(t, t > BATA - 0.25 ? BATA - 0.25 : GATEA - 0.15, (t > BATA - 0.25 ? BATA - 0.25 : GATEA - 0.15) + 0.2)), ang: -0.03 }); void w;
  });
}
