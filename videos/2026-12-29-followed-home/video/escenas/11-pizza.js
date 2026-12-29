// «And there it is. The pizza place on the corner. Open. Bright. With cameras.» La pizzería de la esquina, abierta y llena de luz; Nora corre hacia ella.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, carrer, pizzeria, sombra, letrero, NORA } from "../comun.js";
const f = voz.frase(11);
export const empieza = "and@11", PIZZA = f.en("pizza"), OBERT = f.en("open"), CLAR = f.en("bright"), CAMERES = f.en("cameras");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [OBERT, 1.04], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rango(t, f.desde, FIN + 0.2); carrer(c, t, 3300); pizzeria(c, 610, 1900, 0.9, t); sombra(c, p.mezcla(-60, 200, u), 2050, 150); gente(c, NORA, { x: p.mezcla(-60, 200, u), suelo: 2044, alto: 800, pose: "corre", cara: "contento", mira: 1, t }); const i = t > CAMERES - 0.15 ? 3 : t > CLAR - 0.05 ? 2 : t > OBERT - 0.05 ? 1 : 0; if (i === 3) { c.strokeStyle = "#ff3b4e"; c.lineWidth = 16; p.circulo(c, 950, 1414, 90 * entra(t, CAMERES - 0.1)); c.stroke(); } letrero(c, 540, 850, ["PIZZA!", "open", "bright", "cameras"][i], i ? 140 : 160, { fondo: i ? "#8fe05c" : "#ffd23f", k: entra(t, [PIZZA - 0.15, OBERT, CLAR, CAMERES - 0.1][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
