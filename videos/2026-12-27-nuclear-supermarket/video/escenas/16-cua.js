// «When it says it's safe, you walk out. You didn't run. And that's why you both get to go home.» La radio da el visto bueno; Lola y su madre se encuentran.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, rayos, entra, LOL, SENYORA, radio, sombra, corazones, letrero } from "../comun.js";
const f = voz.frase(16);
export const empieza = "when@16", SEGUR = f.en("safe"), CORRE = f.en("didn't"), CASA = f.en("home");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [SEGUR, 1.05], [f.en('and') - 0.05, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05; if (!n) { rayos(c, t, "#8fe0b0", "#80d8a4", 1450); sombra(c, 330, 2010, 180); gente(c, LOL, { x: 330, suelo: 2004 - 16 * Math.abs(w), alto: 960, pose: t > SEGUR - 0.1 ? "arriba" : "quieto", cara: "contento", mira: 0.6, t }); radio(c, 790, 1720 + 10 * w, 0.72, t, { ones: 1, mira: -0.6 }); letrero(c, 540, 850, t > CORRE - 0.15 ? "you didn't run" : "all clear", 140, { fondo: "#8fe05c", k: entra(t, t > CORRE - 0.15 ? CORRE - 0.15 : SEGUR - 0.2), ang: -0.03 }); return; } fondo(c, "#ffd9a0", "#ffd092", 1930, "#8fd08a"); c.fillStyle = "#fff1c2"; p.circulo(c, 540, 1330, 330 + 10 * w); c.fill(); sombra(c, 360, 2010, 190); sombra(c, 720, 2010, 190); const q = p.suaviza(p.rango(t, f.en("and"), CASA)); gente(c, SENYORA, { x: 960 - 255 * q, suelo: 2004, alto: 980, pose: q < 1 ? "camina" : "quieto", cara: "contento", mira: -0.8, t, manoI: q < 1 ? undefined : [520, 1610 + 5 * w] }); gente(c, LOL, { x: 110 + 255 * q, suelo: 2004, alto: 930, pose: q < 1 ? "camina" : "quieto", cara: "contento", mira: 0.8, t: t + 0.4, manoD: q < 1 ? undefined : [560, 1650 + 5 * w] }); corazones(c, 540, 1240, t); letrero(c, 540, 850, "HOME", 170, { fondo: "#ffd23f", k: entra(t, CASA - 0.2), ang: 0.03 });
  });
}
