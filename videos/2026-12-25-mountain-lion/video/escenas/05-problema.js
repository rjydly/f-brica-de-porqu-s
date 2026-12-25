// «So do the opposite. Be a problem.» Nora frena, se da la vuelta y se planta en jarras; el puma derrapa y se queda con cara de duda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA2, estallido, gente, letrero, monte, polvo, puma, sombra, tiembla } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", CONTRA = f.en("opposite"), PROBLEMA = f.en("problem");
export function pinta(c, t) {
  const n = t > CONTRA, u = p.llega(p.rango(t, f.desde, CONTRA + 0.3)), [dx, dy] = tiembla(t, PROBLEMA, 0.35, 20);
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1], [CONTRA, 1.03], [PROBLEMA, 1.1], [f.hasta + 0.4, 1.15]])(t) }, () => {
    monte(c, t); const px = p.mezcla(120, 250, u); sombra(c, px, 1990, 290); if (u < 1) polvo(c, px + 200, 1985, 240, u, { dir: 1, color: "#f4d8a8" }); puma(c, px, 1980, 0.96, t, { boca: n ? "o" : "risa", cejas: n ? -0.7 : 0.4, miraX: 0.8, orejas: n ? 0.5 : 0, baja: 0.1 }); sombra(c, 800, 1996, 170); gente(c, NORA2, { x: 800, suelo: 1990, alto: 900, pose: n ? "jarras" : "corre", cara: n ? "enfado" : "grito", mira: -0.8, giro: n ? 0.03 * Math.sin(t * 5) : 0, t }); estallido(c, 800, 1600, 520, p.rango(t, PROBLEMA - 0.05, PROBLEMA + 0.2), "#ffe04a"); if (t > PROBLEMA - 0.15) letrero(c, 540, 860, "PROBLEM", 144, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, PROBLEMA - 0.15, PROBLEMA + 0.05)), ang: -0.04 });
  });
}
