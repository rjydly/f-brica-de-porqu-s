// «And everybody on that plane got out. All of them.» Todos en la pista, abrazados, a salvo; 379 de 379.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, nit, avio, sombra, confeti, letrero, TEO, IRIS, BRUNO, LOLA, SAMIR, ABUELO } from "../comun.js";
const f = voz.frase(15);
export const empieza = "and@15", TOTS = f.en("everybody"), FORA = f.en("out"), ALL = f.en("All");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    nit(c, t); c.fillStyle = "rgba(255,190,110,0.12)"; c.fillRect(-900, -900, 2900, 3800); avio(c, 540, 1190, 0.52, t, { foc: 1, tobogan: 1 }); const n = t > ALL - 0.1; const L = [[TEO, 120, 660, 1960], [IRIS, 350, 640, 1960], [ABUELO, 740, 640, 1960], [LOLA, 960, 680, 1960], [BRUNO, 230, 820, 2110], [JO, 540, 860, 2130], [SAMIR, 850, 820, 2110]]; L.forEach(([Q, x, H, s], i) => { const on = t > FORA - 0.2 + i * 0.03, b = on ? 34 * Math.abs(Math.sin(t * 6 + i)) : 4 * Math.sin(t * 3 + i); sombra(c, x, s + 6, 120); gente(c, Q, { x, suelo: s - b, alto: H, pose: on ? "arriba" : "quieto", cara: on ? "feliz" : "preocupado", t: t + i }); }); if (t > FORA - 0.1) confeti(c, 540, 1180, t, FORA - 0.1, { n: 36 }); letrero(c, 540, 850, n ? "ALL of them" : "379 of 379", n ? 146 : 156, { fondo: n ? "#ffd23f" : "#8fe05c", k: entra(t, n ? ALL - 0.05 : FORA - 0.2), ang: -0.03 });
  });
}
