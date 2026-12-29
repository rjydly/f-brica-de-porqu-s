// «The good news? The sun can't just switch off. It has about five billion years left.» El Sol vuelve a encenderse, ofendido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, estrelles, solet, estallido, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "the@12", BONA = f.en("good"), POT = f.en("can't"), CINC = f.en("five");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [POT, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rango(t, POT - 0.35, POT - 0.1); fondo(c, u > 0 ? "#8fdcff" : "#1b1b48", u > 0 ? "#84d5fb" : "#18183f"); if (!u) estrelles(c, t); const s = 1 + 0.12 * p.latido(t, POT, 0.4), y = 1530 + 16 * w; solet(c, 540, y, 270 * s, u > 0 ? t * 2 : 0, { ences: u > 0 ? 1 : 0, cara: { mira: t > CINC ? -0.4 : 0, cejas: u > 0 ? 1 : 0, cierra: u > 0 ? 0 : 1, boca: u > 0 ? "raya" : "feliz" } }); estallido(c, 540, y, 520, p.rango(t, POT - 0.35, POT + 0.15)); const i = t > CINC - 0.2 ? 2 : u > 0 ? 1 : 0; letrero(c, 540, 850, ["GOOD news", "it CAN'T", "5 BILLION years"][i], [140, 160, 110][i], { fondo: ["#8fe05c", "#ff3b4e", "#ffd23f"][i], color: i === 1 ? "#fff" : undefined, k: entra(t, [BONA - 0.1, POT - 0.15, CINC - 0.1][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
