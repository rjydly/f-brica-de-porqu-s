// «A joke tutorial. And yes, your grandma is involved.» La abuela se asoma y saluda, encantada, con el móvil en la mano.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, AVIA, sombra, letrero, LOLA } from "../comun.js";
const f = voz.frase(2);
export const empieza = "a@2", BROMA = f.en("joke"), AVI = f.en("grandma"), DINS = f.en("involved");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [AVI, 1.05], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#a895ff", "#9f8bfb", 1880, "#6d56d8"); const n = t > f.en("and") - 0.05, u = p.llega(p.rango(t, f.en("and"), AVI + 0.1)); if (!n) { sombra(c, 540, 2030, 190); gente(c, LOLA, { x: 540, suelo: 2024, alto: 1040, pose: "jarras", cara: "contento", mira: w, giro: 0.03 * w, t }); letrero(c, 540, 850, "it's a JOKE", 140, { k: entra(t, BROMA - 0.15), ang: -0.03 }); return; } sombra(c, 300, 2030, 170); gente(c, LOLA, { x: 300, suelo: 2024, alto: 900, pose: "quieto", cara: "susto", mira: 0.9, t }); sombra(c, 1130 - 370 * u, 2036, 170); gente(c, AVIA, { x: 1130 - 370 * u, suelo: 2030, alto: 860, pose: u < 1 ? "camina" : "saluda", cara: "contento", mira: -0.6, t }); letrero(c, 540, 850, "+ GRANDMA", 126, { fondo: "#ffd23f", k: entra(t, AVI - 0.1), ang: 0.03 });
  });
}
