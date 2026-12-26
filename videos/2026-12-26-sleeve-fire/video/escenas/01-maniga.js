// «Your sleeve is on fire. Never run.» Lola, con la manga ancha ardiendo; la llamita, con cara, encantada de estar allí.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, LOL, salon, vela, enManga, letrero, prohibido } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, FUEGO = f.en("fire"), NUNCA = f.en("never"), CORRE = f.en("run");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.14], [FUEGO, 1.03], [NUNCA, 1.06], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.recorrido([[0, 0.55], [FUEGO, 0.8], [FIN, 0.95]])(t); salon(c, t); e.objeto(c, (c) => e.caja(c, -60, 1890, 420, 700, 20, "#a8613a")); vela(c, 170, 1890, 1.1, t); const g = gente(c, LOL, { x: 470, suelo: 2420, alto: 1330, pose: "quieto", cara: t > FUEGO - 0.3 ? "grito" : "susto", mira: 0.9, miraY: 0.3, giro: 0.05 * Math.sin(t * 16), t, manoD: [860, 1760 + 26 * Math.sin(t * 13)] }); const m = [(g.manoD[0] + g.codoD[0]) / 2 + 10, (g.manoD[1] + g.codoD[1]) / 2]; enManga(c, m, 330 * u, t, { mira: -0.8 });
    if (t < NUNCA - 0.05) letrero(c, 540, 850, "hi, I'm fire", 104, { fondo: "#ffd23f", k: entra(t, 0.25), ang: -0.03 }); prohibido(c, 200, 930, 120, entra(t, NUNCA - 0.08)); if (t > CORRE - 0.12) letrero(c, 690, 860, "RUN", 130, { fondo: "#ff3b4e", color: "#fff", k: entra(t, CORRE - 0.12), ang: 0.04 });
  });
}
