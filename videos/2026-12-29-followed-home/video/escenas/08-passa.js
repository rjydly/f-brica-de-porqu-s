// «So you walk past your own house. You don't even look at it.» Nora pasa de largo por delante de su casa, silbando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, silueta, SEU, carrer, casaMeva, sombra, letrero, NORA } from "../comun.js";
const f = voz.frase(8);
export const empieza = "so@8", PASSA = f.en("past"), MIRA = f.en("look");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.rango(t, f.desde - 0.2, FIN + 0.3); carrer(c, t, 1500 + 700 * u); casaMeva(c, p.mezcla(980, 60, u), 1910, 1.15); sombra(c, 60, 2010, 100); silueta(c, 60, 2000 - 8 * Math.abs(Math.sin(t * 5)), 560, SEU); sombra(c, 600, 2046, 170); gente(c, NORA, { x: 600, suelo: 2040, alto: 960, pose: "camina", cara: "listo", mira: 0.95, t, ritmo: 1.3 }); letrero(c, 540, 850, t > MIRA - 0.5 ? "never seen it" : "walk PAST it", 122, { fondo: t > MIRA - 0.5 ? "#ffd23f" : "#8fe05c", k: entra(t, t > MIRA - 0.5 ? MIRA - 0.3 : PASSA - 0.15), ang: 0.03 });
  });
}
