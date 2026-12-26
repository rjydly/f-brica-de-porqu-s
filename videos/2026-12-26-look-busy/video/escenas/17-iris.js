// «And at the back of the room, somebody walks by. Very fast. With a paper in their hand.» Al fondo pasa Iris, muy deprisa, con un menú de pizza; Teo, con corona, entrecierra los ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, corona, TEU, papel, pasillo, pas, rayas, letrero, IRIS } from "../comun.js";
const f = voz.frase(17);
export const empieza = "and@17", ALGU = f.en("somebody"), RAPID = f.en("fast"), PAPER = f.en("paper");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [ALGU, 1.05], [PAPER, 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pasillo(c, t, 0, { a: "#cfe6ff", b: "#c0dcfb", s: "#8a7fc8" }); const X = p.recorrido([[ALGU - 0.5, -250], [RAPID, 380], [FIN + 0.2, 1100]])(t); rayas(c, t, { y0: 1200, y1: 1800, dir: -1, n: 5 }); const g = pas(c, IRIS, X, 1950, 860, t, { ritmo: 2.4, cara: "enfado", mira: 0.8, giro: 0.1, manoD: [X + 190, 1530 + 14 * w] }); papel(c, g.manoD[0] + 14, g.manoD[1] - 70, 0.95, 0.12 + 0.05 * w, t, { pizza: 1 }); const n = t > PAPER - 0.3, h = gente(c, { ...TEU, ropa: "#3a4468", franja: "#4a5682" }, { x: 760, suelo: 2620, alto: 1050, pose: "piensa", cara: n ? "enfado" : "duda", mira: p.limita ? p.limita((X - 760) / 400, -0.9, 0.9) : Math.max(-0.9, Math.min(0.9, (X - 760) / 400)), miraY: -0.5, giro: 0.02 * w, t }); corona(c, h, t, 1); if (n) letrero(c, 540, 850, "wait a minute...", 108, { fondo: "#ffd23f", k: entra(t, PAPER - 0.3), ang: 0.03 });
  });
}
