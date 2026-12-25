// «And that awful photo? Nobody else sees a potato. They just see you.» La patata de la foto se quita la careta: es Iris riéndose; los amigos la abrazan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, corazones, gente, patata, rayos, sombra } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", PATATA = f.en("potato"), TU = f.en("you");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, PATATA + 0.25, TU + 0.05)), w = Math.sin(t * 6), n = u >= 1;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [PATATA, 1.02], [TU, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, t, "#ffb52e", "#ffc24d", 1250); [[BRUNO, -1], [LOLA, 1]].forEach(([q, d]) => gente(c, q, { x: 540 + d * p.mezcla(700, 340, p.suaviza(p.rango(t, f.desde + 0.2, PATATA))), suelo: 2060 - (n ? 40 * Math.abs(Math.sin(t * 8 + d)) : 0), alto: 880, pose: n ? "arriba" : "quieto", cara: n ? "feliz" : "contento", mira: -d, giro: 0.05 * w, t: t + d })); sombra(c, 540, 2116, 200); const r = gente(c, IRIS, { x: 540, suelo: 2110, alto: 1060, pose: n ? "arriba" : "quieto", cara: "feliz", mira: 0, giro: 0.05 * w, t }), [x, y] = r.cabeza; if (u < 1) patata(c, x + 520 * u, y - 700 * u * u - 8, 1.02, t, { boca: u > 0 ? "o" : "raya", mira: 0.6 * w, ang: 1.6 * u, cejas: -0.4 }); if (n) corazones(c, 540, 1050, t, { n: 7, ancho: 900, alto: 330 });
  });
}
