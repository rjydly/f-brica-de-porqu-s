// «Your friend is getting an electric shock. Never grab them.» Teo, con el pelo de punta, enganchado a la tostadora; Lola corre a cogerlo y sale la prohibición.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, LOL, TEU, torra, enxampat, cuina, sombra, letrero, prohibido } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, XOC = f.en("shock"), MAI = f.en("never"), AGAFA = f.en("grab");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.1], [XOC, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    cuina(c, t); const n = t > MAI - 0.1; sombra(c, 500, 2056, 190); enxampat(c, t, TEU, { x: 500, suelo: 2050, alto: 960, mira: 0, manoD: [700, 1500], manoI: [330, 1560 + 20 * w] }); torra(c, 850, 1604, 0.78, t, { boca: "risa", cejas: 0.8, mira: -0.8 }); const x = p.mezcla(-260, 150, p.llega(p.rango(t, f.desde + 0.2, MAI))); sombra(c, x, 2066, 150); gente(c, LOL, { x, suelo: 2060, alto: 820, pose: n ? "quieto" : "corre", cara: n ? "susto" : "preocupado", mira: 0.8, t, manoD: [x + 180, 1650], manoI: [x + 130, 1720] }); if (n) prohibido(c, 300, 1660, 170, entra(t, MAI)); letrero(c, 540, 850, n ? "NEVER grab" : "BZZZZT", 150, { fondo: n ? "#ff3b4e" : "#ffd23f", color: n ? "#fff" : undefined, k: n ? entra(t, MAI - 0.05) : entra(t, 0.05), ang: -0.04 });
  });
}
