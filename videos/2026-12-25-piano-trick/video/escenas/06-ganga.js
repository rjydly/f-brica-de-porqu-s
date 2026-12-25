// «And suddenly, four in the morning sounds like a deal.» El despertador, ahora con etiqueta de rebajas y focos; Bruno, con corazones en la cara, lo abraza con la mirada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, confeti, despertador, gente, letrero, rayos, sombra } from "../comun.js";
const f = voz.frase(6);
export const empieza = "and@6", CUATRO = f.en("four"), GANGA = f.en("deal");
export function pinta(c, t) {
  const w = Math.sin(t * 6), k = p.rebota(p.rango(t, CUATRO - 0.2, CUATRO + 0.1));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [CUATRO, 1], [GANGA, 1.05], [f.hasta + 0.4, 1.14]])(t) }, () => {
    rayos(c, t, "#ffe27a", "#ffd95c", 1600); c.fillStyle = "#e8a030"; c.fillRect(-900, 1930, 2900, 900); sombra(c, 290, 1996, 190); gente(c, BRUNO, { x: 290, suelo: 1990, alto: 940, pose: t > GANGA - 0.2 ? "arriba" : "piensa", cara: t > GANGA - 0.2 ? "contento" : "duda", mira: 0.8, giro: 0.03 * w, t }); e.objeto(c, (c) => { e.caja(c, 580, 1820, 400, 190, 20, "#ff5c8a"); e.caja(c, 550, 1790, 460, 60, 16, "#ff8fb0"); }); if (k > 0.03) despertador(c, 750, 1796 - 26 * Math.abs(w), 0.98 * k, t, { hora: 4, boca: "risa", cejas: 0, mira: -0.6, etiqueta: "-90%" }); if (t > GANGA - 0.2) letrero(c, 540, 870, "what a deal!", 116, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, GANGA - 0.2, GANGA)), ang: -0.04 }); confeti(c, 540, 1100, t, GANGA, { n: 26, fuerza: 700 });
  });
}
