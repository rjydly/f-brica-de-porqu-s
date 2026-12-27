// «Because Greg never moved. The hole is in your eye.» Greg, ofendido, no se ha movido; el ojo gigante enseña su agujero.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, fondo, rayos, bocadillo, entra, GREG, ull, sombra, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "because@7", MOGUT = f.en("moved"), FORAT = f.en("hole"), ULL = f.en("eye");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [MOGUT, 1.06], [FORAT - 0.25, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("the") - 0.05; if (!n) { rayos(c, t, "#8fe0b0", "#80d8a4", 1500); sombra(c, 540, 2010, 230); gente(c, GREG, { x: 540, suelo: 2004, alto: 1060, pose: "jarras", cara: "enfado", mira: 0, giro: 0.05 * w, t }); bocadillo(c, 540, 870, "I was RIGHT HERE", 100, entra(t, f.desde + 0.15), { ang: -0.02, lado: 1 }); return; } fondo(c, "#ffd6e6", "#ffc8de"); const k = p.rebota(p.rango(t, FORAT - 0.2, FORAT + 0.1)); ull(c, 540, 1500 + 10 * w, 400, t, { mira: 0.25 * w, forat: t > FORAT - 0.2 ? k : 0, cella: -0.5 }); if (k > 0) ojos(c, 780, 1612 + 10 * w, 0.62 * k, t, { boca: "raya", cejas: -0.6 }); letrero(c, 540, 850, "a HOLE", 140, { fondo: "#ff5c5c", color: "#fff", k: entra(t, FORAT - 0.1), ang: -0.03 });
  });
}
