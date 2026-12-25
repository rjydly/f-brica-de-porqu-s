// «Why can’t you say no to a party you don’t want to go to?» Nora, en pijama en el sofá; la invitación salta del móvil con confeti; ella dice que no con la cabeza y se hunde.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PIJ, confeti, gente, letrero, sala, sobre, sofa } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, NO = f.en("no"), FIESTA = f.en("party"), QUIERES = f.en("want");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, 0.05, 0.5)), g = t > QUIERES - 0.15, w = Math.sin(t * 9);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[0, 1.1], [NO, 1], [FIESTA, 1.03], [f.hasta + 0.4, 1.12]])(t) }, () => {
    sala(c, t); sofa(c, 360, 1990, 1.05); gente(c, PIJ, { x: 340, suelo: 1960, alto: 880, pose: "quieto", cara: g ? "preocupado" : t > 0.35 ? "susto" : "contento", mira: 0.8, giro: g ? 0.07 * w : 0.03, t }); sobre(c, p.mezcla(560, 800, u), 1960 - 260 * Math.sin(u * 3.14) - 40 * Math.abs(Math.sin(t * 6)), 0.35 + 0.65 * u, t, { mira: -0.7, brazos: [[-250, -230 + 40 * w], [250, -230 - 40 * w]], ang: 0.05 * w }); if (t > 0.3) confeti(c, 800, 1500, t, 0.35, { n: 30, fuerza: 520 }); if (t > FIESTA - 0.1) letrero(c, 540, 870, g ? "do NOT want" : "PARTY!", 124, { fondo: g ? "#fff" : "#ffd23f", k: p.rebota(p.rango(t, g ? QUIERES - 0.15 : FIESTA - 0.1, (g ? QUIERES - 0.15 : FIESTA - 0.1) + 0.2)), ang: -0.03 });
  });
}
