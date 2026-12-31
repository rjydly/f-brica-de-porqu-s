// «He comes back out. He looks at the four of you. And he says, you did the right thing.» El bombero sale, se agacha ante los cuatro y asiente.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, PETIT, PARE, BOMBER, gos, neu, carrer, sombra, corazones, letrero } from "../comun.js";
const f = voz.frase(15);
export const empieza = "he@15", MIRA = f.en("looks"), QUATRE = f.en("four"), BE = f.en("right");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    carrer(c, t, { porta: 0, blau: 1 }); const n = t > BE - 0.5; [[PARE, 130, 860], [PETIT, 340, 620], [JO, 520, 820]].forEach(([Q, x, H], i) => { sombra(c, x, 2110, 120); gente(c, Q, { x, suelo: 2104, alto: H, pose: n ? "quieto" : "tiembla", cara: n ? "contento" : "preocupado", mira: 0.8, t: t + i }); }); gos(c, 300, 2160, 0.5, t, {}); const u = p.llega(p.rango(t, f.desde - 0.1, MIRA)), X = p.mezcla(1250, 850, u); sombra(c, X, 2126, 170); gente(c, BOMBER, { x: X, suelo: 2120 + (n ? 6 * Math.sin(t * 8) : 0), alto: 960, pose: u < 1 ? "camina" : n ? "saluda" : "quieto", cara: n ? "feliz" : "normal", mira: -0.8, habla: n, t }); neu(c, t); if (n) corazones(c, 380, 1300, t, { n: 4 }); const i = n ? 2 : t > QUATRE - 0.3 ? 1 : 0; if (i) letrero(c, 540, 850, i === 2 ? "you did it RIGHT" : "all FOUR", i === 2 ? 106 : 160, { fondo: i === 2 ? "#8fe05c" : "#fff", k: entra(t, i === 2 ? BE - 0.35 : QUATRE - 0.15), ang: -0.03 });
  });
}
