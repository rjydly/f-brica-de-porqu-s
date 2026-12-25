// «Send this to the friend who still trusts the doorway.» Samir abraza el marco con ternura; el marco guiña un ojo a cámara; la hoja ya coge impulso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, casa, corazones, gente, marco, sombra, temblor } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", CONFIA = f.en("trusts"), MARCO = f.en("doorway");
export function pinta(c, t) {
  const w = Math.sin(t * 5), k = p.recorrido([[f.desde, 1], [MARCO, 1], [f.hasta + 0.2, 0.78], [f.hasta + 0.7, 0.55]])(t), [a, b] = temblor(t, t > MARCO ? 0.7 : 0.15);
  p.pantalla(c, { x: 540 + a, y: 1150 + b, zoom: p.recorrido([[f.desde, 1], [CONFIA, 1.06], [f.hasta + 0.6, 1.14]])(t) }, () => {
    casa(c, t, { k: 0.4, a: "#ffc4d6", b: "#ffb8cd", s: "#d9809c", lampara: 0 }); marco(c, 600, 1910, 1.12, t, { boca: "feliz", cejas: t > MARCO ? 0.9 : 0, mira: t > MARCO ? 0 : -0.8, abre: k, cierra: t > CONFIA && t < CONFIA + 0.25 ? 1 : 0 }); sombra(c, 330, 1996, 180); gente(c, SAMIR, { x: 300, suelo: 1990, alto: 900, pose: "empuja", cara: "contento", mira: 0.9, giro: 0.06 + 0.03 * w, t }); corazones(c, 420, 1250, t, { n: 7, ancho: 500, alto: 460, tam: 42 });
  });
}
