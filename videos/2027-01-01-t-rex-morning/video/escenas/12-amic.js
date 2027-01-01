// «You only have to be faster than your friend.» Bruno, detrás, haciéndose un selfie.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, NO, trex, carrer, sombra, estallido, letrero, BRUNO } from "../comun.js";
const f = voz.frase(12);
export const empieza = "you@12", NOMES = f.en("only"), AMIC = f.en("friend");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [AMIC, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > AMIC - 0.3; carrer(c, t, { x: n ? 300 : 300 + (t - f.desde) * 400 }); if (!n) { sombra(c, 540, 2130, 180); gente(c, NO, { x: 540, suelo: 2120 - 24 * Math.abs(Math.sin(t * 11)), alto: 960, pose: "corre", cara: "listo", mira: 0.6, t }); } else { trex(c, 120, 2010, 0.9, t, { pas: t * 3.2, boca: 0.5 + 0.2 * Math.sin(t * 5), ulls: "normal" }); sombra(c, 700, 2136, 170); gente(c, BRUNO, { x: 740, suelo: 2130, alto: 800, pose: "quieto", cara: "feliz", mira: 0.4, miraY: -0.3, t, manoD: [910, 1650] }); movil(c, 930, 1570, 0.52, t, { ang: 0.15 }); const fl = (t * 1.1) % 1; if (fl < 0.3) estallido(c, 930, 1490, 170, fl / 0.3); } letrero(c, 540, 850, n ? "than your FRIEND" : "you ONLY have to...", n ? 104 : 96, { fondo: n ? "#ffd23f" : "#fff", k: entra(t, n ? AMIC - 0.25 : NOMES - 0.15), ang: 0.03 });
  });
}
