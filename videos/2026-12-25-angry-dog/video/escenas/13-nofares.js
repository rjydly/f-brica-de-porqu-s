// «He says: don’t worry, he doesn’t do anything.» El abuelo sonríe; detrás, el perro se asoma con media mochila colgando de la boca.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, bocadillo, calle, gente, mochila, perro, sombra } from "../comun.js";
const f = voz.frase(13);
export const empieza = "he@13", DICE = f.en("worry"), NADA = f.en("anything");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, DICE, NADA - 0.2)), w = Math.sin(t * 6), m = 10 * Math.sin(t * 13);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [DICE, 1.04], [NADA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    calle(c, t); const x = p.mezcla(-500, 110, u); perro(c, x, 2060, 0.95, t, { cara: "feliz", cola: 1, abre: 0.2 }); if (u > 0) mochila(c, x + 410, 1740 + m, 0.72, t, { mordida: 1, boca: "mal", ang: 0.25 + m * 0.008 }); sombra(c, 800, 1976, 180); gente(c, ABUELO, { x: 790, suelo: 1970, alto: 940, pose: Math.sin(t * 5) > 0 ? "saluda" : "jarras", cara: "contento", mira: -0.4, giro: 0.05 * w, t }); if (t > DICE - 0.3) bocadillo(c, 480, 840, "He's an angel!", 104, p.rebota(p.rango(t, DICE - 0.3, DICE - 0.1)), { lado: 1, ang: -0.02 });
  });
}
