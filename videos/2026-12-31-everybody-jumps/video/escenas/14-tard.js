// «Send this to the friend who always jumps one second late.» Tres amigos saltan; uno, siempre un segundo tarde.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, camp, sombra, letrero, NORA, BRUNO, LOLA, SAMIR } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", AMIC = f.en("friend"), TARD = f.en("late");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    camp(c, t); const s = (d) => Math.max(0, Math.sin((t - d) * 3.8)); [[NORA, 170, 0], [LOLA, 430, 0], [BRUNO, 690, 0], [SAMIR, 930, 0.62]].forEach(([Q, x, d], i) => { const u = s(d); sombra(c, x, 2130, 120 * (1 - 0.4 * u)); gente(c, Q, { x, suelo: 2124 - 260 * u, alto: 780, pose: u > 0.1 ? "salta" : "quieto", cara: i === 3 ? (u > 0.1 ? "feliz" : "listo") : u > 0.1 ? "feliz" : s(0.62) > 0.1 ? "duda" : "contento", mira: i < 3 && s(0.62) > 0.1 ? 0.8 : 0, t: t + i }); }); letrero(c, 540, 890, t > TARD - 0.2 ? "so LATE" : "THIS friend", t > TARD - 0.2 ? 150 : 134, { fondo: "#ffd23f", k: entra(t, t > TARD - 0.2 ? TARD - 0.15 : AMIC - 0.1), ang: -0.03 });
  });
}
