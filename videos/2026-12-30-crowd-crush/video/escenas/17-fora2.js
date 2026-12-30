// «Your phone is gone. The song is over. And you're both out.» Se abrazan; el concierto acaba al fondo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, nit, sombra, corazones, letrero, IRIS, LOLA } from "../comun.js";
const f = voz.frase(17);
export const empieza = "your@17", MOBIL = f.en("phone"), CANCO = f.en("song"), DUES = f.en("both");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    nit(c, t); const j = p.suaviza(p.rango(t, CANCO, DUES)), b = 8 * Math.abs(Math.sin(t * 4)) * j; sombra(c, 440, 2096, 170); sombra(c, 640, 2096, 170); gente(c, LOLA, { x: p.mezcla(790, 660, j), suelo: 2090 - b, alto: 920, pose: "quieto", cara: j > 0.6 ? "contento" : "triste", mira: -0.8, t, manoI: j > 0.3 ? [500, 1690] : undefined }); gente(c, IRIS, { x: p.mezcla(290, 410, j), suelo: 2090 - b, alto: 960, pose: "quieto", cara: j > 0.6 ? "contento" : "duda", mira: 0.8, t, manoD: j > 0.3 ? [590, 1720] : undefined }); if (j > 0.6) corazones(c, 540, 1400, t); const i = t > DUES - 0.3 ? 2 : t > CANCO - 0.2 ? 1 : 0; letrero(c, 540, 850, ["phone: GONE", "song: OVER", "you: BOTH OUT"][i], [128, 128, 120][i], { fondo: i === 2 ? "#8fe05c" : "#fff", k: entra(t, [MOBIL - 0.1, CANCO - 0.1, DUES - 0.2][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
